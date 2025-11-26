import React, { useState, useEffect } from 'react';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      // close mobile menu on scroll
      setOpen(false);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all ${
        scrolled
          ? 'backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80 shadow-[0_18px_60px_rgba(15,23,42,0.9)]'
          : 'backdrop-blur bg-slate-950/60 border-b border-transparent'
      }`}
    >
      <div className="section-container py-2">
        {/* Glass / gradient shell */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900/60 shadow-soft-lg">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-500/10 via-emerald-400/5 to-sky-500/10 opacity-70 mix-blend-soft-light" />
          <div className="relative flex items-center justify-between px-3 py-2 sm:px-4 sm:py-2.5">
            {/* Logo / name */}
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 group"
            >
              <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-lg font-semibold shadow-soft-lg group-hover:scale-105 transition-transform">
                JD
              </div>
              <span className="text-sm sm:text-base font-semibold tracking-tight text-slate-50">
                Jainam Damanwala
              </span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="relative px-1 py-1 hover:text-slate-50 transition group/nav"
                >
                  {item.label}
                  <span className="pointer-events-none absolute inset-x-1 -bottom-1 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-primary-400 via-emerald-400 to-sky-400 transition-transform group-hover/nav:scale-x-100" />
                </button>
              ))}
              <a
                href="/Jainam_Damanwala_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-primary-500/60 bg-primary-500/10 px-4 py-1.5 text-xs font-medium text-primary-50 shadow-soft-lg hover:bg-primary-500 hover:text-white hover:border-primary-400 transition"
              >
                Download Resume
              </a>
            </nav>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 p-2 text-slate-100"
            >
              <span className="sr-only">Toggle navigation</span>
              <div className="space-y-1.5">
                <span
                  className={`block h-0.5 w-5 bg-slate-100 transition-transform ${
                    open ? 'translate-y-1.5 rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-0.5 w-4 bg-slate-400 transition-opacity ${
                    open ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-slate-100 transition-transform ${
                    open ? '-translate-y-1.5 -rotate-45' : ''
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Mobile nav */}
          {open && (
            <div className="border-t border-slate-800 bg-slate-950/95 backdrop-blur">
              <div className="flex flex-col gap-1 px-4 py-3 text-sm text-slate-200">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleNavClick(item.id);
                      setOpen(false);
                    }}
                    className="w-full text-left py-2 hover:text-white"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href="/Jainam_Damanwala_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center justify-center rounded-full border border-primary-500/70 bg-primary-500/10 px-4 py-2 text-xs font-medium text-primary-50 shadow-soft-lg hover:bg-primary-500 hover:text-white transition"
                >
                  Download Resume
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
