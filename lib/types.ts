export type FlagItem = {
  label: string;
  explanation: string;
};

export type AnalysisResult = {
  redFlags: FlagItem[];
  greenFlags: FlagItem[];
  healthScore: number;
  summary: string;
};
