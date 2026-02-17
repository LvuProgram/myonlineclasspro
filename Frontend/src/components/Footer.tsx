import { Mail, Phone, MapPin, Linkedin, X, Facebook, Youtube, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logos/my online class pro 1 png.png';
import mastercard from '../assets/images/payment.png';
import applepay from '../assets/images/applepay.png';

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-slate-900 text-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} alt="MyOnlineClassPro" className="h-8 w-auto" />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Professional online class help service with guaranteed grades. We help students achieve academic success with expert support.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/myclasspro247/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://x.com/myclasspro247" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors transform hover:scale-110">
                <X className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/myonlineclasspro" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@myonlineclasspro247" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors transform hover:scale-110">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/myonlineclasspro/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/order" className="text-gray-300 hover:text-yellow-400 transition-colors">Online Class Help</Link></li>
              <li><Link to="/order" className="text-gray-300 hover:text-yellow-400 transition-colors">Assignments Help</Link></li>
              <li><Link to="/order" className="text-gray-300 hover:text-yellow-400 transition-colors">Projects & Essay</Link></li>
              <li><Link to="/order" className="text-gray-300 hover:text-yellow-400 transition-colors">Quiz Support</Link></li>
              <li><Link to="/order" className="text-gray-300 hover:text-yellow-400 transition-colors">Essay Writing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">How It Works</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Terms of Use</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Mail className="w-5 h-5 mr-2 flex-shrink-0 text-yellow-400" />
                <span className="text-gray-300">david.thomas@myonlineclasspro.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 mr-2 flex-shrink-0 text-yellow-400" />
                <span className="text-gray-300">+1 (585) 522-2449</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-2 flex-shrink-0 text-yellow-400" />
                <span className="text-gray-300">485 Madison Ave,FI 13, New York, NY 10022</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8">
          <div className="flex flex-col items-center gap-6 w-full">
            {/* We Accept Payment Methods */}
            <div className="flex flex-col items-center gap-3 w-full">
              <p className="text-sm text-gray-300 font-semibold">We Accept</p>
              <div className="flex flex-wrap justify-center gap-0 items-center">
                <img src={mastercard} alt="MasterCard" className="h-10 object-contain" />
                <img src={applepay} alt="Apple Pay" className="h-10 object-contain" />
              </div>
            </div>

            {/* Copyright and Footer Links */}
            <div className="text-sm text-gray-400 gap-4 w-full">
              <p className="text-center mb-4">&copy; 2026 MyOnlineClassPro. All rights reserved.</p>
              <div className="flex gap-6 justify-center flex-wrap">
                <Link to="/privacy-policy" className="text-gray-400 hover:text-yellow-400 transition-colors">Privacy Policy</Link>
                <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">Terms of Service</a>
                <Link to="/refund-policy" className="text-gray-400 hover:text-yellow-400 transition-colors">Refund Policy</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
