export interface DrawingExercise {
  id: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimated_time: string; // e.g. "15 min"
  drawing_rule: string;
  steps: string[];
  image_prompt: string;
  negative_prompt?: string;
  image_url?: string;
  image_error?: string;
  style_preset?: string;
}

export interface SketchbookEntry {
  id: string;
  exercise: DrawingExercise;
  user_image_url?: string; // URL (Cloudinary) or base64 of physical drawing photo
  notes?: string;
  rating?: number; // 1-5 hearts
  completed_at: string; // ISO date string
  duration_spent?: number; // actual minutes spent
}

export interface DrawingPreferences {
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "All";
  style: "organic" | "geometric" | "flow" | "waves" | "any";
  time: "10 min" | "20 min" | "30 min" | "any";
  mood: "calm" | "playful" | "focused" | "dreamy" | "any";
}

export interface UserStats {
  completed_count: number;
  total_minutes: number;
  streak: number;
  last_activity_date?: string;
}
