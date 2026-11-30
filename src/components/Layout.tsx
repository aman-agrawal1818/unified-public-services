import { useState } from 'react';
import { NavLink, Link, Outlet } from 'react-router-dom';
import { Mic, LayoutGrid, FileText, Sparkles, LayoutDashboard, Info, Menu, X } from 'lucide-react';
import { useApp } from '@/state/AppContext';
import type { Language } from '@/data/types';

const NAV_ITEMS = [
  { to: '/assistant', icon: Sparkles, label: 'Ask Anything', hi: 'कुछ भी पूछें' },
  { to: '/get-help', icon: Mic, label: 'Get Help', hi: 'सहायता पाएं' },
  { to: '/complaint', icon: FileText, label: 'Raise a Complaint', hi: 'शिकायत करें' },
  { to: '/explore', icon: LayoutGrid, label: 'Explore Services', hi: 'सेवाएं देखें' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', hi: 'डैशबोर्ड' },
  { to: '/about', icon: Info, label: 'About', hi: 'परिचय' },
];

export default function Layout() {
  const { lang, setLang } = useApp();
  const [open, setOpen] = useState(false);

  const label = (item: (typeof NAV_ITEMS)[number]) => (lang === 'hi' ? item.hi : item.label);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal-950 texture-grain">
      <header className="sticky top-0 z-50 border-b border-charcoal-700/50 bg-charcoal-950/85 backdrop-blur-xl">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 shadow-[0_0_24px_-4px_rgba(47,158,114,0.6)]">
              <Mic className="h-4.5 w-4.5 text-ivory-50" strokeWidth={2} />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[15px] font-medium tracking-tight text-ivory-100">
                Unified Public Service
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-copper-400">
                One Voice · HackOS Prototype
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-charcoal-700/70 text-ivory-100'
                      : 'text-ivory-300/80 hover:text-ivory-100 hover:bg-charcoal-800/60'
                  }`
                }
              >
                {label(item)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-charcoal-600/70 p-0.5" role="group" aria-label="Language">
              {(['en', 'hi'] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition-colors ${
                    lang === l ? 'bg-copper-600/40 text-copper-300' : 'text-ivory-300/70 hover:text-ivory-100'
                  }`}
                >
                  {l === 'en' ? 'EN' : 'हिं'}
                </button>
              ))}
            </div>
            <button
              className="lg:hidden rounded-full p-2 text-ivory-200 hover:bg-charcoal-800"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden border-t border-charcoal-700/50 bg-charcoal-950/95 px-5 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                    isActive ? 'bg-charcoal-700/70 text-ivory-100' : 'text-ivory-300/90 hover:bg-charcoal-800/60'
                  }`
                }
              >
                <item.icon className="h-4 w-4 text-copper-400" />
                {label(item)}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-charcoal-700/50 bg-charcoal-900/40">
        <div className="container-page flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ivory-300/60 max-w-md leading-relaxed">
            A HackOS Round 2 demonstration prototype. Assistant responses are generated by a local rule-based engine —
            not a live AI model, and no complaint here is officially submitted to any authority.
          </p>
          <div className="flex items-center gap-4 text-xs text-ivory-300/60">
            <Link to="/about" className="hover:text-ivory-100 transition-colors">About</Link>
            <Link to="/explore" className="hover:text-ivory-100 transition-colors">Services</Link>
            <span className="font-mono text-[10px] uppercase tracking-widest">UPSP · 2026</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
