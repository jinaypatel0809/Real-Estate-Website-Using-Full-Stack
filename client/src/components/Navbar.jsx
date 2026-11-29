import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  User,
  Plus,
  Menu,
  X,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

const propertyCategories = [
  { name: 'All Properties', path: '/properties' },
  { name: 'Residential', path: '/properties/residential' },
  { name: 'Commercial', path: '/properties/commercial' },
  { name: 'Apartments', path: '/properties/apartments' },
  { name: 'Villas', path: '/properties/villas' },
  { name: 'Independent Houses', path: '/properties/independent-houses' },
  { name: 'Plots & Land', path: '/properties/plots-land' },
  { name: 'Office Spaces', path: '/properties/office-spaces' },
  { name: 'New Projects', path: '/properties/new-projects' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('currentUser');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const dropdownRef = useRef(null);
  const accountDropdownRef = useRef(null);
  const mobileAccountDropdownRef = useRef(null);
  const location = useLocation();

  // Dropdown bahar click kare to close thava mate
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (
        !accountDropdownRef.current?.contains(event.target) &&
        !mobileAccountDropdownRef.current?.contains(event.target)
      ) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const syncCurrentUser = () => {
      const storedUser = localStorage.getItem('currentUser');
      setCurrentUser(storedUser ? JSON.parse(storedUser) : null);
    };

    window.addEventListener('auth-state-changed', syncCurrentUser);
    return () => {
      window.removeEventListener('auth-state-changed', syncCurrentUser);
    };
  }, []);

  // Route change thay tyare dropdowns close karva mate
  useEffect(() => {
    setDropdownOpen(false);
    setAccountDropdownOpen(false);
    setMobileMenuOpen(false);
    setMobileDropdownOpen(false);
  }, [location.pathname]);

  const isPropertiesActive = location.pathname.startsWith('/properties');

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setAccountDropdownOpen(false);
    navigate('/login', { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[#E3B35C] before:content-[""] before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-[#E3B35C] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#E3B35C]'
        : 'text-white/90 hover:text-[#E3B35C]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-[#14171d]/95 via-[#1c2331]/95 to-[#2a384c]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <svg
              width="40"
              height="40"
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <path
                d="M6 19L22 6L38 19V38H27V25H17V38H6V19Z"
                stroke="#E3B35C"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M17 24L22 19L27 24V38H17V24Z"
                fill="#E3B35C"
                fillOpacity="0.25"
                stroke="#E3B35C"
                strokeWidth="2"
              />
              <rect x="20.5" y="28" width="3" height="10" fill="#E3B35C" />
            </svg>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">
                RealEstate
              </span>
              <span className="text-[11px] text-white/75 tracking-wide mt-1">
                Find Your Dream Home
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>

            {/* Properties Click Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`relative flex items-center gap-1.5 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isPropertiesActive
                    ? 'text-[#E3B35C] before:content-[""] before:absolute before:top-0 before:left-0 before:w-full before:h-[2px] before:bg-[#E3B35C] after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#E3B35C]'
                    : 'text-white/90 hover:text-[#E3B35C]'
                }`}
              >
                <span>Properties</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#E3B35C]' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 mt-3 w-56 rounded-xl bg-[#18202c] border border-white/15 shadow-2xl py-2 z-50">
                  {propertyCategories.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/properties'}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E3B35C]/15 text-[#E3B35C] font-semibold border-l-2 border-[#E3B35C]'
                            : 'text-white/90 hover:bg-white/5 hover:text-[#E3B35C]'
                        }`
                      }
                    >
                      {item.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/buy" className={navLinkClass}>
              Buy
            </NavLink>
            <NavLink to="/sell" className={navLinkClass}>
              Sell
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right: Action Icons & Post Property CTA */}
          <div className="hidden lg:flex items-center gap-3.5">
            <Link
              to="/favourites"
              title="Saved Properties"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 hover:border-[#E3B35C] flex items-center justify-center text-white transition-all"
            >
              <Heart className="w-4 h-4 fill-white" />
            </Link>

            {currentUser ? (
              <div className="relative" ref={accountDropdownRef}>
                <button
                  type="button"
                  onClick={() => setAccountDropdownOpen((open) => !open)}
                  aria-expanded={accountDropdownOpen}
                  className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span className="max-w-36 truncate">{currentUser.fullName}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {accountDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-xl bg-[#18202c] border border-white/15 shadow-2xl py-2">
                    <p className="px-4 py-2 text-xs text-white/60 truncate">{currentUser.email}</p>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-white hover:bg-white/10"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                title="Account / Login"
                className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 hover:border-[#E3B35C] flex items-center justify-center text-white transition-all"
              >
                <User className="w-4 h-4 fill-white" />
              </Link>
            )}

            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-2 text-xs font-semibold text-white/90 hover:border-[#E3B35C] hover:text-[#E3B35C] transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Login</span>
            </Link>

            <Link
              to="/admin/add-property"
              className="ml-1 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D6A64F] hover:bg-[#e3b35c] text-white font-semibold text-sm shadow-md transition-all duration-200"
            >
              <span>Sell Property</span>
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg text-white hover:bg-white/10"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161c26] border-t border-white/10 px-4 pt-3 pb-6 space-y-1 max-h-[85vh] overflow-y-auto">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block py-2.5 text-sm font-medium ${
                isActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`
            }
          >
            Home
          </NavLink>

          {/* Mobile Properties Accordion */}
          <div>
            <button
              type="button"
              onClick={() => setMobileDropdownOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between py-2.5 text-sm font-medium ${
                isPropertiesActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`}
            >
              <span>Properties</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileDropdownOpen ? 'rotate-180 text-[#E3B35C]' : ''
                }`}
              />
            </button>

            {mobileDropdownOpen && (
              <div className="pl-3 space-y-1 border-l border-white/15 ml-1 my-1">
                {propertyCategories.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/properties'}
                    className={({ isActive }) =>
                      `block py-2 px-3 rounded-lg text-sm ${
                        isActive
                          ? 'bg-[#E3B35C]/15 text-[#E3B35C] font-medium'
                          : 'text-white/80 hover:text-[#E3B35C]'
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/buy"
            className={({ isActive }) =>
              `block py-2.5 text-sm font-medium ${
                isActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`
            }
          >
            Buy
          </NavLink>
          <NavLink
            to="/rent"
            className={({ isActive }) =>
              `block py-2.5 text-sm font-medium ${
                isActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`
            }
          >
            Rent
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `block py-2.5 text-sm font-medium ${
                isActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`
            }
          >
            About Us
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `block py-2.5 text-sm font-medium ${
                isActive ? 'text-[#E3B35C]' : 'text-white hover:text-[#E3B35C]'
              }`
            }
          >
            Contact
          </NavLink>
          <Link
            to="/admin/login"
            className="flex items-center gap-2 py-2.5 text-sm font-medium text-white hover:text-[#E3B35C]"
          >
            <ShieldCheck className="w-4 h-4" />
            Admin Login
          </Link>

          <div className="pt-4 mt-2 flex items-center gap-3 border-t border-white/10">
            <Link
              to="/favourites"
              className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white"
            >
              <Heart className="w-4 h-4 fill-white" />
            </Link>
            {currentUser ? (
              <div className="relative flex-1" ref={mobileAccountDropdownRef}>
                <button
                  type="button"
                  onClick={() => setAccountDropdownOpen((open) => !open)}
                  aria-expanded={accountDropdownOpen}
                  className="w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <User className="w-4 h-4 shrink-0" />
                    <span className="truncate">{currentUser.fullName}</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${accountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {accountDropdownOpen && (
                  <div className="absolute left-0 right-0 mt-1 rounded-xl bg-[#202a38] border border-white/15 shadow-xl py-2 z-50">
                    <p className="px-4 py-2 text-xs text-white/60 truncate">{currentUser.email}</p>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-white hover:bg-white/10"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center text-white"
              >
                <User className="w-4 h-4 fill-white" />
              </Link>
            )}
            <Link
              to="/admin/add-property"
              className="flex-1 text-center py-2.5 rounded-full bg-[#D6A64F] text-white font-semibold text-sm"
            >
              Sell Property +
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;