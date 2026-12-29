import { Menu, RefreshCw, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onRefresh: () => void;
  isRefreshing: boolean;
}

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#route-planner', label: 'Route Planner' },
  { href: '#traffic', label: 'Live Map' },
  { href: '#monitoring', label: 'Monitoring' },
  { href: '#analytics', label: 'Analytics' },
];

export function Navbar({ onRefresh, isRefreshing }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-700/40 bg-[#06101F]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Logo & Single-Line Brand Title */}
        <a
          href="#overview"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#0C1F3A" stroke="#22D3EE" strokeWidth="1.25" strokeOpacity="0.65" />
            <path
              d="M9 24V13.5M23 24V13.5M9 13.5L11 9.5L13 13.5M23 13.5L21 9.5L19 13.5M12 24V19C12 16.7909 13.7909 15 16 15C18.2091 15 20 16.7909 20 19V24"
              stroke="#22D3EE"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M16 19.5V24" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
            <circle cx="16" cy="7.5" r="1.5" fill="#FB923C" />
          </svg>
          <span className="font-display text-base font-semibold tracking-tight sm:text-lg whitespace-nowrap shrink-0">
            Hyderabad Mobility
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-slate-300 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu toggle) */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-4 text-sm font-semibold text-[#06101F] transition-colors duration-150 hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06101F] disabled:opacity-70 cursor-pointer"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh Data</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-[#081529] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800/60 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#feedback"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-orange-300 transition-colors hover:bg-slate-800/60"
            >
              Share Feedback
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
