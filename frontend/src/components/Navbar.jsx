import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, Menu, X, User, LogOut, Settings, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Color palette - matching Dashboard and Footer
  const palette = {
    cream: '#f5f3ed',
    lightGreen: '#a3b18a',
    sage: '#88a382',
    fern: '#588157',
    pine: '#3a5a40',
    forest: '#344e41',
    deepForest: '#2d4333'
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsUserMenuOpen(false);
  };

  const navigationItems = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Upload Bill', href: '/upload-bill', icon: null },
    { name: 'Lifestyle Quiz', href: '/lifestyle-quiz', icon: null },
    { name: 'Waste Classifier', href: '/waste-classifier', icon: null },
    { name: 'Carbon Footprint', href: '/carbon-footprint', icon: null },
    { name: 'Analytics', href: '/analytics', icon: null },
    { name: 'Climate Simulation', href: '/climate-simulation', icon: null },
  ];

  return (
    <nav className="bg-white shadow-sm border-b relative z-50" style={{ borderColor: '#e8e4da' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link to="/dashboard" className="flex items-center space-x-2 group">
              <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Leaf className="h-7 w-7" style={{ color: palette.fern }} />
              </div>
              <div className="block">
                <span className="text-lg font-bold" style={{ color: palette.deepForest }}>
                  Ecosphere
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2 flex-1 justify-center px-4">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap"
                style={{
                  color: isActive(item.href) ? palette.forest : palette.sage,
                  background: isActive(item.href) ? palette.cream : 'transparent',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(item.href)) {
                    e.currentTarget.style.background = palette.cream;
                    e.currentTarget.style.color = palette.forest;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.href)) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = palette.sage;
                  }
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            {user && (
              <div className="flex items-center">
                <span 
                  className="px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm whitespace-nowrap"
                  style={{ background: palette.lightGreen, color: palette.forest }}
                >
                  {user.ecoPoints} points
                </span>
              </div>
            )}

            {/* User dropdown */}
            {user && (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 focus:outline-none group"
                >
                  <div 
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                    style={{ background: palette.cream }}
                  >
                    <User className="h-4 w-4" style={{ color: palette.forest }} />
                  </div>
                  <span className="block text-sm font-medium whitespace-nowrap" style={{ color: palette.deepForest }}>
                    {user.name}
                  </span>
                </button>

                {isUserMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg py-2 z-50 border"
                    style={{ borderColor: '#e8e4da' }}
                  >
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2.5 text-sm transition-colors duration-200"
                      style={{ color: palette.forest }}
                      onClick={() => setIsUserMenuOpen(false)}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = palette.cream;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <Settings className="mr-3 h-4 w-4" />
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2.5 text-sm transition-colors duration-200"
                      style={{ color: palette.forest }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = palette.cream;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      <LogOut className="mr-3 h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-lg transition-colors duration-200"
                style={{ color: palette.forest }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = palette.cream;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t" style={{ borderColor: '#e8e4da', background: palette.cream }}>
          <div className="px-4 pt-2 pb-3 space-y-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  color: isActive(item.href) ? palette.forest : palette.sage,
                  background: isActive(item.href) ? 'white' : 'transparent',
                }}
                onClick={() => setIsMenuOpen(false)}
                onMouseEnter={(e) => {
                  if (!isActive(item.href)) {
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.color = palette.forest;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive(item.href)) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = palette.sage;
                  }
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;