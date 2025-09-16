export enum ActivityType {
  Recycle = "Recycle",
  PlantSapling = "Plant Sapling",
  PickUpTrash = "Pick Up Trash",
  WalkToWork = "Walk to Work",
  Compost = "Compost",
}

export interface Activity {
  id: string;
  type: ActivityType;
  description: string;
  photoUrl?: string;
  points: number;
  timestamp: Date;
}

export interface User {
  name: string;
  email: string;
  totalPoints: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  pointsRequired: number;
  claimed: boolean;
  category: string;
}

export interface VerificationResult {
  activity: string;
  verified: boolean;
  confidence: number;
  reason: string;
}

export interface AIAnalysis {
  weeklyTrend: string;
  mostFrequentActivity: string;
  streak: number;
  co2SavedKg: number;
  personalizedSuggestion: string;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}