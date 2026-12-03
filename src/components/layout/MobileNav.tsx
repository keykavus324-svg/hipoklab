import { BookOpen, GraduationCap, Images, LayoutDashboard, Stethoscope } from 'lucide-react';
import type { ViewKey } from './Sidebar';

interface MobileNavProps {
  currentView: ViewKey;
  onViewChange: (view: ViewKey) => void;
}

const ITEMS: { key: ViewKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Panel', icon: LayoutDashboard },
  { key: 'library', label: 'Kütüphane', icon: BookOpen },
  { key: 'atlas', label: 'Atlas', icon: Images },
  { key: 'exam', label: 'Sınav', icon: GraduationCap },
  { key: 'cases', label: 'Vakalar', icon: Stethoscope },
];

/**
 * Mobil alt navigasyon çubuğu (md altında görünür).
 * iOS/Android güvenli alan (safe-area) desteklidir.
 */
export function MobileNav({ currentView, onViewChange }: MobileNavProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-base/95 backdrop-blur-xl md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Mobil navigasyon"
    >
      <div className="flex h-[58px] items-stretch">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.key === currentView;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onViewChange(item.key)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-1 transition ${
                active ? 'text-accent' : 'text-faint'
              }`}
            >
              <span
                className={`flex h-7 w-11 items-center justify-center rounded-full transition ${
                  active ? 'bg-accent/15' : ''
                }`}
              >
                <Icon size={17} />
              </span>
              <span className="truncate text-[9px] font-semibold uppercase tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
