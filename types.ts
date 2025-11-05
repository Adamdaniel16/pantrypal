
export interface PantryItem {
  id: string;
  displayName: string;
  nameNormalized: string;
  qty: number;
  unit: string;
  expiryDate: string; // ISO date string: "YYYY-MM-DD"
  createdAt: string;
}

export interface Recipe {
  id: string;
  title: string;
  url: string;
  source: string;
  imageUrl: string;
  ingredients: string[]; // Normalized ingredient names
}

export interface MatchedRecipe extends Recipe {
  matchedIngredients: string[];
  missingIngredients: string[];
  matchScore: number;
}

export interface BudgetEntry {
  id: string;
  amount: number;
  category: string;
  date: string; // ISO date string: "YYYY-MM-DD"
  description: string;
}

export type AppView = 'pantry' | 'recipes' | 'budget';
