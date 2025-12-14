export enum CharacterId {
  HERO = 'hero',
  RIVAL = 'rival',
  HEALER = 'healer',
  SENSEI = 'sensei'
}

export interface Character {
  id: CharacterId;
  name: string;
  role: string;
  description: string;
  color: string;
  accentColor: string;
  imageUrl: string;
}

export interface GameState {
  screen: 'START' | 'SELECT' | 'GAME' | 'GAME_OVER';
  selectedCharacter: Character | null;
  history: ChatMessage[];
  isLoading: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  speaker?: string; // For the visual novel display
  mood?: string;
  choices?: string[];
  background?: string;
}

export interface VNResponse {
  speaker: string;
  dialogue: string;
  narrative: string;
  choices: string[];
  mood: 'neutral' | 'angry' | 'happy' | 'sad' | 'shocked' | 'determined';
}