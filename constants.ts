import { Character, CharacterId } from "./types";

export const CHARACTERS: Character[] = [
  {
    id: CharacterId.HERO,
    name: "Naruto Uzumaki-like",
    role: "The Knucklehead Ninja",
    description: "Determined to become the Hokage. Full of energy and never gives up.",
    color: "bg-orange-500",
    accentColor: "border-orange-500",
    // Using DiceBear Adventurer for anime-like style
    imageUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Felix&backgroundColor=b6e3f4"
  },
  {
    id: CharacterId.RIVAL,
    name: "Sasuke Uchiha-like",
    role: " The Avenger",
    description: "Cool, calculated, and seeking power at any cost.",
    color: "bg-blue-600",
    accentColor: "border-blue-600",
    imageUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Snuggles&backgroundColor=c0aede"
  },
  {
    id: CharacterId.HEALER,
    name: "Sakura Haruno-like",
    role: "The Medical Ninja",
    description: "Intelligent and possesses monstrous strength when angered.",
    color: "bg-pink-500",
    accentColor: "border-pink-500",
    imageUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Annie&backgroundColor=ffdfbf"
  },
  {
    id: CharacterId.SENSEI,
    name: "Kakashi Hatake-like",
    role: "The Copy Ninja",
    description: "Laid back, mysterious, and always reading a book.",
    color: "bg-gray-400",
    accentColor: "border-gray-400",
    imageUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Gizmo&backgroundColor=e1e1e1"
  }
];