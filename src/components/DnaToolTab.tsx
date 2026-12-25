import { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  GitCompare,
  RotateCcw,
} from 'lucide-react';
import {
  AMINO_PROPERTY_LABELS,
  CODON_REFERENCE_GROUPS,
  DNA_SAMPLES,
} from '../data/biologyData';
import { AminoAcidProperty } from '../types/biology';
import {
  analyzeDnaSequence,
  simulatePointMutation,
  validateDnaSequence,
} from '../utils/genetics';

type PropertyFilter = 'all' | AminoAcidProperty;

export function DnaToolTab() {
  const [input, setInput] = useState<string>(DNA_SAMPLES[0].sequence);
  const [inputMode, setInputMode] = useState<'template' | 'coding'>('template');
  const [frame, setFrame] = useState<0 | 1 | 2>(0);
  const [hoveredCodon, setHoveredCodon] = useState<number | null>(null);
  const [copiedField, setCopiedField] = useState<
    'coding' | 'revcomp' | 'mrna' | 'protein' | null
  >(null);
  const [showCodonTable, setShowCodonTable] = useState(false);
  const [propertyFilter, setPropertyFilter] = useState<PropertyFilter>('all');

  // Mutation simulator state
  const [showMutation, setShowMutation] = useState(true);
  const [mutType, setMutType] = useState<'substitution' | 'deletion' | 'insertion'>(
    'substitution'
  );
  const [mutPos, setMutPos] = useState<number>(6);
  const [mutBase, setMutBase] = useState<'A' | 'T' | 'G' | 'C'>('G');

  const error = useMemo(() => validateDnaSequence(input), [input]);
  const analysis = useMemo(
    () => analyzeDnaSequence(input, inputMode, frame),
    [input, inputMode, frame]
  );

  const safeMutPos = analysis ? Math.min(Math.max(1, mutPos), analysis.length) : 1;
  const mutation = useMemo(() => {
    if (!analysis) return null;
    return simulatePointMutation(input, inputMode, frame, mutType, safeMutPos, mutBase);
  }, [analysis, input, inputMode, frame, mutType, safeMutPos, mutBase]);

  const handleCopy = async (
    field: 'coding' | 'revcomp' | 'mrna' | 'protein',
    value: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1600);
    } catch {
      // Clipboard may be restricted in preview iframe
    }
  };

  const proteinSummary = useMemo(() => {
    if (!analysis) return '';
    return analysis.triplets
      .filter((t) => !t.isIncomplete && t.codon)
      .map((t) => t.codon!.code)
      .join(' - ');
  }, [analysis]);

  const filteredCodonGroups = useMemo(() => {
    if (propertyFilter === 'all') return CODON_REFERENCE_GROUPS;
    return CODON_REFERENCE_GROUPS.filter((g) => g.property === propertyFilter);
  }, [propertyFilter]);

  return (
    <div className="space-y-8">
      <div className="max-w-3xl space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          Phòng thí nghiệm ADN & Đột biến điểm
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Phân tích toàn diện trình tự gen (mạch khuôn/mã hóa, đảo ngược bổ sung, 3 khung đọc, tARN anticodon, các thông số phân tử N, L, C, M, H, T<sub>m</sub>) và mô phỏng trực tiếp đột biến điểm.
        </p>
      </div>

      {/* Main 2-Zone Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Input + Config + Molecular Formulas */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5">
          {/* Strand polarity selector */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Loại mạch nhập vào
            </span>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setInputMode('template')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  inputMode === 'template'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Mạch khuôn (3&apos;→5&apos;)
              </button>
              <button
                type="button"
                onClick={() => setInputMode('coding')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  inputMode === 'coding'
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                Mạch mã hóa (5&apos;→3&apos;)
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="dna-input"
                className="text-sm font-semibold text-slate-900 dark:text-slate-100"
              >
                Trình tự nuclêôtit ({inputMode === 'template' ? "3' → 5'" : "5' → 3'"})
              </label>
              <div className="flex items-center gap-1 text-xs">
                <span className="text-slate-500 dark:text-slate-400 mr-1">Khung:</span>
                {([0, 1, 2] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFrame(f)}
                    className={`w-7 h-7 rounded-md font-mono font-semibold text-xs transition-colors cursor-pointer ${
                      frame === f
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                    title={`Khung đọc +${f + 1}`}
                  >
                    +{f + 1}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              id="dna-input"
              rows={3}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder="Ví dụ: TACGCATTGGCATAAATT"
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-sm tracking-wider uppercase text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {DNA_SAMPLES.map((sample) => {
              const isActive =
                input.toUpperCase().replace(/\s+/g, '') === sample.sequence;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setInput(sample.sequence);
                    setInputMode('template');
                    setFrame(0);
                    setMutPos(6);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                  }`}
                >
                  {sample.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setInput('')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Xóa</span>
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-sm"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Chuyên Sinh Molecular Parameters */}
          {analysis && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <h2 className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Thông số phân tử (ADN mạch kép tương ứng)
              </h2>

              <div className="grid grid-cols-2 gap-2.5 tabular-nums text-sm">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tổng số nu (N = 2×mạch)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.totalNu} nu
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Chiều dài gen (L)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.geneLengthAngstrom.toFixed(1)} Å
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Chu kì xoắn (C = N/20)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.helicalTurns.toFixed(2)} vòng
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Khối lượng (M = 300N)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.molecularWeight.toLocaleString('vi-VN')} đvC
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Liên kết hiđrô (H)
                  </p>
                  <p className="font-mono font-bold text-sky-700 dark:text-sky-400">
                    {analysis.hydrogenBonds} LK
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Hàm lượng G + C
                  </p>
                  <p className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {analysis.gcPercent.toFixed(1)}%
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    LK photphodieste (N−2)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.phosphodiesterBondsBetween} LK
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    T<sub>m</sub> (Wallace / Marmur)
                  </p>
                  <p className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {analysis.tmWallace}°C / {analysis.tmMarmur.toFixed(1)}°C
                  </p>
                </div>
              </div>

              {/* Chargaff base composition */}
              <div className="text-xs font-mono tabular-nums space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-sans font-medium">Mạch khuôn:</span>
                  <span>
                    A={analysis.counts.A} · T={analysis.counts.T} · G={analysis.counts.G} · C={analysis.counts.C}
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="font-sans font-medium">Cả gen (Chargaff):</span>
                  <span>
                    A=T={analysis.doubleCounts.A} ({((analysis.doubleCounts.A / analysis.totalNu) * 100).toFixed(1)}%) · G=C={analysis.doubleCounts.G} ({((analysis.doubleCounts.G / analysis.totalNu) * 100).toFixed(1)}%)
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Aligned Strands & Codon-Anticodon Cards */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-6">
          {!analysis ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Nhập một trình tự ADN hợp lệ ở khung bên trái để xem kết quả phiên mã và dịch mã.
            </div>
          ) : (
            <>
              {/* Strand rows */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Mạch mã hóa / bổ sung ADN (5&apos; → 3&apos;)
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleCopy('coding', analysis.codingStrand)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer"
                    >
                      {copiedField === 'coding' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-sm tracking-wider text-sky-700 dark:text-sky-400 font-semibold flex flex-wrap gap-x-2 gap-y-1">
                    {analysis.triplets.map((t) => (
                      <span
                        key={`coding-${t.index}`}
                        onMouseEnter={() => setHoveredCodon(t.index)}
                        onMouseLeave={() => setHoveredCodon(null)}
                        className={`px-1 rounded transition-colors ${
                          hoveredCodon === t.index
                            ? 'bg-sky-100 dark:bg-sky-900/60 text-sky-950 dark:text-sky-100'
                            : ''
                        }`}
                      >
                        {t.complementary}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Phân tử mARN (5&apos; → 3&apos;) · Khung đọc +{frame + 1}
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleCopy('mrna', analysis.mrna)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer"
                    >
                      {copiedField === 'mrna' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-sm tracking-wider text-emerald-700 dark:text-emerald-400 font-semibold flex flex-wrap gap-x-2 gap-y-1">
                    {analysis.triplets.map((t) => (
                      <span
                        key={`mrna-${t.index}`}
                        onMouseEnter={() => setHoveredCodon(t.index)}
                        onMouseLeave={() => setHoveredCodon(null)}
                        className={`px-1 rounded transition-colors ${
                          hoveredCodon === t.index
                            ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-950 dark:text-emerald-100'
                            : ''
                        }`}
                      >
                        {t.mrna}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Mạch đảo ngược bổ sung (Reverse Complement 5&apos; → 3&apos;)
                    </h2>
                    <button
                      type="button"
                      onClick={() => handleCopy('revcomp', analysis.reverseComplement)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer"
                    >
                      {copiedField === 'revcomp' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-2.5 px-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs tracking-wider text-slate-600 dark:text-slate-300 break-all">
                    {analysis.reverseComplement}
                  </div>
                </div>
              </div>

              {/* Codon + tRNA Anticodon Translation Grid */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      Chuỗi Codon · Anticodon (tARN) · Axit amin
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Di chuột lên từng bộ ba để đối chiếu vị trí trên mạch ADN và mARN.
                    </p>
                  </div>
                  {proteinSummary && (
                    <button
                      type="button"
                      onClick={() => handleCopy('protein', proteinSummary)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 cursor-pointer shrink-0"
                    >
                      {copiedField === 'protein' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600 dark:text-emerald-400">Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {analysis.triplets.map((t) => {
                    const isHovered = hoveredCodon === t.index;
                    const type = t.codon?.type;

                    let cardStyle =
                      'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200';
                    let roleLabel = '';

                    if (t.isIncomplete) {
                      cardStyle =
                        'bg-slate-50 dark:bg-slate-950 border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400';
                      roleLabel = 'Lẻ nu';
                    } else if (type === 'start') {
                      cardStyle =
                        'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200';
                      roleLabel = 'Mở đầu';
                    } else if (type === 'stop') {
                      cardStyle =
                        'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800 text-red-800 dark:text-red-300';
                      roleLabel = 'STOP';
                    }

                    return (
                      <div
                        key={`triplet-${t.index}`}
                        onMouseEnter={() => setHoveredCodon(t.index)}
                        onMouseLeave={() => setHoveredCodon(null)}
                        className={`p-3 rounded-xl border transition-colors ${cardStyle} ${
                          isHovered ? 'ring-2 ring-emerald-500/60' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono tabular-nums opacity-75 mb-1">
                          <span>#{t.index}</span>
                          {roleLabel && (
                            <span className="font-sans font-semibold">{roleLabel}</span>
                          )}
                        </div>
                        <div className="font-mono text-sm font-bold">{t.mrna}</div>
                        <div className="font-mono text-[11px] opacity-70 mt-0.5">
                          tARN: {t.isIncomplete ? '—' : t.anticodon}
                        </div>
                        <div className="text-xs font-semibold mt-1 truncate">
                          {t.isIncomplete
                            ? 'Thiếu bộ ba'
                            : t.codon
                            ? `${t.codon.code} · ${t.codon.fullName.split(' (')[0]}`
                            : '?'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Interactive Point Mutation Simulator */}
      {analysis && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMutation((p) => !p)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <GitCompare className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Mô phỏng Đột biến điểm (Thay thế / Mất / Thêm 1 nu)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Bấm trực tiếp vào một nuclêôtit trên mạch khuôn để quan sát phân loại đột biến (đồng nghĩa, sai nghĩa, vô nghĩa, dịch khung) và biến thiên ΔH.
                </p>
              </div>
            </div>
            {showMutation ? (
              <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
            )}
          </button>

          {showMutation && (
            <div className="border-t border-slate-200 dark:border-slate-800 p-6 space-y-5">
              {/* Clickable template base strip */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Chọn vị trí đột biến trên mạch khuôn (3&apos;→5&apos;): đang chọn vị trí{' '}
                  <strong className="font-mono text-emerald-700 dark:text-emerald-400">
                    #{safeMutPos} ({analysis.templateStrand[safeMutPos - 1]})
                  </strong>
                </p>
                <div className="flex flex-wrap gap-1">
                  {analysis.templateStrand.split('').map((base, i) => {
                    const pos = i + 1;
                    const selected = pos === safeMutPos;
                    return (
                      <button
                        key={`pos-${pos}`}
                        type="button"
                        onClick={() => setMutPos(pos)}
                        className={`w-8 h-10 rounded-lg border font-mono text-xs flex flex-col items-center justify-center transition-colors cursor-pointer ${
                          selected
                            ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                            : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                        }`}
                      >
                        <span className="text-[9px] opacity-75 leading-none">{pos}</span>
                        <span className="leading-tight font-semibold">{base}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mutation Controls */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                  {(
                    [
                      { id: 'substitution', label: 'Thay thế' },
                      { id: 'deletion', label: 'Mất 1 nu' },
                      { id: 'insertion', label: 'Thêm 1 nu' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMutType(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        mutType === item.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {mutType !== 'deletion' && (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-600 dark:text-slate-400 font-medium">
                      {mutType === 'substitution' ? 'Đổi thành:' : 'Chèn nu:'}
                    </span>
                    {(['A', 'T', 'G', 'C'] as const).map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setMutBase(b)}
                        className={`w-8 h-8 rounded-lg border font-mono text-xs font-bold transition-colors cursor-pointer ${
                          mutBase === b
                            ? 'bg-slate-900 dark:bg-emerald-600 text-white border-slate-900 dark:border-emerald-600'
                            : 'bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Comparison Result */}
              {mutation && (
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div
                    className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      mutation.severity === 'severe'
                        ? 'bg-red-50 dark:bg-red-950/35 border-red-200 dark:border-red-900 text-red-900 dark:text-red-200'
                        : mutation.severity === 'moderate'
                        ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                        : 'bg-emerald-50 dark:bg-emerald-950/35 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {mutation.severity === 'severe' ? (
                        <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                      ) : mutation.severity === 'moderate' ? (
                        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                      )}
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold">{mutation.classification}</p>
                        <p className="text-xs opacity-90 leading-relaxed">{mutation.summary}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-mono tabular-nums shrink-0 font-semibold">
                      <span>
                        ΔH: {mutation.deltaH > 0 ? `+${mutation.deltaH}` : mutation.deltaH}
                      </span>
                      <span>
                        ΔL: {mutation.deltaLengthNu > 0 ? `+${mutation.deltaLengthNu}` : mutation.deltaLengthNu} nu
                      </span>
                    </div>
                  </div>

                  {/* Protein diff */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <p className="font-semibold text-slate-600 dark:text-slate-400">
                        Chuỗi gốc (mARN → Axit amin)
                      </p>
                      <div className="flex flex-wrap gap-1.5 font-mono">
                        {mutation.originalResult.triplets
                          .filter((t) => !t.isIncomplete && t.codon)
                          .map((t) => (
                            <span
                              key={`orig-${t.index}`}
                              className={`px-2 py-1 rounded border ${
                                mutation.changedTripletIndices.includes(t.index)
                                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {t.codon!.code}
                            </span>
                          ))}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <p className="font-semibold text-slate-600 dark:text-slate-400">
                        Sau đột biến (mARN → Axit amin)
                      </p>
                      <div className="flex flex-wrap gap-1.5 font-mono">
                        {mutation.mutatedResult.triplets
                          .filter((t) => !t.isIncomplete && t.codon)
                          .map((t) => (
                            <span
                              key={`mut-${t.index}`}
                              className={`px-2 py-1 rounded border ${
                                mutation.changedTripletIndices.includes(t.index)
                                  ? 'border-red-400 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200 font-bold'
                                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {t.codon!.code}
                            </span>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Collapsible & Filterable 64-Codon Reference Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowCodonTable((prev) => !prev)}
          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
        >
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Bảng tra cứu mã di truyền (64 bộ ba mARN) theo tính chất hóa học
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Lọc theo nhóm axit amin không phân cực, phân cực, axit (-) hoặc bazơ (+).
            </p>
          </div>
          {showCodonTable ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {showCodonTable && (
          <div className="border-t border-slate-200 dark:border-slate-800">
            <div className="px-6 py-3 flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60">
              {(
                [
                  { id: 'all', label: 'Tất cả (21 nhóm)' },
                  { id: 'nonpolar', label: 'Không phân cực' },
                  { id: 'polar', label: 'Phân cực' },
                  { id: 'acidic', label: 'Axit (-)' },
                  { id: 'basic', label: 'Bazơ (+)' },
                  { id: 'start', label: 'Mở đầu' },
                  { id: 'stop', label: 'Kết thúc' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPropertyFilter(f.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    propertyFilter === f.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-600 dark:text-slate-400">
                    <th className="py-2.5 px-6 whitespace-nowrap">Axit amin / Tín hiệu</th>
                    <th className="py-2.5 px-6 whitespace-nowrap">Tính chất</th>
                    <th className="py-2.5 px-6">Các bộ ba mã hóa (mARN 5&apos; → 3&apos;)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredCodonGroups.map((group) => (
                    <tr key={group.aminoAcid}>
                      <td
                        className={`py-2.5 px-6 font-semibold whitespace-nowrap ${
                          group.type === 'start'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : group.type === 'stop'
                            ? 'text-red-700 dark:text-red-400'
                            : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {group.aminoAcid}
                      </td>
                      <td className="py-2.5 px-6 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                        {AMINO_PROPERTY_LABELS[group.property]}
                      </td>
                      <td className="py-2.5 px-6 font-mono text-xs text-slate-600 dark:text-slate-300 tracking-wide">
                        {group.codons.join('  ·  ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
