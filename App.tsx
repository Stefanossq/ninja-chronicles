import React, { useState, useEffect } from 'react';
import { CHARACTERS } from './constants';
import { Character, GameState, VNResponse } from './types';
import { startStory, continueStory } from './services/geminiService';
import { CharacterCard } from './components/CharacterCard';
import { Button } from './components/Button';

// Main App Component
const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    screen: 'START',
    selectedCharacter: null,
    history: [],
    isLoading: false
  });

  const [vnData, setVnData] = useState<VNResponse | null>(null);

  // -- Handlers --

  const handleStartGame = () => {
    setGameState(prev => ({ ...prev, screen: 'SELECT' }));
  };

  const handleCharacterSelect = (char: Character) => {
    setGameState(prev => ({ ...prev, selectedCharacter: char }));
  };

  const handleConfirmCharacter = async () => {
    if (!gameState.selectedCharacter) return;
    
    setGameState(prev => ({ ...prev, screen: 'GAME', isLoading: true }));
    
    // Initial story generation
    const response = await startStory(gameState.selectedCharacter);
    setVnData(response);
    setGameState(prev => ({ ...prev, isLoading: false }));
  };

  const handleChoice = async (choice: string) => {
    if (!gameState.selectedCharacter || !vnData) return;

    setGameState(prev => ({ ...prev, isLoading: true }));
    
    // Summarize history lightly for context window
    const historyContext = `Last interaction: Speaker ${vnData.speaker} said "${vnData.dialogue}". Narrative: ${vnData.narrative}`;
    
    const response = await continueStory(historyContext, choice);
    setVnData(response);
    setGameState(prev => ({ ...prev, isLoading: false }));
  };

  // -- Screens --

  const renderStartScreen = () => (
    <div className="relative w-full h-screen flex flex-col items-center justify-center bg-gray-900 overflow-hidden">
      {/* Anime Speed Lines Background Effect */}
      <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-600 via-gray-900 to-black animate-pulse"></div>
      
      <div className="z-10 text-center space-y-8 animate-float">
        <h1 className="font-anime text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-orange-400 to-red-600 drop-shadow-[0_4px_0_rgba(0,0,0,1)] border-text">
          NINJA<br/>CHRONICLES
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-bold tracking-widest">
          DESTINY AWAITS IN THE LEAF
        </p>
        <Button onClick={handleStartGame} variant="primary" className="text-2xl px-12 py-4">
          Start Adventure
        </Button>
      </div>
    </div>
  );

  const renderSelectScreen = () => (
    <div className="w-full min-h-screen bg-gray-900 flex flex-col items-center py-10 px-4">
      <h2 className="font-anime text-5xl text-white mb-2 tracking-wider">Choose Your Shinobi</h2>
      <p className="text-gray-400 mb-10">Select the path you will walk</p>
      
      <div className="flex flex-wrap justify-center gap-6 mb-12 max-w-7xl">
        {CHARACTERS.map(char => (
          <CharacterCard 
            key={char.id}
            character={char}
            isSelected={gameState.selectedCharacter?.id === char.id}
            onSelect={handleCharacterSelect}
          />
        ))}
      </div>

      <div className="fixed bottom-8 left-0 right-0 flex justify-center space-x-4 z-50">
        <Button 
          variant="secondary" 
          onClick={() => setGameState(prev => ({ ...prev, screen: 'START' }))}
        >
          Back
        </Button>
        <Button 
          variant="primary" 
          disabled={!gameState.selectedCharacter}
          onClick={handleConfirmCharacter}
          className="w-48"
        >
          Confirm
        </Button>
      </div>
    </div>
  );

  const renderGameScreen = () => {
    if (gameState.isLoading && !vnData) {
      // Initial Loading
      return (
        <div className="w-full h-screen bg-black flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-orange-500 font-anime text-2xl animate-pulse">Gathering Chakra...</p>
        </div>
      );
    }

    return (
      <div className="relative w-full h-screen bg-black overflow-hidden select-none">
        {/* Background Layer - Dynamic based on scene usually, static for MVP */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
          style={{ backgroundImage: `url('https://picsum.photos/seed/ninjavillage/1920/1080')`, filter: 'brightness(0.5) blur(2px)' }}
        />

        {/* Character Sprite Layer */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10">
           {gameState.selectedCharacter && (
             <img 
               src={gameState.selectedCharacter.imageUrl}
               alt="Character"
               className="h-[80vh] object-contain drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] animate-breathe origin-bottom filter drop-shadow-2xl"
             />
           )}
        </div>

        {/* HUD / Dialogue Layer */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end pb-8 px-4 md:px-20">
            
            {/* Loading Indicator for Next Turn */}
            {gameState.isLoading && (
               <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 px-6 py-3 rounded text-orange-400 font-bold border border-orange-500 animate-pulse">
                 Thinking...
               </div>
            )}

            {vnData && (
              <div className="w-full max-w-5xl mx-auto flex flex-col gap-4">
                
                {/* Dialogue Box */}
                <div className="relative bg-gray-900/90 border-2 border-white/20 p-6 md:p-8 rounded-sm shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-sm">
                   {/* Speaker Name Tag */}
                   <div className="absolute -top-5 left-8 bg-orange-600 text-white font-anime text-xl px-6 py-1 transform -skew-x-12 shadow-lg border-2 border-black">
                     {vnData.speaker}
                   </div>
                   
                   {/* Main Dialogue Text */}
                   <p className="text-xl md:text-2xl text-white font-medium leading-relaxed drop-shadow-md">
                     "{vnData.dialogue}"
                   </p>
                   
                   {/* Narrative Text (Italic/Grey) */}
                   <p className="mt-4 text-gray-400 italic text-sm border-t border-white/10 pt-2">
                     {vnData.narrative}
                   </p>
                </div>

                {/* Choices */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                  {vnData.choices.map((choice, idx) => (
                    <button
                      key={idx}
                      disabled={gameState.isLoading}
                      onClick={() => handleChoice(choice)}
                      className="bg-white/10 hover:bg-orange-600/90 text-left text-white p-4 border-l-4 border-orange-500 hover:border-white transition-all duration-200 group"
                    >
                      <span className="block text-xs text-orange-400 group-hover:text-white mb-1 uppercase tracking-wider font-bold">Option {idx + 1}</span>
                      <span className="font-bold">{choice}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
        </div>
      </div>
    );
  };

  return (
    <main>
      {gameState.screen === 'START' && renderStartScreen()}
      {gameState.screen === 'SELECT' && renderSelectScreen()}
      {gameState.screen === 'GAME' && renderGameScreen()}
      
      {/* Overlay Warning if no key */}
      {!process.env.API_KEY && gameState.screen !== 'START' && (
        <div className="fixed top-2 right-2 bg-red-600/80 text-white text-xs px-2 py-1 rounded z-50">
          Demo Mode (No API Key)
        </div>
      )}
    </main>
  );
}

export default App;