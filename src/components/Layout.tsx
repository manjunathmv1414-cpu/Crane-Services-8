import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ArrowUpRight, ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES, INDUSTRIES } from '../data/siteData';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: React.ReactNode;
}

const PRIMARY_NAV = [
  { label: 'Services', path: '/services' },
  { label: 'Equipment', path: '/equipment-and-crane-solutions' },
  { label: 'Industries', path: '/industries-we-serve' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about-us' },
];

const ALL_MAIN_PAGES = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about-us' },
  { label: 'Our Services', path: '/services' },
  { label: 'Crane Rental Services', path: '/crane-rental-services' },
  { label: 'Equipment & Crane Solutions', path: '/equipment-and-crane-solutions' },
  { label: 'Industries We Serve', path: '/industries-we-serve' },
  { label: 'Projects & Applications', path: '/projects' },
  { label: 'Safety & Operational Practices', path: '/safety-and-operational-practices' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Insights', path: '/insights' },
  { label: 'Contact Us', path: '/contact-us' },
  { label: 'Request a Quote', path: '/request-a-quote' },
];

export const Layout: React.FC<LayoutProps> = ({ currentPath, onNavigate, children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const isPathActive = (path: string) => {
    if (path === '/services') {
      return currentPath === '/services' || currentPath === '/crane-rental-services' || currentPath.startsWith('/services/');
    }
    return currentPath === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F1E8] text-[#141B3A]">
      {/* Strict 3-Zone Top Navigation Bar (64px height) */}
      <header className="sticky top-0 z-50 h-16 bg-[#141B3A]/95 backdrop-blur-md border-b border-[#F5F1E8]/10">
        <div className="max-w-[1380px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#F5F1E8] hover:text-[#F2A541] transition-colors whitespace-nowrap shrink-0"
          >
            {COMPANY_INFO.name}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {PRIMARY_NAV.map((item) => {
              const active = isPathActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.path)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[#F2A541]'
                      : 'text-[#F5F1E8]/85 hover:text-[#F5F1E8]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#F2A541] transition-transform origin-left duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/request-a-quote')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Request a Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F1E8] border border-[#F5F1E8]/20 hover:border-[#F2A541] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-[#141B3A] text-[#F5F1E8] overflow-y-auto border-t border-[#F5F1E8]/10">
          <div className="px-6 py-8 space-y-8">
            {/* Immediate Conversion & Click-to-Call */}
            <div className="grid grid-cols-1 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/request-a-quote')}
                className="w-full py-3.5 px-5 bg-[#F2A541] text-[#141B3A] font-display font-bold text-sm text-center min-h-[44px]"
              >
                Request a Crane Quote
              </button>
              <a
                href={COMPANY_INFO.phoneHref}
                className="w-full py-3.5 px-5 border border-[#F5F1E8]/25 text-[#F5F1E8] font-medium text-sm flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4 text-[#F2A541]" />
                <span>Call {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Main Pages */}
            <div>
              <p className="font-mono text-xs text-[#F2A541] mb-3">Company &amp; Pages</p>
              <ul className="divide-y divide-[#F5F1E8]/10 border-y border-[#F5F1E8]/10">
                {ALL_MAIN_PAGES.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={`flex items-center justify-between py-3.5 text-base font-medium min-h-[44px] ${
                        currentPath === item.path ? 'text-[#F2A541]' : 'text-[#F5F1E8]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dedicated Services */}
            <div>
              <p className="font-mono text-xs text-[#F2A541] mb-3">Lifting Services</p>
              <ul className="space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => handleNavClick(e, `/services/${service.slug}`)}
                      className="flex items-baseline gap-3 py-1.5 text-sm text-[#F5F1E8]/80 hover:text-[#F2A541]"
                    >
                      <span className="font-mono text-xs text-[#F2A541] tabular-nums">{service.number}</span>
                      <span>{service.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* SECTION 12 — Professional Footer (Midnight Indigo + Deep Maroon contrast band) */}
      <footer className="bg-[#141B3A] text-[#F5F1E8] border-t border-[#F5F1E8]/10">
        {/* Deep Maroon Pre-Footer Direct Enquiry Bar */}
        <div className="bg-[#4A0E0E] bg-blueprint-maroon border-b border-[#F5F1E8]/10">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-[#F2A541] mb-1">Direct Project Dispatch &amp; Enquiries</p>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#F5F1E8]">
                Planning a heavy lift or commercial crane schedule?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#F5F1E8]/30 text-[#F5F1E8] text-sm font-medium hover:border-[#F2A541] hover:text-[#F2A541] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#F2A541]" />
                <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/request-a-quote')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F2A541] text-[#141B3A] text-sm font-bold hover:bg-[#E0912B] transition-colors whitespace-nowrap"
              >
                <span>Submit Project Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            {/* Brand & Contact */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, '/')}
                className="font-display text-2xl font-extrabold tracking-tight text-[#F5F1E8] inline-block"
              >
                {COMPANY_INFO.name}
              </a>
              <p className="text-sm text-[#F5F1E8]/75 leading-relaxed max-w-sm">
                Professional crane rental and heavy lifting services supporting construction contractors, industrial manufacturers, civil engineers, and logistics operators.
              </p>
              <div className="space-y-3 pt-2 text-sm text-[#F5F1E8]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F2A541] mt-1 shrink-0" />
                  <span>
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#F2A541] shrink-0" />
                  <a href={COMPANY_INFO.phoneHref} className="hover:text-[#F2A541] transition-colors tabular-nums">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#F2A541] shrink-0" />
                  <a href={COMPANY_INFO.emailHref} className="hover:text-[#F2A541] transition-colors break-all">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-5 pt-2 text-xs font-mono text-[#F5F1E8]/65">
                <a
                  href="#linkedin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact-us');
                  }}
                  className="hover:text-[#F2A541] transition-colors"
                >
                  LinkedIn
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#instagram"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/projects');
                  }}
                  className="hover:text-[#F2A541] transition-colors"
                >
                  Project Archive
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href="#insights"
                  onClick={(e) => handleNavClick(e, '/insights')}
                  className="hover:text-[#F2A541] transition-colors"
                >
                  Field Insights
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-xs text-[#F2A541] mb-4">Quick Navigation</h3>
              <ul className="space-y-2.5 text-sm text-[#F5F1E8]/80">
                {[
                  { label: 'Home', path: '/' },
                  { label: 'About Us', path: '/about-us' },
                  { label: 'Crane Rental Services', path: '/crane-rental-services' },
                  { label: 'Equipment Solutions', path: '/equipment-and-crane-solutions' },
                  { label: 'Projects & Work', path: '/projects' },
                  { label: 'Safety Practices', path: '/safety-and-operational-practices' },
                  { label: 'FAQs', path: '/faqs' },
                  { label: 'Blog & Insights', path: '/insights' },
                  { label: 'Contact Us', path: '/contact-us' },
                ].map((link) => (
                  <li key={link.path}>
                    <a
                      href={link.path}
                      onClick={(e) => handleNavClick(e, link.path)}
                      className="hover:text-[#F2A541] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Crane Rental Services */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs text-[#F2A541] mb-4">Crane Rental Services</h3>
              <ul className="space-y-2.5 text-sm text-[#F5F1E8]/80">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <a
                      href={`/services/${service.slug}`}
                      onClick={(e) => handleNavClick(e, `/services/${service.slug}`)}
                      className="hover:text-[#F2A541] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries Served */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-xs text-[#F2A541] mb-4">Industries Served</h3>
              <ul className="space-y-2.5 text-sm text-[#F5F1E8]/80">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.id}>
                    <a
                      href="/industries-we-serve"
                      onClick={(e) => handleNavClick(e, '/industries-we-serve')}
                      className="hover:text-[#F2A541] transition-colors"
                    >
                      {industry.title}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-[#F5F1E8]/10">
                <p className="text-xs text-[#F5F1E8]/65 leading-relaxed">
                  Operating Hours: {COMPANY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-14 pt-8 border-t border-[#F5F1E8]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F1E8]/60">
            <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="/privacy-policy"
                onClick={(e) => handleNavClick(e, '/privacy-policy')}
                className="hover:text-[#F2A541] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/terms-and-conditions"
                onClick={(e) => handleNavClick(e, '/terms-and-conditions')}
                className="hover:text-[#F2A541] transition-colors"
              >
                Terms and Conditions
              </a>
              <a
                href="/request-a-quote"
                onClick={(e) => handleNavClick(e, '/request-a-quote')}
                className="text-[#F2A541] hover:underline"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
