#!/bin/bash

# MyOnlineClassPro - Production Deployment Script for Hostinger VPS
# This script automates the deployment process

set -e

echo "🚀 MyOnlineClassPro - Production Deployment Script"
echo "=================================================="
echo ""

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}❌ This script must be run as root${NC}"
    exit 1
fi

# Create deployment log
LOG_FILE="/var/log/myonlineclasspro-deploy-$(date +%Y%m%d_%H%M%S).log"
exec > >(tee -a "$LOG_FILE")
exec 2>&1

echo -e "${BLUE}📝 Deployment log: $LOG_FILE${NC}"
echo ""

# Step 1: System Updates
echo -e "${BLUE}Step 1: Updating system packages...${NC}"
apt update && apt upgrade -y > /dev/null 2>&1
echo -e "${GREEN}✅ System updated${NC}"
echo ""

# Step 2: Install Docker
echo -e "${BLUE}Step 2: Installing Docker...${NC}"
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com -o get-docker.sh > /dev/null 2>&1
    sh get-docker.sh > /dev/null 2>&1
    rm get-docker.sh
    echo -e "${GREEN}✅ Docker installed${NC}"
else
    echo -e "${GREEN}✅ Docker already installed${NC}"
fi
echo ""

# Step 3: Install Docker Compose
echo -e "${BLUE}Step 3: Installing Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose 2>/dev/null
    chmod +x /usr/local/bin/docker-compose
    echo -e "${GREEN}✅ Docker Compose installed${NC}"
else
    echo -e "${GREEN}✅ Docker Compose already installed${NC}"
fi
echo ""

# Step 4: Create project directory
echo -e "${BLUE}Step 4: Setting up project directory...${NC}"
PROJECT_DIR="/home/myonlineclasspro"
if [ ! -d "$PROJECT_DIR" ]; then
    mkdir -p "$PROJECT_DIR"
    echo -e "${GREEN}✅ Project directory created at $PROJECT_DIR${NC}"
else
    echo -e "${GREEN}✅ Project directory already exists${NC}"
fi
cd "$PROJECT_DIR"
echo ""

# Step 5: Clone or update repository
echo -e "${BLUE}Step 5: Setting up repository...${NC}"
read -p "Enter Git repository URL (or press Enter to skip if already cloned): " GIT_URL

if [ ! -z "$GIT_URL" ]; then
    if [ -d ".git" ]; then
        git pull origin main
        echo -e "${GREEN}✅ Repository updated${NC}"
    else
        git clone "$GIT_URL" .
        echo -e "${GREEN}✅ Repository cloned${NC}"
    fi
elif [ ! -f "docker-compose.yml" ]; then
    echo -e "${RED}❌ No repository found and no URL provided${NC}"
    exit 1
fi
echo ""

# Step 6: Environment setup
echo -e "${BLUE}Step 6: Setting up environment variables...${NC}"
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo -e "${YELLOW}⚠️  .env file created. Please edit it with production values:${NC}"
    echo -e "${YELLOW}   nano .env${NC}"
    echo ""
    read -p "Press Enter once you've updated the .env file..."
else
    echo -e "${GREEN}✅ .env file exists${NC}"
fi
echo ""

# Step 7: Verify environment variables
echo -e "${BLUE}Step 7: Verifying environment variables...${NC}"
REQUIRED_VARS=("MONGO_ROOT_USER" "MONGO_ROOT_PASSWORD" "JWT_SECRET" "FRONTEND_URL" "CLOUDINARY_CLOUD_NAME" "CLOUDINARY_API_KEY" "CLOUDINARY_API_SECRET")

ALL_SET=true
for VAR in "${REQUIRED_VARS[@]}"; do
    if ! grep -q "^${VAR}=" .env; then
        echo -e "${RED}❌ Missing: $VAR${NC}"
        ALL_SET=false
    fi
done

if [ "$ALL_SET" = true ]; then
    echo -e "${GREEN}✅ All required environment variables are set${NC}"
else
    echo -e "${RED}❌ Some environment variables are missing. Please update .env${NC}"
    exit 1
fi
echo ""

# Step 8: Firewall Configuration
echo -e "${BLUE}Step 8: Configuring firewall...${NC}"
if ! command -v ufw &> /dev/null; then
    apt install -y ufw > /dev/null 2>&1
fi

ufw --force enable > /dev/null 2>&1
ufw allow 22/tcp > /dev/null 2>&1
ufw allow 80/tcp > /dev/null 2>&1
ufw allow 443/tcp > /dev/null 2>&1
echo -e "${GREEN}✅ Firewall configured${NC}"
echo ""

# Step 9: Start Docker service
echo -e "${BLUE}Step 9: Starting Docker service...${NC}"
systemctl start docker
systemctl enable docker
echo -e "${GREEN}✅ Docker service started${NC}"
echo ""

# Step 10: Build and start containers
echo -e "${BLUE}Step 10: Building Docker images (this may take a few minutes)...${NC}"
docker-compose build --no-cache 2>&1 | tail -20
echo -e "${GREEN}✅ Docker images built${NC}"
echo ""

echo -e "${BLUE}Step 11: Starting services...${NC}"
docker-compose up -d
echo -e "${GREEN}✅ Services started${NC}"
echo ""

# Step 12: Wait for services to be healthy
echo -e "${BLUE}Step 12: Waiting for services to become healthy...${NC}"
ATTEMPTS=0
MAX_ATTEMPTS=30
until [ "$(docker-compose ps --services --filter status=running | wc -l)" -eq "$(docker-compose config --services | wc -l)" ]; do
    ATTEMPTS=$((ATTEMPTS + 1))
    if [ $ATTEMPTS -eq $MAX_ATTEMPTS ]; then
        echo -e "${RED}❌ Services failed to start within timeout${NC}"
        docker-compose logs
        exit 1
    fi
    echo -n "."
    sleep 2
done
echo ""
echo -e "${GREEN}✅ All services are running${NC}"
echo ""

# Step 13: Verify deployment
echo -e "${BLUE}Step 13: Verifying deployment...${NC}"
sleep 3
docker-compose ps
echo ""

# Step 14: Display information
echo -e "${BLUE}Step 14: Deployment Information${NC}"
echo "=================================="
echo -e "Project Directory: ${GREEN}$PROJECT_DIR${NC}"
echo -e "Logs Location: ${GREEN}$LOG_FILE${NC}"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Verify services are running: docker-compose ps"
echo "2. Check logs: docker-compose logs -f backend"
echo "3. Test API: curl http://localhost:5000/api/health"
echo "4. Configure SSL certificate (Let's Encrypt recommended)"
echo "5. Configure domain DNS records to point to this server"
echo "6. Setup monitoring and backups"
echo ""

# Step 15: Offer to configure Let's Encrypt
read -p "Would you like to setup SSL with Let's Encrypt? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo -e "${BLUE}Installing Certbot...${NC}"
    apt install -y certbot python3-certbot-nginx > /dev/null 2>&1
    
    read -p "Enter your domain (e.g., myonlineclasspro.com): " DOMAIN
    
    echo -e "${BLUE}Obtaining SSL certificate for $DOMAIN...${NC}"
    certbot certonly --standalone -d "$DOMAIN" -d "api.$DOMAIN" --agree-tos --register-unsafely-without-email
    
    echo -e "${GREEN}✅ SSL certificate obtained${NC}"
    echo -e "${YELLOW}Update your environment variables in .env with:${NC}"
    echo "FRONTEND_URL=https://$DOMAIN"
    echo "VITE_API_URL=https://api.$DOMAIN"
    echo "Then restart services: docker-compose restart"
fi
echo ""

echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo ""
echo -e "${BLUE}Useful Commands:${NC}"
echo "  View logs:           docker-compose logs -f"
echo "  Stop services:       docker-compose down"
echo "  Restart services:    docker-compose restart"
echo "  View running status: docker-compose ps"
echo "  Backup database:     docker-compose exec mongodb mongodump --out /backups/\$(date +%Y%m%d)"
echo ""
echo -e "${YELLOW}Remember to:${NC}"
echo "- Setup regular backups"
echo "- Monitor logs for errors"
echo "- Enable SSL/HTTPS"
echo "- Setup firewall rules"
echo "- Configure domain DNS"
echo ""
