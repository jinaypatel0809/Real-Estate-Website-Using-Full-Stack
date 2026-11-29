import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative w-full bg-[#141414] text-white overflow-hidden border-t border-white/10">
      {/* Right Side Subtle Gold City Skyline Illustration */}
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none select-none hidden md:block absolute right-0 bottom-0 h-full w-auto opacity-30"
      >
        <path
          d="M20 220V145L48 132V220M62 220V115L96 98V220M110 220V85L146 68V220M162 220V42L196 22L224 42V220M238 220V74L276 58V220M290 220V108L326 95V220M338 220V138L360 130V220"
          stroke="#D6A64F"
          strokeWidth="2"
        />
        <path
          d="M196 22V220M146 68V220M96 98V220M276 58V220M326 95V220"
          stroke="#D6A64F"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Main Footer Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand Info & Social Icons (4 cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <svg
                width="38"
                height="38"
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
                <span className="text-[11px] text-white/70 tracking-wide mt-1">
                  Find Your Dream Home
                </span>
              </div>
            </Link>

            <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-xs">
              Your trusted partner in finding the perfect property.
            </p>

            {/* Circular Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-[#D6A64F] hover:border-[#D6A64F] flex items-center justify-center text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-[#D6A64F] hover:border-[#D6A64F] flex items-center justify-center text-white transition-all"
              >
                <svg
                  className="w-4 h-4 stroke-current"
                  fill="none"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-[#D6A64F] hover:border-[#D6A64F] flex items-center justify-center text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-white/25 bg-white/5 hover:bg-[#D6A64F] hover:border-[#D6A64F] flex items-center justify-center text-white transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-[#E3B35C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E3B35C] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E3B35C] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#E3B35C] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Property Categories (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Property Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link
                  to="/properties/apartments"
                  className="hover:text-[#E3B35C] transition-colors"
                >
                  Apartments
                </Link>
              </li>
              <li>
                <Link
                  to="/properties/villas"
                  className="hover:text-[#E3B35C] transition-colors"
                >
                  Villas
                </Link>
              </li>
              <li>
                <Link
                  to="/properties/independent-houses"
                  className="hover:text-[#E3B35C] transition-colors"
                >
                  Houses
                </Link>
              </li>
              <li>
                <Link
                  to="/properties/commercial"
                  className="hover:text-[#E3B35C] transition-colors"
                >
                  Commercial
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-bold text-white tracking-tight mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2.5 hover:text-[#E3B35C] transition-colors"
                >
                  <Phone className="w-4 h-4 text-white shrink-0 fill-white" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@realestate.com"
                  className="inline-flex items-center gap-2.5 hover:text-[#E3B35C] transition-colors"
                >
                  <Mail className="w-4 h-4 text-white shrink-0" />
                  <span>info@realestate.com</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-white shrink-0 fill-white" />
                <span>Ahmedabad, Gujarat</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/10 px-4 sm:px-6 lg:px-8 py-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
        <p>© {new Date().getFullYear()} RealEstate. All rights reserved.</p>
        <div className="flex items-center gap-5">
          <Link to="/about" className="hover:text-[#E3B35C] transition-colors">
            Privacy Policy
          </Link>
          <Link to="/about" className="hover:text-[#E3B35C] transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;