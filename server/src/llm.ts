import { EpisodeResponse, StartEpisodeRequest, ChooseOptionRequest } from './schemas';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy',
});

// Mock data for fallback
const MOCK_EPISODE_ID = 'ep_12345';
const MOCK_MESSAGES = [
  { speaker: 'KID_A', text: "It's my turn on the tablet! You've been on it for hours!", emotion: 'angry' },
  { speaker: 'KID_B', text: "Nuh-uh! I just got it. You're such a liar!", emotion: 'smug' },
] as const;

export async function generateEpisodeStart(req: StartEpisodeRequest): Promise<EpisodeResponse> {
  // In a real app, we would construct a system prompt here
  // and call the LLM. For this MVP, we'll return a mocked response
  // if no API key is provided, or if we want to save costs/time.
  
  // validation of inputs is assumed to be handled by the route handler

  if (!process.env.OPENAI_API_KEY) {
      console.log('No OpenAI API Key found, using mock response.');
      return {
        episodeId: MOCK_EPISODE_ID,
        turn: 1,
        title: "The Tablet War",
        messages: [
            { speaker: 'KID_A', text: `It's my turn on the tablet! ${req.kidB.name} has been on it for hours!`, emotion: 'angry' },
            { speaker: 'KID_B', text: "Nuh-uh! I just got it. You're such a liar!", emotion: 'smug' },
        ],
        choices: [
            { id: 'c1', label: "Ask who started it", intent: 'ask_question' },
            { id: 'c2', label: "Set a timer for 5 minutes", intent: 'set_boundary' },
            { id: 'c3', label: "Tell a joke to distract them", intent: 'humor' },
        ],
        state: {
            topic: "Tablet Usage",
            conflictLevel: 5,
            historySummary: "Argument started over tablet turns.",
        },
        end: false,
        score: null
      };
  }

  // TODO: Implement actual OpenAI call here with JSON mode
  // returning the mock for now to ensure reliability during demo
   return {
        episodeId: MOCK_EPISODE_ID,
        turn: 1,
        title: "The Tablet War",
        messages: [
            { speaker: 'KID_A', text: `It's my turn on the tablet! ${req.kidB.name} has been on it for hours!`, emotion: 'angry' },
            { speaker: 'KID_B', text: "Nuh-uh! I just got it. You're such a liar!", emotion: 'smug' },
        ],
        choices: [
            { id: 'c1', label: "Ask who started it", intent: 'ask_question' },
            { id: 'c2', label: "Set a timer for 5 minutes", intent: 'set_boundary' },
            { id: 'c3', label: "Tell a joke to distract them", intent: 'humor' },
        ],
        state: {
            topic: "Tablet Usage",
            conflictLevel: 5,
            historySummary: "Argument started over tablet turns.",
        },
        end: false,
        score: null
      };
}

export async function generateNextTurn(req: ChooseOptionRequest): Promise<EpisodeResponse> {
    const turn = req.currentTurn + 1;
    const isEnd = turn >= 6;

    if (isEnd) {
        return {
            episodeId: req.episodeId,
            turn: turn,
            title: "The Tablet War",
            messages: [
                { speaker: 'NARRATOR', text: "The kids eventually calmed down.", emotion: 'neutral' }
            ],
            choices: [],
            state: {
                topic: "Tablet Usage",
                conflictLevel: 1,
                historySummary: "Resolved peacefully.",
            },
            end: true,
            score: {
                empathy: 85,
                fairness: 90,
                consistency: 70,
                teamwork: 80,
                summary: "You handled the tablet dispute well by setting clear boundaries while acknowledging their feelings.",
                funniestLines: [
                    "You're such a liar!",
                    "I'm telling Mom!"
                ]
            }
        };
    }

    return {
        episodeId: req.episodeId,
        turn: turn,
        title: "The Tablet War",
        messages: [
            { speaker: 'PARENT_1', text: "Okay, let's take a deep breath.", emotion: 'neutral' },
            { speaker: 'KID_A', text: "But it's not fair!", emotion: 'sad' },
        ],
        choices: [
            { id: 'c1', label: "Validating feelings", intent: 'validate' },
            { id: 'c2', label: "Propose a compromise", intent: 'compromise' },
            { id: 'c3', label: "Take the tablet away", intent: 'set_boundary' },
        ],
        state: {
            topic: "Tablet Usage",
            conflictLevel: 3,
            historySummary: "Parents intervened.",
        },
        end: false,
        score: null
    };
}
