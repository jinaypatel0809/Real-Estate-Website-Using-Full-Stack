import React, { useState } from 'react';
import { MailCheck } from 'lucide-react';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="w-full bg-white py-12 sm:py-16 border-t border-gray-100">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F5] rounded-3xl border border-gray-200/70 px-6 py-8 sm:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xs">
          
          {/* Left Side: Gold Envelope Icon + Heading & Subtitle */}
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#D6A64F]/12 flex items-center justify-center shrink-0">
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="4"
                  y="7"
                  width="28"
                  height="22"
                  rx="4"
                  stroke="#D6A64F"
                  strokeWidth="2.4"
                />
                <path
                  d="M5.5 9L18 19L30.5 9"
                  stroke="#D6A64F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23 23L31 29"
                  stroke="#D6A64F"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight">
                Stay Updated With Latest Properties
              </h2>
              <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
                Get the latest property listings and real estate updates.
              </p>
            </div>
          </div>

          {/* Right Side: Pill Email Input + Subscribe Button */}
          <div className="w-full lg:w-auto lg:min-w-[460px] xl:min-w-[520px]">
            {subscribed ? (
              <div className="flex items-center justify-between gap-3 bg-white border border-[#D6A64F] rounded-full px-5 py-3 text-sm font-semibold text-gray-900 shadow-xs">
                <span className="inline-flex items-center gap-2 text-[#b88732]">
                  <MailCheck className="w-5 h-5" />
                  Subscribed! You will receive latest property updates.
                </span>
                <button
                  type="button"
                  onClick={() => setSubscribed(false)}
                  className="text-xs font-bold text-gray-500 hover:text-gray-900 cursor-pointer"
                >
                  Reset
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex items-center bg-white rounded-full border border-gray-200 focus-within:border-[#D6A64F] pl-5 pr-1.5 py-1.5 shadow-2xs transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none pr-3"
                />
                <button
                  type="submit"
                  className="px-6 sm:px-7 py-2.5 sm:py-3 rounded-full bg-[#C69742] hover:bg-[#b58632] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;