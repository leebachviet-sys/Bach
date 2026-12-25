import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  RotateCcw,
  RotateCw,
  Shuffle,
} from 'lucide-react';
import { FLASHCARDS } from '../data/biologyData';
import { FlashcardItem } from '../types/biology';

type FilterMode = 'all' | 'learning' | 'mastered';

const STORAGE_KEY = 'biolab_mastered_cards';

function loadMastered(): string[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function FlashcardsTab() {
  const [deck, setDeck] = useState<FlashcardItem[]>(FLASHCARDS);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMastered());
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(FLASHCARDS.map((c) => c.category)))],
    []
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [masteredIds]);

  const filteredDeck = useMemo(() => {
    return deck.filter((card) => {
      if (categoryFilter !== 'all' && card.category !== categoryFilter) {
        return false;
      }
      if (filterMode === 'mastered') return masteredIds.includes(card.id);
      if (filterMode === 'learning') return !masteredIds.includes(card.id);
      return true;
    });
  }, [deck, categoryFilter, filterMode, masteredIds]);

  const safeIndex =
    filteredDeck.length > 0 ? Math.min(currentIndex, filteredDeck.length - 1) : 0;
  const activeCard = filteredDeck[safeIndex] || null;
  const isActiveMastered = activeCard ? masteredIds.includes(activeCard.id) : false;

  const goToIndex = useCallback(
    (nextIdx: number) => {
      if (filteredDeck.length === 0) return;
      setIsFlipped(false);
      setCurrentIndex((nextIdx + filteredDeck.length) % filteredDeck.length);
    },
    [filteredDeck.length]
  );

  const handleNext = useCallback(() => goToIndex(safeIndex + 1), [goToIndex, safeIndex]);
  const handlePrev = useCallback(() => goToIndex(safeIndex - 1), [goToIndex, safeIndex]);
  const handleFlip = useCallback(() => {
    if (!activeCard) return;
    setIsFlipped((prev) => !prev);
  }, [activeCard]);

  const toggleMastered = () => {
    if (!activeCard) return;
    setMasteredIds((prev) =>
      prev.includes(activeCard.id)
        ? prev.filter((id) => id !== activeCard.id)
        : [...prev, activeCard.id]
    );
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    setDeck((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
    setCurrentIndex(0);
  };

  const handleResetProgress = () => {
    setMasteredIds([]);
    setFilterMode('all');
    setCategoryFilter('all');
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (event.code === 'Space' && tag !== 'BUTTON') {
        event.preventDefault();
        handleFlip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleFlip, handleNext, handlePrev]);

  const masteredCount = masteredIds.length;
  const progressPercent =
    filteredDeck.length > 0 ? ((safeIndex + 1) / filteredDeck.length) * 100 : 0;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Flashcards Thuật ngữ Chuyên Sinh
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {FLASHCARDS.length} thuật ngữ trọng tâm. Nhấn vào thẻ hoặc phím{' '}
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">
            Space
          </kbd>{' '}
          để lật thẻ, ← / → để chuyển.
        </p>
      </div>

      {/* Category & Status Filters */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Lọc theo trạng thái thuộc"
            className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800"
          >
            {(
              [
                { id: 'all', label: `Tất cả (${deck.length})` },
                { id: 'learning', label: `Chưa thuộc (${deck.length - masteredCount})` },
                { id: 'mastered', label: `Đã thuộc (${masteredCount})` },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFilterMode(item.id);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                  filterMode === item.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Lọc theo chuyên đề"
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? 'Tất cả chuyên đề' : cat}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Trộn</span>
            </button>
            {masteredCount > 0 && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Progress */}
      {filteredDeck.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              Thẻ {safeIndex + 1} / {filteredDeck.length}
            </span>
            <span>
              Đã thuộc: {masteredCount} / {deck.length}
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-500 transition-transform duration-300 origin-left"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
            />
          </div>
        </div>
      )}

      {/* 3D Card Stage */}
      {activeCard ? (
        <div className="space-y-5">
          <div
            role="button"
            tabIndex={0}
            aria-label={`Thẻ thuật ngữ ${activeCard.term}. Nhấn để lật thẻ.`}
            onClick={handleFlip}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.code === 'Space') {
                e.preventDefault();
                handleFlip();
              }
            }}
            className="perspective-1000 h-72 sm:h-80 w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-3xl"
          >
            <div
              className={`preserve-3d relative w-full h-full ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="backface-hidden absolute inset-0 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{activeCard.category}</span>
                  <span>Thuật ngữ</span>
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                    {activeCard.term}
                  </h2>
                </div>
                <div className="text-center text-xs font-medium text-slate-400 dark:text-slate-500">
                  Bấm để xem định nghĩa chuyên sâu
                </div>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-3xl bg-emerald-700 dark:bg-emerald-800 border border-emerald-600 dark:border-emerald-700 text-white p-8 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs font-medium text-emerald-100">
                  <span>{activeCard.term}</span>
                  <span>Giải thích</span>
                </div>
                <div className="text-center space-y-3">
                  <p className="text-base sm:text-lg leading-relaxed font-medium text-white">
                    {activeCard.definition}
                  </p>
                  {activeCard.note && (
                    <p className="text-xs font-mono text-emerald-100 bg-emerald-800/50 dark:bg-emerald-900/50 rounded-lg px-3 py-1.5 inline-block">
                      {activeCard.note}
                    </p>
                  )}
                </div>
                <div className="text-center text-xs font-medium text-emerald-100/90">
                  Bấm để quay lại thuật ngữ
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Trước</span>
            </button>
            <button
              type="button"
              onClick={handleFlip}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span>Lật thẻ</span>
            </button>
            <button
              type="button"
              onClick={toggleMastered}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                isActiveMastered
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
              }`}
            >
              {isActiveMastered ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Circle className="w-4 h-4" />
              )}
              <span>{isActiveMastered ? 'Đã thuộc' : 'Đánh dấu thuộc'}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-sm font-semibold text-slate-800 dark:text-slate-200 transition-colors cursor-pointer"
            >
              <span>Sau</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center space-y-4">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Không có thẻ nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilterMode('all');
              setCategoryFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Xem toàn bộ {deck.length} thuật ngữ
          </button>
        </div>
      )}
    </div>
  );
}
