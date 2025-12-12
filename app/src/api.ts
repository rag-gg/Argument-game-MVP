import { EpisodeResponse, FamilyProfile } from './types';

// Replace with your computer's IP address if running on a physical device
// e.g., 'http://192.168.1.50:3000'
// For Android Emulator, use 'http://10.0.2.2:3000'
// For iOS Simulator, 'http://localhost:3000' usually works
const API_URL = 'http://localhost:3000'; 

export const startEpisode = async (profile: FamilyProfile): Promise<EpisodeResponse> => {
  try {
    const response = await fetch(`${API_URL}/api/episode/start`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(profile),
    });

    if (!response.ok) {
      throw new Error('Failed to start episode');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const chooseOption = async (
  episodeId: string,
  choiceId: string,
  currentTurn: number,
  history: any[] = []
): Promise<EpisodeResponse> => {
  try {
    const response = await fetch(`${API_URL}/api/episode/choose`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        episodeId,
        choiceId,
        currentTurn,
        history
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to submit choice');
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
