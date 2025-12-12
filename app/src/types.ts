export interface Kid {
  name: string;
  ageGroup: '4-6' | '7-9' | '10-12';
  personality: string;
}

export interface FamilyProfile {
  parent1: string;
  parent2: string;
  kidA: Kid;
  kidB: Kid;
}

export interface Message {
  speaker: 'KID_A' | 'KID_B' | 'PARENT_1' | 'PARENT_2' | 'NARRATOR';
  text: string;
  emotion: 'angry' | 'sad' | 'smug' | 'confused' | 'happy' | 'neutral';
}

export interface Choice {
  id: string;
  label: string;
  intent: 'validate' | 'mediate' | 'set_boundary' | 'ask_question' | 'compromise' | 'humor';
}

export interface EpisodeState {
  topic: string;
  conflictLevel: number;
  historySummary?: string;
}

export interface Score {
  empathy: number;
  fairness: number;
  consistency: number;
  teamwork: number;
  summary: string;
  funniestLines: string[];
}

export interface EpisodeResponse {
  episodeId: string;
  turn: number;
  title: string;
  messages: Message[];
  choices: Choice[];
  state: EpisodeState;
  end: boolean;
  score?: Score | null;
}
