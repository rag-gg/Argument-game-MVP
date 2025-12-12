import { z } from 'zod';

export const EpisodeStateSchema = z.object({
  topic: z.string(),
  conflictLevel: z.number(),
  historySummary: z.string().optional(),
});

export const ChoiceSchema = z.object({
  id: z.string(),
  label: z.string(),
  intent: z.enum(['validate', 'mediate', 'set_boundary', 'ask_question', 'compromise', 'humor']),
});

export const MessageSchema = z.object({
  speaker: z.enum(['KID_A', 'KID_B', 'PARENT_1', 'PARENT_2', 'NARRATOR']),
  text: z.string(),
  emotion: z.enum(['angry', 'sad', 'smug', 'confused', 'happy', 'neutral']),
});

export const ScoreSchema = z.object({
  empathy: z.number().min(0).max(100),
  fairness: z.number().min(0).max(100),
  consistency: z.number().min(0).max(100),
  teamwork: z.number().min(0).max(100),
  summary: z.string(),
  funniestLines: z.array(z.string()),
});

export const EpisodeResponseSchema = z.object({
  episodeId: z.string(),
  turn: z.number(),
  title: z.string(),
  messages: z.array(MessageSchema),
  choices: z.array(ChoiceSchema),
  state: EpisodeStateSchema,
  end: z.boolean(),
  score: ScoreSchema.nullable().optional(),
});

export const StartEpisodeRequestSchema = z.object({
  parent1: z.string(),
  parent2: z.string(),
  kidA: z.object({
    name: z.string(),
    ageGroup: z.enum(['4-6', '7-9', '10-12']),
    personality: z.string(),
  }),
  kidB: z.object({
    name: z.string(),
    ageGroup: z.enum(['4-6', '7-9', '10-12']),
    personality: z.string(),
  }),
});

export const ChooseOptionRequestSchema = z.object({
  episodeId: z.string(),
  choiceId: z.string(),
  currentTurn: z.number(),
  history: z.array(MessageSchema).optional(), // Simplified history passing
});

export type EpisodeResponse = z.infer<typeof EpisodeResponseSchema>;
export type StartEpisodeRequest = z.infer<typeof StartEpisodeRequestSchema>;
export type ChooseOptionRequest = z.infer<typeof ChooseOptionRequestSchema>;
