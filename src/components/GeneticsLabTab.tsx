import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import {
  CrossMode,
  calculateCross,
  calculateHardyWeinberg,
} from '../utils/population';

type SubTool = 'hw' | 'punnett' | 'gene-calc';

const MONO_GENOTYPES = ['AA', 'Aa', 'aa'];
const DIHYBRID_GENOTYPES = [
  'AABB',
  'AABb',
  'AaBB',
  'AaBb',
  'AAbb',
  'Aabb',
  'aaBB',
  'aaBb',
  'aabb',
];

const HW_PRESETS = [
  { label: 'Cân bằng lý tưởng', aa: 64, Aa: 32, a: 4 },
  { label: 'Nội phối (thiếu dị hợp)', aa: 45, Aa: 10, a: 45 },
  { label: 'Ưu thế dị hợp', aa: 20, Aa: 60, a: 20 },
  { label: 'Mẫu thực tế lớn', aa: 320, Aa: 480, a: 200 },
];

export function GeneticsLabTab() {
  const [subTool, setSubTool] = useState<SubTool>('hw');

  // Hardy-Weinberg state
  const [nAA, setNAA] = useState<number>(64);
  const [nAa, setNAa] = useState<number>(32);
  const [naa, setNaa] = useState<number>(4);

  // Punnett square state
  const [crossLoci, setCrossLoci] = useState<1 | 2>(2);
  const [crossMode, setCrossMode] = useState<CrossMode>('mendel');
  const [parent1, setParent1] = useState<string>('AaBb');
  const [parent2, setParent2] = useState<string>('AaBb');

  // Gene formula calculator state
  const [geneInputType, setGeneInputType] = useState<'length' | 'nu'>('length');
  const [geneValue, setGeneValue] = useState<number>(4080);
  const [baseType, setBaseType] = useState<'A' | 'G'>('A');
  const [basePercent, setBasePercent] = useState<number>(20);
  const [repCycles, setRepCycles] = useState<number>(3);
  // Cell division state
  const [ploidy2n, setPloidy2n] = useState<number>(8);
  const [initCells, setInitCells] = useState<number>(2);
  const [mitosisCycles, setMitosisCycles] = useState<number>(4);

  const hwResult = useMemo(
    () => calculateHardyWeinberg(nAA, nAa, naa),
    [nAA, nAa, naa]
  );

  const crossResult = useMemo(
    () => calculateCross(parent1, parent2, crossMode),
    [parent1, parent2, crossMode]
  );

  const geneMath = useMemo(() => {
    const rawN = geneInputType === 'length' ? (geneValue * 2) / 3.4 : geneValue;
    const N = Math.max(0, Math.round(rawN));
    const L = (N / 2) * 3.4;
    const C = N / 20;
    const M = N * 300;
    const pct = Math.min(50, Math.max(0, basePercent));
    const pA = baseType === 'A' ? pct : 50 - pct;
    const pG = 50 - pA;
    const A = Math.round((N * pA) / 100);
    const G = Math.round((N * pG) / 100);
    const H = 2 * A + 3 * G;
    const lkBetween = Math.max(0, N - 2);
    const lkTotal = Math.max(0, 2 * N - 2);
    const k = Math.max(0, Math.min(12, Math.floor(repCycles)));
    const dnaCreated = Math.pow(2, k);
    const nuEnv = N * (dnaCreated - 1);
    const hBroken = H * (dnaCreated - 1);
    return { N, L, C, M, A, G, pA, pG, H, lkBetween, lkTotal, k, dnaCreated, nuEnv, hBroken };
  }, [geneInputType, geneValue, baseType, basePercent, repCycles]);

  const divisionMath = useMemo(() => {
    const safe2n = Math.max(2, Math.floor(ploidy2n));
    const a = Math.max(1, Math.floor(initCells));
    const k = Math.max(0, Math.min(15, Math.floor(mitosisCycles)));
    const daughterCells = a * Math.pow(2, k);
    const chromEnv = safe2n * a * (Math.pow(2, k) - 1);
    const meiosisGametesMale = daughterCells * 4;
    const meiosisGametesFemale = daughterCells;
    return { safe2n, a, k, daughterCells, chromEnv, meiosisGametesMale, meiosisGametesFemale };
  }, [ploidy2n, initCells, mitosisCycles]);

  const handleSwitchLoci = (loci: 1 | 2) => {
    setCrossLoci(loci);
    if (loci === 1) {
      setParent1('Aa');
      setParent2('Aa');
      setCrossMode('mendel');
    } else {
      setParent1('AaBb');
      setParent2('AaBb');
      setCrossMode('mendel');
    }
  };

  const maxBar = hwResult
    ? Math.max(
        hwResult.observed.AA,
        hwResult.observed.Aa,
        hwResult.observed.aa,
        hwResult.expected.AA,
        hwResult.expected.Aa,
        hwResult.expected.aa,
        1
      )
    : 1;

  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Tính toán Di truyền & Quần thể
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Bộ công cụ giải nhanh bài tập chuyên Sinh: kiểm định cân bằng Hardy–Weinberg (χ²), bảng Punnett lai 1–2 tính / tương tác gen, công thức ADN nhân đôi và phân bào.
        </p>
      </div>

      {/* Sub-tool segmented selector */}
      <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 w-fit">
        {(
          [
            { id: 'hw', label: 'Hardy–Weinberg & χ²' },
            { id: 'punnett', label: 'Phép lai & Punnett' },
            { id: 'gene-calc', label: 'Công thức Gen & Phân bào' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSubTool(item.id)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              subTool === item.id
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* SUB-TOOL 1: HARDY-WEINBERG & CHI-SQUARE */}
      {subTool === 'hw' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Input panel */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Số lượng cá thể quan sát (O)
            </h2>

            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { label: 'AA', val: nAA, set: setNAA },
                  { label: 'Aa', val: nAa, set: setNAa },
                  { label: 'aa', val: naa, set: setNaa },
                ] as const
              ).map((field) => (
                <div key={field.label} className="space-y-1.5">
                  <label
                    htmlFor={`hw-${field.label}`}
                    className="block text-xs font-mono font-bold text-slate-700 dark:text-slate-300"
                  >
                    Kiểu gen {field.label}
                  </label>
                  <input
                    id={`hw-${field.label}`}
                    type="number"
                    min={0}
                    value={field.val}
                    onChange={(e) => field.set(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Mẫu bài tập nhanh:
              </p>
              <div className="flex flex-wrap gap-2">
                {HW_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setNAA(p.aa);
                      setNAa(p.Aa);
                      setNaa(p.a);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 hover:border-emerald-500 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {hwResult && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm tabular-nums">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tần số alen p(A)
                    </p>
                    <p className="font-mono text-lg font-bold text-emerald-700 dark:text-emerald-400">
                      {hwResult.p.toFixed(4)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Tần số alen q(a)
                    </p>
                    <p className="font-mono text-lg font-bold text-sky-700 dark:text-sky-400">
                      {hwResult.q.toFixed(4)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400">
                  <span>Tổng cá thể N = {hwResult.total}</span>
                  <span>
                    Hệ số nội phối F<sub>IS</sub> = {hwResult.fis.toFixed(3)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Results & SVG Comparison Chart */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
            {!hwResult ? (
              <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                Nhập ít nhất 1 cá thể để tính toán tần số alen và kiểm định χ².
              </div>
            ) : (
              <>
                {/* Equilibrium verdict */}
                <div
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    hwResult.isEquilibrium
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {hwResult.isEquilibrium ? (
                      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    )}
                    <div>
                      <p className="text-sm font-bold">
                        {hwResult.isEquilibrium
                          ? 'Quần thể đạt cân bằng Hardy–Weinberg (α = 0,05)'
                          : 'Quần thể KHÔNG đạt cân bằng Hardy–Weinberg (α = 0,05)'}
                      </p>
                      <p className="text-xs opacity-90 mt-0.5 tabular-nums">
                        χ² = {hwResult.chiSquare.toFixed(3)}{' '}
                        {hwResult.isEquilibrium ? '<' : '≥'} χ²₀,₀₅ = {hwResult.criticalValue} (df = {hwResult.df})
                      </p>
                    </div>
                  </div>
                </div>

                {/* Comparison Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left tabular-nums">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400">
                        <th className="py-2 pr-4">Kiểu gen</th>
                        <th className="py-2 px-3">Quan sát (O)</th>
                        <th className="py-2 px-3">Kì vọng H–W (E)</th>
                        <th className="py-2 pl-3 text-right">(O − E)² / E</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-xs">
                      {(['AA', 'Aa', 'aa'] as const).map((g) => {
                        const obs = hwResult.observed[g];
                        const exp = hwResult.expected[g];
                        const contrib = exp > 0 ? Math.pow(obs - exp, 2) / exp : 0;
                        return (
                          <tr key={g}>
                            <td className="py-2.5 pr-4 font-bold text-slate-900 dark:text-slate-100">
                              {g}
                            </td>
                            <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                              {obs} ({(hwResult.observedFreq[g] * 100).toFixed(1)}%)
                            </td>
                            <td className="py-2.5 px-3 text-slate-700 dark:text-slate-300">
                              {exp.toFixed(2)} ({(hwResult.expectedFreq[g] * 100).toFixed(1)}%)
                            </td>
                            <td className="py-2.5 pl-3 text-right text-slate-900 dark:text-slate-100">
                              {contrib.toFixed(3)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* SVG Bar Chart: Observed vs Expected */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      So sánh số lượng Quan sát (O) và Kì vọng (E)
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 inline-block" />
                        <span>Quan sát</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-sm bg-sky-500 inline-block" />
                        <span>Kì vọng</span>
                      </span>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 420 175"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Biểu đồ so sánh tần số kiểu gen quan sát và kì vọng Hardy-Weinberg"
                  >
                    <line
                      x1="36"
                      y1="140"
                      x2="404"
                      y2="140"
                      className="stroke-slate-300 dark:stroke-slate-700"
                      strokeWidth="1"
                    />
                    {(['AA', 'Aa', 'aa'] as const).map((g, i) => {
                      const groupX = 76 + i * 116;
                      const obsH = (hwResult.observed[g] / maxBar) * 110;
                      const expH = (hwResult.expected[g] / maxBar) * 110;
                      return (
                        <g key={`bar-${g}`}>
                          <rect
                            x={groupX}
                            y={140 - obsH}
                            width="28"
                            height={obsH}
                            rx="4"
                            className="fill-emerald-600 dark:fill-emerald-500"
                          />
                          <text
                            x={groupX + 14}
                            y={135 - obsH}
                            textAnchor="middle"
                            className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono"
                          >
                            {hwResult.observed[g]}
                          </text>
                          <rect
                            x={groupX + 34}
                            y={140 - expH}
                            width="28"
                            height={expH}
                            rx="4"
                            className="fill-sky-500 dark:fill-sky-400"
                          />
                          <text
                            x={groupX + 48}
                            y={135 - expH}
                            textAnchor="middle"
                            className="fill-slate-700 dark:fill-slate-300 text-[10px] font-mono"
                          >
                            {hwResult.expected[g].toFixed(1)}
                          </text>
                          <text
                            x={groupX + 31}
                            y="160"
                            textAnchor="middle"
                            className="fill-slate-900 dark:fill-slate-100 text-xs font-mono font-bold"
                          >
                            {g}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* SUB-TOOL 2: PUNNETT SQUARE & CROSS SIMULATOR */}
      {subTool === 'punnett' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex flex-wrap items-end gap-5">
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Số cặp gen
              </span>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => handleSwitchLoci(1)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    crossLoci === 1
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Lai 1 tính (2×2)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchLoci(2)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    crossLoci === 2
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Lai 2 tính (4×4)
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="p1-select"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Bố mẹ P₁
              </label>
              <select
                id="p1-select"
                value={parent1}
                onChange={(e) => setParent1(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {(crossLoci === 1 ? MONO_GENOTYPES : DIHYBRID_GENOTYPES).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="p2-select"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Bố mẹ P₂
              </label>
              <select
                id="p2-select"
                value={parent2}
                onChange={(e) => setParent2(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {(crossLoci === 1 ? MONO_GENOTYPES : DIHYBRID_GENOTYPES).map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cross-mode"
                className="block text-xs font-semibold text-slate-600 dark:text-slate-400"
              >
                Quy luật di truyền
              </label>
              <select
                id="cross-mode"
                value={crossMode}
                onChange={(e) => setCrossMode(e.target.value as CrossMode)}
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-medium text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {crossLoci === 1 ? (
                  <>
                    <option value="mendel">Trội hoàn toàn (3:1)</option>
                    <option value="incomplete">Trội không hoàn toàn (1:2:1)</option>
                  </>
                ) : (
                  <>
                    <option value="mendel">Phân li độc lập Menđen (9:3:3:1)</option>
                    <option value="complementary-9-7">Tương tác bổ sung (9:7)</option>
                    <option value="epistasis-12-3-1">Tương tác át chế trội (12:3:1)</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Punnett Grid */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 overflow-x-auto">
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-4">
                Bảng Punnett: {parent1} × {parent2}
              </h2>
              <table className="w-full border-collapse text-center font-mono text-xs sm:text-sm">
                <thead>
                  <tr>
                    <th className="p-2 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      G_P₁ \ G_P₂
                    </th>
                    {crossResult.parent2Gametes.map((g, i) => (
                      <th
                        key={`c-${i}`}
                        className="p-2.5 border border-slate-200 dark:border-slate-700 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold"
                      >
                        {g}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {crossResult.grid.map((row, ri) => (
                    <tr key={`r-${ri}`}>
                      <th className="p-2.5 border border-slate-200 dark:border-slate-700 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 font-bold">
                        {crossResult.parent1Gametes[ri]}
                      </th>
                      {row.map((cell, ci) => (
                        <td
                          key={`cell-${ri}-${ci}`}
                          title={cell.phenotype}
                          className="p-2.5 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                        >
                          <div className="font-bold">{cell.genotype}</div>
                          <div className="font-sans text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-[110px] mx-auto">
                            {cell.phenotype}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Ratio Summary */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Tỉ lệ kiểu hình ({crossResult.phenotypeRatios.length} loại)
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs tabular-nums">
                  {crossResult.phenotypeRatios.map((r) => (
                    <div key={r.label} className="py-2 flex items-center justify-between gap-3">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {r.label}
                      </span>
                      <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        {r.count}/{crossResult.totalCombinations} ({r.percent.toFixed(1)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Tỉ lệ kiểu gen ({crossResult.genotypeRatios.length} loại)
                </h3>
                <div className="flex flex-wrap gap-2 text-xs font-mono tabular-nums">
                  {crossResult.genotypeRatios.map((r) => (
                    <span
                      key={r.label}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200"
                    >
                      <strong>{r.label}</strong>: {r.count}/{crossResult.totalCombinations}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TOOL 3: GENE & CELL DIVISION FORMULA CALCULATOR */}
      {subTool === 'gene-calc' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* DNA Gene Replication Calculator */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Bài toán Cấu trúc & Nhân đôi Gen
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Biết trước
                </label>
                <select
                  value={geneInputType}
                  onChange={(e) => {
                    const next = e.target.value as 'length' | 'nu';
                    setGeneInputType(next);
                    setGeneValue(next === 'length' ? 4080 : 2400);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="length">Chiều dài L (Å)</option>
                  <option value="nu">Tổng số nu (N)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Giá trị
                </label>
                <input
                  type="number"
                  min={10}
                  value={geneValue}
                  onChange={(e) => setGeneValue(Math.max(10, Number(e.target.value) || 0))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Tỉ lệ % loại nu
                </label>
                <div className="flex gap-1.5">
                  <select
                    value={baseType}
                    onChange={(e) => setBaseType(e.target.value as 'A' | 'G')}
                    className="px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-bold text-slate-900 dark:text-slate-100"
                  >
                    <option value="A">%A</option>
                    <option value="G">%G</option>
                  </select>
                  <input
                    type="number"
                    min={0}
                    max={50}
                    value={basePercent}
                    onChange={(e) =>
                      setBasePercent(Math.min(50, Math.max(0, Number(e.target.value) || 0)))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Số lần nhân đôi (k)
                </label>
                <input
                  type="number"
                  min={0}
                  max={12}
                  value={repCycles}
                  onChange={(e) =>
                    setRepCycles(Math.min(12, Math.max(0, Number(e.target.value) || 0)))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm tabular-nums pt-2">
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Tổng số nu (N) / Chiều dài (L)</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.N.toLocaleString('vi-VN')} nu · {geneMath.L.toLocaleString('vi-VN')} Å
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Chu kì xoắn (C) / Khối lượng (M)</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.C.toFixed(1)} · {geneMath.M.toLocaleString('vi-VN')} đvC
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Số lượng A = T / G = C</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.A} ({geneMath.pA}%) · {geneMath.G} ({geneMath.pG}%)
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Liên kết hiđrô (H = 2A + 3G)</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {geneMath.H.toLocaleString('vi-VN')} LK
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">LK photphodieste giữa các nu (N−2)</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.lkBetween.toLocaleString('vi-VN')} LK
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  ADN con tạo ra (2<sup>{geneMath.k}</sup>)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.dnaCreated} phân tử
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Nu môi trường cung cấp</span>
                <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                  {geneMath.nuEnv.toLocaleString('vi-VN')} nu
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">LK hiđrô bị phá vỡ</span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {geneMath.hBroken.toLocaleString('vi-VN')} LK
                </span>
              </div>
            </div>
          </div>

          {/* Cell Division Calculator */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Bài toán Nguyên phân & Giảm phân
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Bộ NST (2n)
                </label>
                <input
                  type="number"
                  min={2}
                  step={2}
                  value={ploidy2n}
                  onChange={(e) => setPloidy2n(Math.max(2, Number(e.target.value) || 2))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Số TB ban đầu (a)
                </label>
                <input
                  type="number"
                  min={1}
                  value={initCells}
                  onChange={(e) => setInitCells(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Số lần NP (k)
                </label>
                <input
                  type="number"
                  min={0}
                  max={15}
                  value={mitosisCycles}
                  onChange={(e) =>
                    setMitosisCycles(Math.min(15, Math.max(0, Number(e.target.value) || 0)))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100"
                />
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm tabular-nums pt-2">
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Số TB con tạo ra (a × 2<sup>k</sup>)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {divisionMath.daughterCells.toLocaleString('vi-VN')} tế bào
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  NST môi trường cung cấp (NP)
                </span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {divisionMath.chromEnv.toLocaleString('vi-VN')} NST đơn
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Số tinh trùng nếu giảm phân (×4)
                </span>
                <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
                  {divisionMath.meiosisGametesMale.toLocaleString('vi-VN')} giao tử
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Số trứng tạo ra nếu giảm phân (×1)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {divisionMath.meiosisGametesFemale.toLocaleString('vi-VN')} trứng
                </span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">
                  Cơ số kiểu giao tử tối đa (2<sup>n</sup>)
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                  {Math.pow(2, divisionMath.safe2n / 2).toLocaleString('vi-VN')} loại
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
              Giả sử các cặp NST tương đồng đều có cấu trúc khác nhau và không xảy ra trao đổi chéo hay đột biến.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
