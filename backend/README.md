# MyOnlineClassPro Backend API

## Overview
MVP backend API for MyOnlineClassPro - an online class and assignment help platform.

## Project Structure
```
backend/
├── src/
│   ├── config/           # Configuration files (database, environment)
│   ├── controllers/       # Business logic handlers
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/       # Custom middleware (auth, validation, error)
│   ├── utils/           # Helper functions
│   ├── server.js        # Express app setup
│   └── index.js         # Entry point
├── uploads/             # File uploads storage
├── .env.example         # Environment variables template
├── .gitignore          # Git ignore rules
├── package.json        # Dependencies
└── README.md           # This file
```

## Installation

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Clone and Navigate**
   ```bash
   cd backend
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Quotes
- `POST /api/quotes` - Create quote request
- `GET /api/quotes/:id` - Get quote details
- `GET /api/quotes` - List all quotes (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `PUT /api/orders/:id` - Update order status (admin)

### Experts
- `GET /api/experts` - Get all experts
- `GET /api/experts/:id` - Get expert details

## Deployment

### Heroku
```bash
# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Railway/Render
1. Connect your GitHub repository
2. Set environment variables in dashboard
3. Deploy automatically on push

### Docker
```bash
docker build -t myonlineclasspro-backend .
docker run -p 5000:5000 --env-file .env myonlineclasspro-backend
```

## Environment Variables
See `.env.example` for all required variables.

## Error Handling
- Standard HTTP status codes
- Consistent error response format
- Validation error details

## Security
- JWT authentication
- Password hashing with bcryptjs
- CORS enabled
- Input validation
- MongoDB injection prevention

## Testing
```bash
npm test
```

## Contributing
Follow these guidelines:
- Create feature branches
- Write clear commit messages
- Test before pushing
- Update README if needed

## License
MIT
