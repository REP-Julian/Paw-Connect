import { Link, useLocation } from 'react-router-dom';
import { PawPrint, Menu, X, User } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Adopt', path: '/search' },
    { name: 'Lost & Found', path: '/lost-found' },
    { name: 'Community', path: '#' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="flex items-center justify-between px-4 sm:px-10 py-5 bg-white border-b border-gray-100 shadow-sm shrink-0 sticky top-0 z-50">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-[#FF9F66] rounded-xl flex items-center justify-center text-white hover:bg-[#F28C55] transition-colors">
              <PawPrint className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#1E293B]">Paws & Connect</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-semibold transition-colors hover:text-[#FF9F66] ${
                isActive(link.path) ? 'text-[#FF9F66]' : 'text-[#64748B]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <button className="px-6 py-2 bg-[#60A5FA] text-white rounded-full text-sm font-bold shadow-md shadow-blue-100 hover:bg-blue-600 transition-colors flex items-center gap-2">
            <User className="h-4 w-4" />
            Login
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#64748B] hover:text-[#FF9F66] p-2"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-md">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-[#FF9F66] ${
                  isActive(link.path) ? 'text-[#FF9F66] bg-slate-50' : 'text-[#64748B]'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <button className="w-full text-left px-4 py-3 rounded-lg text-sm font-bold text-white bg-[#60A5FA] hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 mt-2 shadow-md shadow-blue-100">
              <User className="h-4 w-4" />
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
