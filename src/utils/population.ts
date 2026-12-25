export interface HardyWeinbergResult {
  total: number;
  observed: { AA: number; Aa: number; aa: number };
  observedFreq: { AA: number; Aa: number; aa: number };
  p: number;
  q: number;
  expectedFreq: { AA: number; Aa: number; aa: number };
  expected: { AA: number; Aa: number; aa: number };
  chiSquare: number;
  df: number;
  criticalValue: number;
  isEquilibrium: boolean;
  fis: number; // Hệ số nội phối Wright F_IS = 1 - (H_obs / H_exp)
}

export function calculateHardyWeinberg(
  nAA: number,
  nAa: number,
  naa: number
): HardyWeinbergResult | null {
  const safeAA = Math.max(0, Math.floor(nAA));
  const safeAa = Math.max(0, Math.floor(nAa));
  const safeaa = Math.max(0, Math.floor(naa));
  const total = safeAA + safeAa + safeaa;
  if (total <= 0) return null;

  const p = (2 * safeAA + safeAa) / (2 * total);
  const q = 1 - p;

  const expectedFreq = {
    AA: p * p,
    Aa: 2 * p * q,
    aa: q * q,
  };

  const observedFreq = {
    AA: safeAA / total,
    Aa: safeAa / total,
    aa: safeaa / total,
  };

  const expected = {
    AA: total * expectedFreq.AA,
    Aa: total * expectedFreq.Aa,
    aa: total * expectedFreq.aa,
  };

  const chiComponent = (obs: number, exp: number) =>
    exp > 0 ? Math.pow(obs - exp, 2) / exp : 0;

  const chiSquare =
    chiComponent(safeAA, expected.AA) +
    chiComponent(safeAa, expected.Aa) +
    chiComponent(safeaa, expected.aa);

  const df = 1;
  const criticalValue = 3.841; // α = 0.05, df = 1
  const isEquilibrium = chiSquare < criticalValue;
  const fis =
    expectedFreq.Aa > 0 ? 1 - observedFreq.Aa / expectedFreq.Aa : 0;

  return {
    total,
    observed: { AA: safeAA, Aa: safeAa, aa: safeaa },
    observedFreq,
    p,
    q,
    expectedFreq,
    expected,
    chiSquare,
    df,
    criticalValue,
    isEquilibrium,
    fis,
  };
}

export type CrossMode =
  | 'mendel'
  | 'incomplete'
  | 'complementary-9-7'
  | 'epistasis-12-3-1';

export interface PunnettCell {
  rowGamete: string;
  colGamete: string;
  genotype: string;
  phenotype: string;
}

export interface CrossResult {
  parent1Gametes: string[];
  parent2Gametes: string[];
  grid: PunnettCell[][];
  genotypeRatios: { label: string; count: number; percent: number }[];
  phenotypeRatios: { label: string; count: number; percent: number }[];
  totalCombinations: number;
}

function sortAllelePair(a: string, b: string): string {
  // Uppercase dominant letter first
  if (a === a.toUpperCase() && b === b.toLowerCase()) return a + b;
  if (a === a.toLowerCase() && b === b.toUpperCase()) return b + a;
  return a + b;
}

export function getGametes(genotype: string): string[] {
  if (genotype.length === 2) {
    return [genotype[0], genotype[1]];
  }
  const g1 = [genotype[0], genotype[1]];
  const g2 = [genotype[2], genotype[3]];
  const list: string[] = [];
  for (const a of g1) {
    for (const b of g2) {
      list.push(a + b);
    }
  }
  return list;
}

function classifyPhenotype(genotype: string, mode: CrossMode): string {
  if (genotype.length === 2) {
    const hasA = genotype.includes('A');
    const isHet = genotype === 'Aa';
    if (mode === 'incomplete') {
      if (genotype === 'AA') return 'Đỏ (AA)';
      if (isHet) return 'Hồng (Aa)';
      return 'Trắng (aa)';
    }
    return hasA ? 'Trội (A_)' : 'Lặn (aa)';
  }

  const hasA = genotype.includes('A');
  const hasB = genotype.includes('B');

  if (mode === 'complementary-9-7') {
    return hasA && hasB ? 'Hoa đỏ (A_B_)' : 'Hoa trắng (A_bb / aaB_ / aabb)';
  }
  if (mode === 'epistasis-12-3-1') {
    if (hasA) return 'Trắng (A___)';
    if (hasB) return 'Vàng (aaB_)';
    return 'Xanh (aabb)';
  }
  // Mendel phân li độc lập
  const traitA = hasA ? 'A_' : 'aa';
  const traitB = hasB ? 'B_' : 'bb';
  return `${traitA} ${traitB}`;
}

export function calculateCross(
  parent1: string,
  parent2: string,
  mode: CrossMode
): CrossResult {
  const p1g = getGametes(parent1);
  const p2g = getGametes(parent2);
  const isDihybrid = parent1.length === 4;

  const genoCounts: Record<string, number> = {};
  const phenoCounts: Record<string, number> = {};

  const grid: PunnettCell[][] = p1g.map((g1) =>
    p2g.map((g2) => {
      const genotype = isDihybrid
        ? sortAllelePair(g1[0], g2[0]) + sortAllelePair(g1[1], g2[1])
        : sortAllelePair(g1[0], g2[0]);
      const phenotype = classifyPhenotype(genotype, mode);

      genoCounts[genotype] = (genoCounts[genotype] || 0) + 1;
      phenoCounts[phenotype] = (phenoCounts[phenotype] || 0) + 1;

      return { rowGamete: g1, colGamete: g2, genotype, phenotype };
    })
  );

  const total = p1g.length * p2g.length;
  const genotypeRatios = Object.entries(genoCounts)
    .map(([label, count]) => ({
      label,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);

  const phenotypeRatios = Object.entries(phenoCounts)
    .map(([label, count]) => ({
      label,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);

  return {
    parent1Gametes: p1g,
    parent2Gametes: p2g,
    grid,
    genotypeRatios,
    phenotypeRatios,
    totalCombinations: total,
  };
}
