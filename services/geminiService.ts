import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Character, VNResponse } from "../types";

// Safety check for API key
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const vnResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    speaker: { type: Type.STRING, description: "The name of the character speaking." },
    dialogue: { type: Type.STRING, description: "The spoken text by the character." },
    narrative: { type: Type.STRING, description: "A brief description of the action or scene setting." },
    choices: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2 to 3 distinct choices for the player to react."
    },
    mood: {
      type: Type.STRING,
      enum: ['neutral', 'angry', 'happy', 'sad', 'shocked', 'determined'],
      description: "The emotional state of the speaker."
    }
  },
  required: ["speaker", "dialogue", "narrative", "choices", "mood"]
};

export const startStory = async (character: Character): Promise<VNResponse> => {
  if (!apiKey) {
    // Mock response if no API key is present for demo purposes
    return new Promise(resolve => setTimeout(() => resolve({
      speaker: "Narrator",
      dialogue: `Welcome, ${character.name}. The exam is about to begin. Are you ready to prove your ninja way?`,
      narrative: "The wind howls through the training grounds. Leaves dance around your feet as you stand before the towering gates of the Academy.",
      choices: ["I was born ready!", "I'm a bit nervous...", "I'll do my best."],
      mood: 'neutral'
    }), 1000));
  }

  try {
    const prompt = `
      Start a new roleplay session. 
      Genre: Shonen Anime / Ninja Action.
      Protagonist: ${character.name} (${character.role}).
      Setting: The Hidden Village, just before a major chunin exam or mission.
      
      Generate the opening scene. Be dramatic. Use anime tropes.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are the Game Master of a high-energy anime visual novel. Your output must be structured JSON. Keep dialogue punchy and emotional.",
        responseMimeType: "application/json",
        responseSchema: vnResponseSchema,
        temperature: 0.8
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as VNResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback for error state
    return {
      speaker: "System",
      dialogue: "A communication jutsu error occurred. Please check your chakra (API Key).",
      narrative: "The world glitches around you.",
      choices: ["Try Again"],
      mood: 'shocked'
    };
  }
};

export const continueStory = async (history: string, playerChoice: string): Promise<VNResponse> => {
  if (!apiKey) {
    return new Promise(resolve => setTimeout(() => resolve({
      speaker: "Sensei",
      dialogue: "That's the spirit! Now, show me your clone jutsu!",
      narrative: "The instructor smiles, his eyes glinting with challenge.",
      choices: ["Multi-Shadow Clone Jutsu!", "Basic Clone!", "Run away!"],
      mood: 'determined'
    }), 1000));
  }

  try {
    const prompt = `
      History Summary: ${history}
      Player Choice: ${playerChoice}
      
      Continue the story based on the player's choice. Advance the plot. Introduce conflict or a rival if appropriate.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are the Game Master of a high-energy anime visual novel. Output JSON.",
        responseMimeType: "application/json",
        responseSchema: vnResponseSchema,
        temperature: 0.8
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as VNResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      speaker: "System",
      dialogue: "The connection to the spirit world was lost.",
      narrative: "Error generating next frame.",
      choices: ["Reset"],
      mood: 'sad'
    };
  }
};