import React from 'react';
import { Character } from '../types';

interface CharacterCardProps {
  character: Character;
  isSelected: boolean;
  onSelect: (char: Character) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, isSelected, onSelect }) => {
  return (
    <div 
      onClick={() => onSelect(character)}
      className={`
        relative overflow-hidden cursor-pointer group transition-all duration-300
        w-full md:w-64 h-96 border-4 
        ${isSelected ? `${character.accentColor} scale-105 shadow-[0_0_30px_rgba(255,255,255,0.3)]` : 'border-gray-800 hover:border-gray-600 hover:scale-102'}
        bg-gray-900
      `}
    >
      {/* Background Image Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-80" />
      
      {/* Character Image */}
      <img 
        src={character.imageUrl} 
        alt={character.name}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${isSelected ? 'scale-110 saturate-100' : 'scale-100 saturate-50 group-hover:saturate-100'}`} 
      />

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-20 p-4 transform transition-transform duration-300">
        <h3 className={`font-anime text-2xl mb-1 text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]`}>
          {character.name}
        </h3>
        <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${character.color} inline-block px-2 py-1 rounded text-white`}>
          {character.role}
        </p>
        <p className={`text-sm text-gray-300 line-clamp-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isSelected ? 'opacity-100' : ''}`}>
          {character.description}
        </p>
      </div>

      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 z-30">
           <div className={`${character.color} text-white p-2 rounded-full shadow-lg`}>
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
             </svg>
           </div>
        </div>
      )}
    </div>
  );
};