export type TabId = 'overview' | 'dna' | 'genetics' | 'flashcards' | 'quiz';

export interface TopicSectionItem {
  heading: string;
  text: string;
  formula?: string;
}

export interface TopicSection {
  id: string;
  title: string;
  items: TopicSectionItem[];
}

export interface ComparisonTableData {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BiologyTopic {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  keyFormula: string;
  sections: TopicSection[];
  comparisonTable: ComparisonTableData;
  olympiadTips: string[];
}

export interface FlashcardItem {
  id: string;
  term: string;
  definition: string;
  category: string;
  note?: string;
}

export type QuizDifficulty = 'Cơ bản' | 'Nâng cao' | 'Chuyên sâu';

export interface QuizQuestion {
  id: string;
  category: string;
  difficulty: QuizDifficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type AminoAcidProperty =
  | 'nonpolar'
  | 'polar'
  | 'acidic'
  | 'basic'
  | 'start'
  | 'stop';

export interface CodonMeta {
  code: string;
  fullName: string;
  type: 'start' | 'stop' | 'standard';
  property: AminoAcidProperty;
}

export interface AnalyzedTriplet {
  index: number;
  startPos: number; // 1-based nucleotide position
  template: string;
  complementary: string;
  mrna: string;
  anticodon: string; // tRNA 3' -> 5'
  codon: CodonMeta | null;
  isIncomplete: boolean;
}

export interface DnaAnalysisResult {
  cleaned: string;
  templateStrand: string; // 3' -> 5'
  codingStrand: string; // 5' -> 3'
  reverseComplement: string; // 5' -> 3' reversed
  mrna: string; // 5' -> 3'
  length: number; // single strand length
  totalNu: number; // double strand N = 2L_nu
  geneLengthAngstrom: number; // L = (N/2) * 3.4
  helicalTurns: number; // C = N / 20
  molecularWeight: number; // M = N * 300 Da
  phosphodiesterBondsBetween: number; // N - 2
  phosphodiesterBondsTotal: number; // 2N - 2
  tmWallace: number;
  tmMarmur: number;
  frame: 0 | 1 | 2;
  triplets: AnalyzedTriplet[];
  counts: {
    A: number;
    T: number;
    G: number;
    C: number;
  };
  doubleCounts: {
    A: number;
    T: number;
    G: number;
    C: number;
  };
  gcPercent: number;
  hydrogenBonds: number;
  completeCodonCount: number;
  hasRemainder: boolean;
  hasStartCodon: boolean;
  hasStopCodon: boolean;
  firstStartIndex: number; // -1 if not found
}

export interface MutationComparison {
  mutatedTemplate: string;
  mutationType: 'substitution' | 'deletion' | 'insertion';
  position: number; // 1-based
  newBase?: string;
  classification:
    | 'Đồng nghĩa (Câm)'
    | 'Sai nghĩa'
    | 'Vô nghĩa (STOP sớm)'
    | 'Mất bộ ba mở đầu'
    | 'Mất bộ ba kết thúc'
    | 'Dịch khung (Frameshift)'
    | 'Không thay đổi';
  severity: 'neutral' | 'moderate' | 'severe';
  summary: string;
  deltaH: number;
  deltaLengthNu: number;
  originalResult: DnaAnalysisResult;
  mutatedResult: DnaAnalysisResult;
  changedTripletIndices: number[];
}

export interface DnaSample {
  id: string;
  label: string;
  sequence: string;
  note: string;
}
