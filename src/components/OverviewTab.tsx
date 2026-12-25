import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Dna,
  FlaskConical,
  Leaf,
  Microscope,
  X,
} from 'lucide-react';
import { BIOLOGY_TOPICS } from '../data/biologyData';
import { BiologyTopic, TabId } from '../types/biology';

interface OverviewTabProps {
  onNavigate: (tab: TabId) => void;
}

const FALLBACK_ICONS = [Microscope, Dna, BookOpen, Leaf];

export function OverviewTab({ onNavigate }: OverviewTabProps) {
  const [selectedTopic, setSelectedTopic] = useState<BiologyTopic | null>(null);
  const [modalTab, setModalTab] = useState<'theory' | 'table' | 'tips'>('theory');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedTopic) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedTopic(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTopic]);

  const handleOpenTopic = (topic: BiologyTopic) => {
    setSelectedTopic(topic);
    setModalTab('theory');
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-10">
      {/* Hero section */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 dark:border-slate-800 pb-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            Nền tảng ôn luyện Chuyên Sinh & Học sinh giỏi
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] text-slate-900 dark:text-slate-50">
            Chuyên đề Sinh học Chuyên sâu
          </h1>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Hệ thống lý thuyết có chiều sâu kèm bảng so sánh, mẹo giải nhanh đề thi HSG, phòng thí nghiệm ADN mô phỏng đột biến điểm và máy tính Hardy–Weinberg, Punnett.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            <span>4 chuyên đề nâng cao</span>
            <span aria-hidden="true">·</span>
            <span>24 thuật ngữ chuyên sâu</span>
            <span aria-hidden="true">·</span>
            <span>16 câu hỏi phân loại</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('dna')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <FlaskConical className="w-4 h-4" />
            <span>Công cụ ADN</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('genetics')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <Calculator className="w-4 h-4" />
            <span>Tính toán Di truyền</span>
          </button>
        </div>
      </section>

      {/* 2x2 Topic Grid */}
      <section aria-label="Danh sách chuyên đề" className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {BIOLOGY_TOPICS.map((topic, index) => {
          const FallbackIcon = FALLBACK_ICONS[index] || BookOpen;
          const isImageBroken = failedImages[topic.id];

          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => handleOpenTopic(topic)}
              className="group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-2xl overflow-hidden transition-colors flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f8fafc] border-b border-slate-200 dark:border-slate-800">
                {!isImageBroken ? (
                  <img
                    src={topic.image}
                    alt={topic.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(topic.id)}
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] dark:brightness-[0.94] ${
                      topic.imageClassName || 'object-cover object-center'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 text-emerald-700 dark:text-emerald-400">
                    <FallbackIcon className="w-12 h-12" />
                    <span className="text-sm font-semibold">{topic.title}</span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                    {topic.number}.
                  </span>
                  <span>{topic.subtitle}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{topic.sections.length} mục lớn</span>
                </div>

                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {topic.title}
                </h2>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 flex-1">
                  {topic.summary}
                </p>

                <div className="pt-3 mt-1 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-slate-600 dark:text-slate-400 truncate">
                    {topic.keyFormula}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap shrink-0">
                    <span>Đọc chuyên đề</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Deep Topic Reader Modal */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedTopic(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-modal-title"
        >
          <div
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                  Chuyên đề {selectedTopic.number} · {selectedTopic.subtitle}
                </p>
                <h3
                  id="topic-modal-title"
                  className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100"
                >
                  {selectedTopic.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                aria-label="Đóng cửa sổ"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-tabs */}
            <div className="flex items-center gap-6 px-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-sm">
              {(
                [
                  { id: 'theory', label: 'Lý thuyết trọng tâm' },
                  { id: 'table', label: 'Bảng so sánh' },
                  { id: 'tips', label: 'Mẹo & Lưu ý thi HSG' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setModalTab(t.id)}
                  className={`py-3 border-b-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    modalTab === t.id
                      ? 'border-emerald-600 dark:border-emerald-400 text-emerald-700 dark:text-emerald-400'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {modalTab === 'theory' && (
                <>
                  <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                      Công thức cốt lõi
                    </p>
                    <p className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      {selectedTopic.keyFormula}
                    </p>
                  </div>

                  <div className="space-y-6">
                    {selectedTopic.sections.map((section, sIdx) => (
                      <section key={section.id} className="space-y-3">
                        <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-1.5">
                          <span className="font-mono text-emerald-700 dark:text-emerald-400 mr-2 tabular-nums">
                            {sIdx + 1}.
                          </span>
                          {section.title}
                        </h4>
                        <div className="space-y-3.5 pl-1">
                          {section.items.map((item) => (
                            <div key={item.heading} className="space-y-1">
                              <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                {item.heading}
                              </h5>
                              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                {item.text}
                              </p>
                              {item.formula && (
                                <p className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400 bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 px-3 py-1.5 rounded-lg inline-block mt-1">
                                  {item.formula}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </section>
                    ))}
                  </div>
                </>
              )}

              {modalTab === 'table' && (
                <div className="space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {selectedTopic.comparisonTable.caption}
                  </h4>
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                    <table className="w-full text-sm text-left">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
                          {selectedTopic.comparisonTable.headers.map((h) => (
                            <th
                              key={h}
                              className="py-2.5 px-4 text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                        {selectedTopic.comparisonTable.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`py-2.5 px-4 align-top ${
                                  ci === 0
                                    ? 'font-semibold text-slate-900 dark:text-slate-100'
                                    : 'text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {modalTab === 'tips' && (
                <div className="space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Những bẫy thường gặp và kinh nghiệm xử lý nhanh trong đề thi học sinh giỏi & chuyên Sinh:
                  </p>
                  <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                    {selectedTopic.olympiadTips.map((tip, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-slate-50/70 dark:bg-slate-950/60 flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                      >
                        <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const dest: TabId =
                    selectedTopic.id === 'molecular-genetics'
                      ? 'dna'
                      : selectedTopic.id === 'evolution'
                      ? 'genetics'
                      : 'flashcards';
                  setSelectedTopic(null);
                  onNavigate(dest);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>
                  {selectedTopic.id === 'molecular-genetics'
                    ? 'Thực hành ở Công cụ ADN'
                    : selectedTopic.id === 'evolution'
                    ? 'Mở máy tính Hardy–Weinberg'
                    : 'Ôn thuật ngữ bằng Flashcards'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSelectedTopic(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
