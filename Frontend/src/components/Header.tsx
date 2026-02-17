import  { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logos/my online class pro 1 png.png';

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 w-full ' +
        (scrolled
          ? 'backdrop-blur-sm bg-gradient-to-r from-blue-900 to-slate-900 shadow-lg'
          : 'bg-gradient-to-r from-blue-900 to-slate-900')
      }
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="MyOnlineClassPro" className="h-8 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/assignments" className="text-gray-200 hover:text-yellow-400 transition-colors">Assignments</Link>
            <Link to="/projects" className="text-gray-200 hover:text-yellow-400 transition-colors">Projects</Link>
            <Link to="/essay" className="text-gray-200 hover:text-yellow-400 transition-colors">Essay</Link>
            <Link to="/exam" className="text-gray-200 hover:text-yellow-400 transition-colors">Exam</Link>
          </nav>

          <Link
            to="/order"
            className="bg-yellow-500 text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
          >
            Order Now
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;