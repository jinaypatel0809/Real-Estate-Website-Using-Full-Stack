import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Headphones,
  User,
  LayoutGrid,
  MessageSquare,
  Send,
  ChevronDown,
  ArrowRight,
  Plus,
  Minus,
  CheckCircle2,
} from 'lucide-react';

const topContactCards = [
  {
    id: 'call',
    title: 'Call Us',
    primary: '+91 98765 43210',
    secondary: 'Mon - Sat, 9 AM - 7 PM',
    icon: Phone,
    href: 'tel:+919876543210',
  },
  {
    id: 'email',
    title: 'Email Us',
    primary: 'info@realestate.com',
    secondary: 'We reply within 24 hrs',
    icon: Mail,
    href: 'mailto:info@realestate.com',
  },
  {
    id: 'visit',
    title: 'Visit Us',
    primary: 'Ahmedabad, Gujarat',
    secondary: 'India - 382001',
    icon: MapPin,
    href: '#our-office',
  },
  {
    id: 'support',
    title: '24/7 Support',
    primary: '+91 98765 43210',
    secondary: 'For Urgent Enquiries',
    icon: Headphones,
    href: 'tel:+919876543210',
  },
];

const faqItems = [
  {
    id: 'list-property',
    question: 'How can I list my property for sale?',
    answer:
      'Click on "Post Property" or "List Property Now", enter your property details, pricing, location, and photos, and our verification team will publish your listing after a quick review.',
  },
  {
    id: 'required-documents',
    question: 'What documents are required to buy a property?',
    answer:
      'Key documents include identity and address proof (Aadhaar, PAN), passport-size photographs, income or bank statements (if availing finance), and title/NA/RERA verification papers reviewed during legal due diligence.',
  },
  {
    id: 'home-loan',
    question: 'Do you provide home loan assistance?',
    answer:
      'Yes, our property advisors connect you with leading partner banks and housing finance institutions to help compare interest rates, eligibility, and loan approval steps.',
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(null);
  const [mapZoom, setMapZoom] = useState(1);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    setSubmittedMessage(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full bg-[#F8F9FA] text-gray-900">
      {/* Hero Banner with Breadcrumb */}
      <section className="relative w-full h-64 sm:h-72 flex items-center overflow-hidden bg-[#14171d]">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Contact Us Luxury House Banner"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#11141a]/95 via-[#11141a]/70 to-[#11141a]/30" />

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs sm:text-sm text-white/85 mb-3">
            <Link to="/" className="hover:text-[#E3B35C] inline-flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-[#E3B35C]" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/50" />
            <span className="text-white font-medium">Contact</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Contact <span className="text-[#E3B35C]">Us</span>
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-white/85 max-w-md leading-relaxed">
            Have any questions? We&apos;re here to help you! <br />
            Get in touch with our team.
          </p>
          <span className="mt-3 block w-28 h-[3px] rounded-full bg-[#E3B35C]" />
        </div>
      </section>

      {/* Main Content Container */}
      <div className="w-full px-4 sm:px-6 lg:px-8 py-9 space-y-10">
        
        {/* Top 4 Quick Contact Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {topContactCards.map((card) => {
            const IconComp = card.icon;
            return (
              <a
                key={card.id}
                href={card.href}
                className="rounded-2xl bg-[#F9F4EC] border border-amber-900/10 px-5 py-4 shadow-2xs hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-full bg-[#E7DEC8] flex items-center justify-center text-gray-900 shrink-0">
                  <IconComp
                    className={`w-5 h-5 ${
                      card.id === 'call' || card.id === 'visit'
                        ? 'fill-gray-900 text-gray-900'
                        : 'text-gray-900'
                    }`}
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-extrabold text-gray-950">
                    {card.title}
                  </h2>
                  <p className="text-xs font-bold text-gray-800 truncate mt-0.5">
                    {card.primary}
                  </p>
                  <p className="text-[11px] text-gray-600 mt-0.5">
                    {card.secondary}
                  </p>
                </div>
              </a>
            );
          })}
        </section>

        {/* Middle Section: Send Us a Message Form + Our Office & Map */}
        <section id="our-office" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          
          {/* Left Form Card (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-200/80 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-start gap-3 mb-6">
                <span className="w-1 h-11 rounded-full bg-[#D6A64F] mt-0.5 shrink-0" />
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">
                    Send Us a Message
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                    Fill out the form below and we&apos;ll get back to you soon.
                  </p>
                </div>
              </div>

              {submittedMessage && (
                <div className="mb-5 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-900">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Thank you! Your message has been sent to our team.</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(false)}
                    className="text-xs font-bold underline cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Your Name */}
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="Your Name *"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>

                  {/* Your Email */}
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="Your Email *"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-800 fill-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>

                  {/* Subject */}
                  <div className="relative">
                    <LayoutGrid className="w-4 h-4 text-gray-800 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => handleFieldChange('subject', e.target.value)}
                      placeholder="Subject"
                      className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 py-3 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#D6A64F] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Your Message */}
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-gray-800 absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Your Message *"
                    className="w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3.5 pt-3 pb-2 text-xs sm:text-sm text-gray-900 placeholder:text-gray-500 focus:border-[#D6A64F] focus:outline-none resize-none"
                  />
                </div>

                {/* Send Message Button */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold py-3.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Our Office Details + Interactive Map Card (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
            
            {/* Office Address & Socials (5 cols) */}
            <div className="sm:col-span-5 bg-white rounded-3xl border border-gray-200/80 p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="w-1 h-7 rounded-full bg-[#D6A64F]" />
                  <h2 className="text-xl font-extrabold text-gray-950">
                    Our Office
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F7F1E5] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-gray-900 fill-gray-900" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-gray-950">
                        RealEstate Pvt. Ltd.
                      </p>
                      <p className="text-[11px] text-gray-600 leading-relaxed mt-0.5">
                        123, Business Park, Sindhu Bhavan, Ahmedabad - 382001, Gujarat, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F7F1E5] flex items-center justify-center shrink-0 mt-0.5">
                      <Phone className="w-4 h-4 text-gray-900 fill-gray-900" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold text-gray-950">
                        +91 98765 43210
                      </p>
                      <p className="text-[11px] text-gray-600 mt-0.5">
                        Mon - Sat, 9 AM - 7 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#F7F1E5] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-gray-900" />
                    </div>
                    <p className="text-xs font-semibold text-gray-800 break-all">
                      info@realestate.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Follow Us Row */}
              <div className="pt-5 mt-5 border-t border-gray-100">
                <p className="text-xs font-extrabold text-gray-950 mb-2.5">
                  Follow Us
                </p>
                <div className="flex items-center gap-2">
                  {['f', '◎', '▶', 'in'].map((mark, i) => (
                    <a
                      key={i}
                      href="#our-office"
                      aria-label="Social Media Link"
                      className="w-8 h-8 rounded-full bg-[#1f242d] hover:bg-[#D6A64F] text-white text-xs font-bold flex items-center justify-center transition-colors"
                    >
                      {mark}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Location Preview Card (7 cols) */}
            <div className="sm:col-span-7 relative rounded-3xl border border-gray-200/80 overflow-hidden shadow-xs bg-[#eef3e8] min-h-[300px] sm:min-h-[380px]">
              {/* Stylized Map Roads & Blocks */}
              <div
                style={{ transform: `scale(${mapZoom})` }}
                className="w-full h-full transition-transform duration-200 origin-center relative"
              >
                <div className="absolute inset-0 bg-[#f4f1ea]" />
                <div className="absolute top-12 inset-x-0 h-3.5 bg-white border-y border-gray-200 rotate-[6deg]" />
                <div className="absolute top-36 inset-x-0 h-3 bg-white border-y border-gray-200 -rotate-[4deg]" />
                <div className="absolute left-16 inset-y-0 w-3.5 bg-white border-x border-gray-200 rotate-[4deg]" />
                <div className="absolute right-14 inset-y-0 w-3 bg-white border-x border-gray-200 -rotate-[6deg]" />
                <div className="absolute top-20 left-8 w-24 h-16 rounded-lg bg-[#dcebd5]" />
                <div className="absolute bottom-14 right-8 w-28 h-20 rounded-lg bg-[#dcebd5]" />

                <span className="hidden sm:block text-[10px] font-semibold text-gray-500 rotate-45 absolute top-28 right-6">
                  Sindhu Bhavan Rd
                </span>

                {/* Office Pin Marker */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#ea4335] text-white shadow-md flex items-center justify-center border-2 border-white">
                    <MapPin className="w-4 h-4 fill-white" />
                  </div>
                  <span className="mt-1 text-[11px] font-extrabold text-[#b91c1c] bg-white/90 px-2 py-0.5 rounded shadow-2xs">
                    RealEstate Ahmedabad
                  </span>
                </div>
              </div>

              {/* Floating Top-Left Address Card */}
              <div className="absolute top-3 left-3 z-10 bg-white rounded-xl border border-gray-200/90 px-3.5 py-2.5 shadow-sm max-w-[200px]">
                <p className="text-xs font-extrabold text-gray-950">RealEstate</p>
                <p className="text-[11px] text-gray-600 mt-0.5">
                  Ahmedabad, Gujarat
                </p>
                <a
                  href="https://maps.google.com/?q=Sindhu+Bhavan+Ahmedabad"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-blue-600 hover:underline mt-1 inline-block"
                >
                  View larger map
                </a>
              </div>

              {/* Bottom-Right Zoom Controls */}
              <div className="absolute bottom-9 right-3 z-10 flex flex-col bg-white rounded-xl border border-gray-200 shadow-xs overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
                  aria-label="Zoom In Map"
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 border-b border-gray-200 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setMapZoom((z) => Math.max(0.9, +(z - 0.1).toFixed(2)))}
                  aria-label="Zoom Out Map"
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Map Attribution Bar */}
              <div className="absolute bottom-0 inset-x-0 z-10 bg-white/90 px-3 py-1 flex items-center justify-between text-[10px] text-gray-600 border-t border-gray-200/70">
                <span className="font-bold text-gray-700">Google</span>
                <span>Map data ©2026</span>
                <span>Terms</span>
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions Section */}
        <section className="rounded-3xl bg-[#F9F4EC] border border-amber-900/10 p-6 sm:p-8 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-1 h-8 rounded-full bg-[#D6A64F]" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-gray-50 border border-[#D6A64F]/60 text-gray-950 text-xs font-semibold px-4 py-2 transition-colors"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {faqItems.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 text-xs sm:text-sm font-extrabold text-gray-950 hover:bg-gray-50/70 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-800 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom Dark CTA Banner: Let's Find Your Dream Home Together */}
        <section className="relative rounded-3xl bg-[#161616] text-white overflow-hidden shadow-lg flex flex-col lg:flex-row items-stretch justify-between">
          <div className="flex-1 px-6 py-7 sm:px-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D6A64F]/15 border border-[#D6A64F]/40 flex items-center justify-center shrink-0">
                <Home className="w-6 h-6 text-[#E3B35C]" />
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  Let&apos;s Find Your <span className="text-[#E3B35C]">Dream Home</span>{' '}
                  Together
                </h2>
                <p className="text-xs sm:text-sm text-white/75 mt-0.5">
                  Get in touch with us today and take the first step towards your dream property.
                </p>
              </div>
            </div>

            <Link
              to="/properties"
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-xl bg-[#D6A64F] hover:bg-[#c5953e] text-white text-xs sm:text-sm font-semibold px-6 py-3 shadow-md transition-colors shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Villa Photo */}
          <div className="w-full lg:w-80 xl:w-96 h-44 lg:h-auto shrink-0 relative">
            <img
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80"
              alt="Dream Home Showcase"
              className="w-full h-full object-cover"
            />
            <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#161616] to-transparent" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactPage;