import { CODON_TABLE } from '../data/biologyData';
import {
  AnalyzedTriplet,
  DnaAnalysisResult,
  MutationComparison,
} from '../types/biology';

const COMPLEMENTARY_MAP: Record<string, string> = {
  A: 'T',
  T: 'A',
  G: 'C',
  C: 'G',
};

const MRNA_MAP: Record<string, string> = {
  A: 'U',
  T: 'A',
  G: 'C',
  C: 'G',
};

const ANTICODON_MAP: Record<string, string> = {
  A: 'U',
  U: 'A',
  G: 'C',
  C: 'G',
};

export function sanitizeDnaInput(raw: string): string {
  return raw.toUpperCase().replace(/\s+/g, '');
}

export function validateDnaSequence(raw: string): string | null {
  const cleaned = sanitizeDnaInput(raw);
  if (!cleaned) {
    return 'Vui lòng nhập trình tự mạch ADN (chỉ gồm các nuclêôtit A, T, G, C).';
  }
  const invalidChars = Array.from(new Set(cleaned.match(/[^ATGC]/g) || []));
  if (invalidChars.length > 0) {
    return `Phát hiện ký tự không hợp lệ (${invalidChars.join(', ')}). Vui lòng chỉ sử dụng A, T, G, C.`;
  }
  return null;
}

export function complementDna(strand: string): string {
  return strand
    .split('')
    .map((n) => COMPLEMENTARY_MAP[n] || n)
    .join('');
}

export function reverseString(str: string): string {
  return str.split('').reverse().join('');
}

export function analyzeDnaSequence(
  raw: string,
  inputMode: 'template' | 'coding' = 'template',
  frame: 0 | 1 | 2 = 0
): DnaAnalysisResult | null {
  const error = validateDnaSequence(raw);
  if (error) return null;

  const cleaned = sanitizeDnaInput(raw);
  const templateStrand =
    inputMode === 'template' ? cleaned : complementDna(cleaned);
  const codingStrand =
    inputMode === 'coding' ? cleaned : complementDna(cleaned);
  const reverseComplement = reverseString(complementDna(cleaned));

  const mrna = templateStrand
    .split('')
    .map((n) => MRNA_MAP[n])
    .join('');

  const counts = { A: 0, T: 0, G: 0, C: 0 };
  for (const ch of templateStrand) {
    if (ch === 'A' || ch === 'T' || ch === 'G' || ch === 'C') {
      counts[ch]++;
    }
  }

  // Theo nguyên tắc bổ sung trên cả gen mạch kép: A_gen = T_gen = A1 + T1
  const doubleCounts = {
    A: counts.A + counts.T,
    T: counts.A + counts.T,
    G: counts.G + counts.C,
    C: counts.G + counts.C,
  };

  const length = templateStrand.length;
  const totalNu = length * 2;
  const geneLengthAngstrom = length * 3.4;
  const helicalTurns = totalNu / 20;
  const molecularWeight = totalNu * 300;
  const phosphodiesterBondsBetween = Math.max(0, totalNu - 2);
  const phosphodiesterBondsTotal = Math.max(0, 2 * totalNu - 2);

  const gcCount = counts.G + counts.C;
  const atCount = counts.A + counts.T;
  const gcPercent = length > 0 ? (gcCount / length) * 100 : 0;
  const hydrogenBonds = atCount * 2 + gcCount * 3;

  const tmWallace = 2 * atCount + 4 * gcCount;
  const tmMarmur =
    length > 0 ? 64.9 + (41 * (gcCount - 16.4)) / length : 0;

  const triplets: AnalyzedTriplet[] = [];
  for (let i = frame; i < length; i += 3) {
    const template = templateStrand.slice(i, i + 3);
    const comp = codingStrand.slice(i, i + 3);
    const mrnaChunk = mrna.slice(i, i + 3);
    const anticodon = mrnaChunk
      .split('')
      .map((n) => ANTICODON_MAP[n] || n)
      .join('');
    const isIncomplete = mrnaChunk.length < 3;

    triplets.push({
      index: Math.floor((i - frame) / 3) + 1,
      startPos: i + 1,
      template,
      complementary: comp,
      mrna: mrnaChunk,
      anticodon,
      codon: isIncomplete ? null : CODON_TABLE[mrnaChunk] || null,
      isIncomplete,
    });
  }

  const completeTriplets = triplets.filter((t) => !t.isIncomplete);
  const firstStartIndex = completeTriplets.findIndex((t) => t.mrna === 'AUG');
  const hasStartCodon = firstStartIndex !== -1;
  const hasStopCodon = completeTriplets.some(
    (t) => t.mrna === 'UAA' || t.mrna === 'UAG' || t.mrna === 'UGA'
  );

  return {
    cleaned,
    templateStrand,
    codingStrand,
    reverseComplement,
    mrna,
    length,
    totalNu,
    geneLengthAngstrom,
    helicalTurns,
    molecularWeight,
    phosphodiesterBondsBetween,
    phosphodiesterBondsTotal,
    tmWallace,
    tmMarmur,
    frame,
    triplets,
    counts,
    doubleCounts,
    gcPercent,
    hydrogenBonds,
    completeCodonCount: completeTriplets.length,
    hasRemainder: (length - frame) % 3 !== 0,
    hasStartCodon,
    hasStopCodon,
    firstStartIndex,
  };
}

export function simulatePointMutation(
  raw: string,
  inputMode: 'template' | 'coding',
  frame: 0 | 1 | 2,
  mutationType: 'substitution' | 'deletion' | 'insertion',
  position: number, // 1-based on template strand
  newBase: 'A' | 'T' | 'G' | 'C'
): MutationComparison | null {
  const originalResult = analyzeDnaSequence(raw, inputMode, frame);
  if (!originalResult) return null;

  const tpl = originalResult.templateStrand;
  const idx = Math.max(0, Math.min(position - 1, tpl.length - 1));

  let mutatedTemplate = tpl;
  if (mutationType === 'substitution') {
    mutatedTemplate = tpl.slice(0, idx) + newBase + tpl.slice(idx + 1);
  } else if (mutationType === 'deletion') {
    if (tpl.length <= 3) return null;
    mutatedTemplate = tpl.slice(0, idx) + tpl.slice(idx + 1);
  } else if (mutationType === 'insertion') {
    mutatedTemplate = tpl.slice(0, idx) + newBase + tpl.slice(idx);
  }

  const mutatedResult = analyzeDnaSequence(mutatedTemplate, 'template', frame);
  if (!mutatedResult) return null;

  const deltaH = mutatedResult.hydrogenBonds - originalResult.hydrogenBonds;
  const deltaLengthNu = mutatedResult.length - originalResult.length;

  const origComplete = originalResult.triplets.filter((t) => !t.isIncomplete);
  const mutComplete = mutatedResult.triplets.filter((t) => !t.isIncomplete);

  const changedTripletIndices: number[] = [];
  const maxLen = Math.max(origComplete.length, mutComplete.length);
  for (let i = 0; i < maxLen; i++) {
    const o = origComplete[i];
    const m = mutComplete[i];
    if (!o || !m || o.mrna !== m.mrna) {
      changedTripletIndices.push(i + 1);
    }
  }

  let classification: MutationComparison['classification'] = 'Không thay đổi';
  let severity: MutationComparison['severity'] = 'neutral';
  let summary = 'Trình tự nuclêôtit không thay đổi so với mạch gốc.';

  if (mutationType === 'deletion' || mutationType === 'insertion') {
    classification = 'Dịch khung (Frameshift)';
    severity = 'severe';
    summary = `${
      mutationType === 'deletion' ? 'Mất' : 'Thêm'
    } 1 nuclêôtit tại vị trí ${idx + 1} làm dịch toàn bộ khung đọc từ vị trí này trở về sau (${
      changedTripletIndices.length
    } bộ ba bị biến đổi).`;
  } else if (mutatedTemplate === tpl) {
    classification = 'Không thay đổi';
    severity = 'neutral';
    summary = `Nuclêôtit tại vị trí ${idx + 1} vẫn là ${newBase}, không có đột biến xảy ra.`;
  } else {
    const targetTripletPos = Math.floor((idx - frame) / 3);
    const origT = origComplete[targetTripletPos];
    const mutT = mutComplete[targetTripletPos];

    if (!origT || !mutT || !origT.codon || !mutT.codon) {
      classification = 'Không thay đổi';
      severity = 'neutral';
      summary = 'Vị trí đột biến nằm ngoài khung đọc bộ ba hoàn chỉnh đang chọn.';
    } else if (origT.mrna === 'AUG' && mutT.mrna !== 'AUG') {
      classification = 'Mất bộ ba mở đầu';
      severity = 'severe';
      summary = `Bộ ba mở đầu AUG bị thay thành ${mutT.mrna} (${mutT.codon.code}), cản trở quá trình khởi đầu dịch mã.`;
    } else if (origT.codon.type === 'stop' && mutT.codon.type !== 'stop') {
      classification = 'Mất bộ ba kết thúc';
      severity = 'severe';
      summary = `Bộ ba kết thúc ${origT.mrna} bị thay thành ${mutT.mrna} (${mutT.codon.code}), khiến chuỗi polipeptit kéo dài bất thường.`;
    } else if (origT.codon.type !== 'stop' && mutT.codon.type === 'stop') {
      classification = 'Vô nghĩa (STOP sớm)';
      severity = 'severe';
      summary = `Bộ ba ${origT.mrna} (${origT.codon.code}) biến thành bộ ba kết thúc ${mutT.mrna}, cắt ngắn chuỗi polipeptit sớm tại vị trí codon #${origT.index}.`;
    } else if (origT.codon.code === mutT.codon.code) {
      classification = 'Đồng nghĩa (Câm)';
      severity = 'neutral';
      summary = `Do tính thoái hóa của mã di truyền, cả ${origT.mrna} và ${mutT.mrna} đều mã hóa cho axit amin ${origT.codon.code} (${origT.codon.fullName}).`;
    } else {
      classification = 'Sai nghĩa';
      severity = 'moderate';
      summary = `Bộ ba ${origT.mrna} đổi thành ${mutT.mrna}, làm thay thế axit amin ${origT.codon.code} → ${mutT.codon.code} tại vị trí codon #${origT.index}.`;
    }
  }

  return {
    mutatedTemplate,
    mutationType,
    position: idx + 1,
    newBase,
    classification,
    severity,
    summary,
    deltaH,
    deltaLengthNu,
    originalResult,
    mutatedResult,
    changedTripletIndices,
  };
}
