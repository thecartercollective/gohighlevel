import { useState } from 'react';
import { LayoutDashboard, Users, Kanban, DollarSign, Megaphone, Settings, Menu, X } from 'lucide-react';
import { useData } from '../context/useData';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'contacts', label: 'Contacts', icon: Users },
  { id: 'pipelines', label: 'Pipelines', icon: Kanban },
  { id: 'closed-deals', label: 'Closed Deals', icon: DollarSign },
  { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Header({ currentPage, onNavigate }) {
  const { userName } = useData();
  const [mobileOpen, setMobileOpen] = useState(false);

  const initials = userName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <header className="bg-brand-black text-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">🦩</span>
          <h1 className="font-display text-lg sm:text-xl font-bold tracking-wide">
            The Carter Collective
          </h1>
        </div>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-brand-pink text-white'
                    : 'text-white/80 hover:text-brand-aqua hover:bg-white/5'
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full bg-brand-aqua text-black font-bold flex items-center justify-center text-sm"
            title={userName}
            aria-label={`Logged in as ${userName}`}
          >
            {initials}
          </div>
        </div>

        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden flex flex-col border-t border-white/10" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center gap-2 px-4 py-3 text-left text-sm font-semibold ${
                  active ? 'bg-brand-pink text-white' : 'text-white/80'
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
