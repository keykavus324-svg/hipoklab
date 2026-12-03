import { ArrowLeft, FileText, NotebookPen, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { LibraryResource } from '../../types/hipoklab';
import { DocumentPanel } from './DocumentPanel';
import { NotebookPanel } from './NotebookPanel';

interface SplitViewReaderProps {
  resource: LibraryResource;
  completed: boolean;
  onToggleComplete: () => void;
  onBack: () => void;
  onNotify: (message: string) => void;
  fontSizeStep: number;
  onFontSizeStep: (step: number) => void;
  notesVersion: number;
}

/**
 * Split-View Çalışma Masası:
 * Geniş ekranda sol = akademik doküman, sağ = kişisel not defteri.
 * Mobilde sekmeli görünüm: Belge / Defter.
 */
export function SplitViewReader({
  resource,
  completed,
  onToggleComplete,
  onBack,
  onNotify,
  fontSizeStep,
  onFontSizeStep,
  notesVersion,
}: SplitViewReaderProps) {
  const [mobileTab, setMobileTab] = useState<'doc' | 'note'>('doc');

  // ESC ile okuyucudan çıkış
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  return (
    <div className="fixed inset-0 z-40 flex animate-fade-in bg-base">
      {/* Sol: Akademik doküman + kişisel defter sütunu */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Okuyucu üst çubuğu */}
        <div className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-surface px-3 sm:gap-3 sm:px-4">
          <button
            type="button"
            onClick={onBack}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface2 px-2.5 py-1.5 text-[11px] font-medium text-sub transition hover:border-accent/40 hover:text-accent"
          >
            <ArrowLeft size={13} />
            <span className="hidden sm:inline">Kütüphaneye Dön</span>
            <span className="sm:hidden">Geri</span>
          </button>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-fg">{resource.title}</p>
            <p className="truncate text-[10px] text-faint">
              {resource.course} · {resource.resourceType} · {resource.committee}
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-faint transition hover:bg-surface2 hover:text-fg"
            aria-label="Okuyucuyu kapat"
            title="Kapat (Esc)"
          >
            <X size={15} />
          </button>
        </div>

        {/* Mobil sekmeler — geniş ekranda gizli */}
        <div className="flex shrink-0 gap-1 border-b border-line bg-surface px-3 py-1.5 md:hidden">
          {(
            [
              { key: 'doc' as const, label: 'Belge', icon: FileText },
              { key: 'note' as const, label: 'Not Defterim', icon: NotebookPen },
            ]
          ).map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setMobileTab(t.key)}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-semibold transition ${
                mobileTab === t.key
                  ? 'border border-accent/40 bg-accent/12 text-accent'
                  : 'border border-transparent text-faint'
              }`}
            >
              <t.icon size={13} /> {t.label}
            </button>
          ))}
        </div>

        {/* Split gövde — md altında sekmeye göre tek panel */}
        <div className="flex min-h-0 flex-1">
          <div className={`min-w-0 flex-1 ${mobileTab === 'doc' ? 'flex' : 'hidden'} md:flex`}>
            <DocumentPanel
              resource={resource}
              completed={completed}
              onToggleComplete={onToggleComplete}
              fontSizeStep={fontSizeStep}
              onFontSizeStep={onFontSizeStep}
            />
          </div>
          <div
            className={`w-full shrink-0 ${mobileTab === 'note' ? 'flex' : 'hidden'} md:w-auto md:flex`}
          >
            <NotebookPanel
              key={`${resource.id}-${notesVersion}`}
              resourceId={resource.id}
              resourceTitle={resource.title}
              onNotify={onNotify}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
