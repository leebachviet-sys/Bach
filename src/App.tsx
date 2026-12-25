import { useEffect, useState } from 'react';
import { Dna, Moon, Sun } from 'lucide-react';
import { DnaToolTab } from './components/DnaToolTab';
import { FlashcardsTab } from './components/FlashcardsTab';
import { GeneticsLabTab } from './components/GeneticsLabTab';
import { OverviewTab } from './components/OverviewTab';
import { QuizTab } from './components/QuizTab';
import { TabId } from './types/biology';

const THEME_KEY = 'biolab_theme';

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'dna', label: 'Công cụ ADN' },
  { id: 'genetics', label: 'Di truyền' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Trắc nghiệm' },
];

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage access failures
  }
  return 'light';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => getInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage access failures
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      {/* Top Bar (3-zone contract, 5 single-line nav links) */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
          >
            <Dna className="w-5 h-5" />
            <span>BioLab</span>
          </button>

          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-emerald-600 ${
                    isActive
                      ? 'border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              title={theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối'}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-500 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline">Sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span className="hidden sm:inline">Tối</span>
                </>
              )}
            </button>
          </div>
        </div>

        <nav
          aria-label="Điều hướng di động"
          className="md:hidden flex overflow-x-auto gap-4 px-4 border-t border-slate-100 dark:border-slate-800/80"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={`m-${item.id}`}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400'
                    : 'border-transparent text-slate-600 dark:text-slate-400'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {activeTab === 'overview' && <OverviewTab onNavigate={handleNavigate} />}
        {activeTab === 'dna' && <DnaToolTab />}
        {activeTab === 'genetics' && <GeneticsLabTab />}
        {activeTab === 'flashcards' && <FlashcardsTab />}
        {activeTab === 'quiz' && <QuizTab />}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-5 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        BioLab © 2026 · Nền tảng ôn luyện Sinh học chuyên sâu
      </footer>
    </div>
  );
}
