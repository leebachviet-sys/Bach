import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/biologyData';
import { QuizDifficulty, QuizQuestion } from '../types/biology';

const BEST_SCORE_KEY = 'biolab_best_quiz_score_v2';

type DifficultyFilter = 'all' | QuizDifficulty;

function loadBestScore(): number {
  try {
    const val = window.localStorage.getItem(BEST_SCORE_KEY);
    const num = val ? Number(val) : 0;
    return Number.isFinite(num) ? num : 0;
  } catch {
    return 0;
  }
}

export function QuizTab() {
  const [questions, setQuestions] = useState<QuizQuestion[]>(QUIZ_QUESTIONS);
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [bestScore, setBestScore] = useState<number>(() => loadBestScore());

  const categories = useMemo(
    () => ['all', ...Array.from(new Set(QUIZ_QUESTIONS.map((q) => q.category)))],
    []
  );

  const visibleQuestions = useMemo(() => {
    return questions.filter((q) => {
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (categoryFilter !== 'all' && q.category !== categoryFilter) return false;
      return true;
    });
  }, [questions, difficultyFilter, categoryFilter]);

  const total = visibleQuestions.length;
  const answeredCount = visibleQuestions.filter((q) => answers[q.id] !== undefined).length;
  const score = visibleQuestions.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);
  const isComplete = answeredCount === total && total > 0;
  const isFullQuiz = difficultyFilter === 'all' && categoryFilter === 'all';

  useEffect(() => {
    if (isFullQuiz && isComplete && score > bestScore) {
      setBestScore(score);
      try {
        window.localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [bestScore, isComplete, isFullQuiz, score]);

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleRestart = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of visibleQuestions) {
        delete next[q.id];
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShuffleRestart = () => {
    const shuffled = [...QUIZ_QUESTIONS];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setQuestions(shuffled);
    setAnswers({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            Ngân hàng Trắc nghiệm Chuyên Sinh
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            16 câu hỏi lý thuyết và bài tập tính toán (Hardy–Weinberg, thế nước, Operon Lac, chất giải cặp) có lời giải từng bước.
          </p>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold tabular-nums shrink-0">
          <span className="text-slate-600 dark:text-slate-400">
            Điểm:{' '}
            <strong className="text-emerald-700 dark:text-emerald-400 font-mono">
              {score} / {total}
            </strong>
          </span>
          {bestScore > 0 && (
            <>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-600 dark:text-slate-400">
                Cao nhất:{' '}
                <strong className="text-slate-900 dark:text-slate-100 font-mono">
                  {bestScore} / {QUIZ_QUESTIONS.length}
                </strong>
              </span>
            </>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Lọc độ khó"
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800"
        >
          {(['all', 'Cơ bản', 'Nâng cao', 'Chuyên sâu'] as const).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              {diff === 'all' ? 'Mọi mức độ' : diff}
            </button>
          ))}
        </div>

        <select
          aria-label="Lọc chuyên đề"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'Tất cả chuyên đề' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
          <span>
            Đã trả lời: {answeredCount} / {total} câu
          </span>
          {isComplete && <span>Hoàn thành: {percentage}% chính xác</span>}
        </div>
        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 dark:bg-emerald-500 transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${total > 0 ? answeredCount / total : 0})` }}
          />
        </div>
      </div>

      {/* Completion Summary */}
      {isComplete && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 tabular-nums">
              Kết quả: {score} / {total} câu đúng ({percentage}%)
            </h2>
            <p className="text-sm text-emerald-800/90 dark:text-emerald-300/90">
              {percentage === 100
                ? 'Xuất sắc! Bạn đã giải đúng toàn bộ các câu hỏi trong bộ đề này.'
                : percentage >= 75
                ? 'Nền tảng rất vững! Hãy kiểm tra kỹ lời giải các câu còn sai để hoàn thiện.'
                : 'Hãy đọc lại phần lý thuyết chuyên sâu và luyện thêm với máy tính di truyền nhé.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleShuffleRestart}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            <Shuffle className="w-4 h-4" />
            <span>Trộn đề làm lại</span>
          </button>
        </div>
      )}

      {/* Question List */}
      {visibleQuestions.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center space-y-3">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Không có câu hỏi nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setDifficultyFilter('all');
              setCategoryFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
          >
            Hiện tất cả câu hỏi
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {visibleQuestions.map((item, qIndex) => {
            const selected = answers[item.id];
            const isAnswered = selected !== undefined;
            const isCorrectChoice = selected === item.correctIndex;

            return (
              <article
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="tabular-nums">
                      Câu {qIndex + 1} · {item.category} ·{' '}
                      <strong
                        className={
                          item.difficulty === 'Chuyên sâu'
                            ? 'text-red-700 dark:text-red-400'
                            : item.difficulty === 'Nâng cao'
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-emerald-700 dark:text-emerald-400'
                        }
                      >
                        {item.difficulty}
                      </strong>
                    </span>
                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          isCorrectChoice
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-red-700 dark:text-red-400'
                        }`}
                      >
                        {isCorrectChoice ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đúng</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Chưa đúng</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-snug">
                    {item.question}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.options.map((opt, oi) => {
                    const isSelected = selected === oi;
                    const isCorrect = item.correctIndex === oi;
                    const optionLetter = String.fromCharCode(65 + oi);

                    let btnClass =
                      'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 dark:hover:border-emerald-500 cursor-pointer';

                    if (isAnswered) {
                      if (isCorrect) {
                        btnClass =
                          'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold cursor-default';
                      } else if (isSelected && !isCorrect) {
                        btnClass =
                          'bg-red-50 dark:bg-red-950/40 border-red-400 dark:border-red-700 text-red-900 dark:text-red-200 cursor-default';
                      } else {
                        btnClass =
                          'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 cursor-default';
                      }
                    }

                    return (
                      <button
                        key={`${item.id}-${oi}`}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(item.id, oi)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${btnClass}`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span className="font-mono text-xs font-semibold opacity-70 shrink-0">
                            {optionLetter}.
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      Lời giải:
                    </strong>{' '}
                    {item.explanation}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Làm lại bài đang lọc</span>
        </button>
        <button
          type="button"
          onClick={handleShuffleRestart}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-emerald-500 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
        >
          <Shuffle className="w-4 h-4" />
          <span>Trộn toàn bộ câu hỏi</span>
        </button>
      </div>
    </div>
  );
}
