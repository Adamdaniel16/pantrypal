
import type { PantryItem, Recipe, MatchedRecipe } from '../types';

// Mock data, simulating a recipe API
const mockRecipes: Recipe[] = [
  {
    id: 'rec1',
    title: 'Simple Chicken and Tomato Pasta',
    url: 'https://example.com/recipe1',
    source: 'AllRecipes',
    imageUrl: 'https://picsum.photos/id/1060/400/300',
    ingredients: ['chicken', 'tomato', 'pasta', 'onion', 'garlic', 'olive oil'],
  },
  {
    id: 'rec2',
    title: 'Classic Chicken Soup',
    url: 'https://example.com/recipe2',
    source: 'Food52',
    imageUrl: 'https://picsum.photos/id/1080/400/300',
    ingredients: ['chicken', 'carrot', 'celery', 'onion', 'noodles', 'broth'],
  },
  {
    id: 'rec3',
    title: 'Tomato and Onion Bruschetta',
    url: 'https://example.com/recipe3',
    source: 'SimplyRecipes',
    imageUrl: 'https://picsum.photos/id/25/400/300',
    ingredients: ['tomato', 'onion', 'basil', 'baguette', 'garlic', 'olive oil'],
  },
  {
    id: 'rec4',
    title: 'Creamy Tomato Soup',
    url: 'https://example.com/recipe4',
    source: 'Serious Eats',
    imageUrl: 'https://picsum.photos/id/202/400/300',
    ingredients: ['tomato', 'onion', 'cream', 'broth', 'butter', 'milk'],
  },
  {
    id: 'rec5',
    title: 'One-Pan Lemon Herb Chicken',
    url: 'https://example.com/recipe5',
    source: 'Delish',
    imageUrl: 'https://picsum.photos/id/312/400/300',
    ingredients: ['chicken', 'lemon', 'rosemary', 'potato', 'onion', 'garlic'],
  }
];

// Simple string normalization helper (already done on pantry item add, but useful here)
const normalizeIngredient = (name: string): string => {
    return name.toLowerCase().replace(/s$/, '').trim();
};

export const findRecipes = (pantryItems: PantryItem[]): MatchedRecipe[] => {
    const pantryIngredientNames = new Set(pantryItems.map(item => item.nameNormalized));
    
    const matchedRecipes: MatchedRecipe[] = mockRecipes.map(recipe => {
        const matchedIngredients = new Set<string>();
        const missingIngredients = new Set<string>();

        recipe.ingredients.forEach(recipeIng => {
            const normalizedRecipeIng = normalizeIngredient(recipeIng);
            // Simple substring matching
            let found = false;
            for (const pantryIng of pantryIngredientNames) {
                if (normalizedRecipeIng.includes(pantryIng) || pantryIng.includes(normalizedRecipeIng)) {
                    matchedIngredients.add(recipeIng);
                    found = true;
                    break;
                }
            }
            if (!found) {
                missingIngredients.add(recipeIng);
            }
        });
        
        // Scoring: higher score for more matched items and fewer missing items.
        const matchScore = matchedIngredients.size / recipe.ingredients.length;

        return {
            ...recipe,
            matchedIngredients: Array.from(matchedIngredients),
            missingIngredients: Array.from(missingIngredients),
            matchScore: matchScore,
        };
    }).filter(recipe => recipe.matchedIngredients.length > 0); // Only show recipes with at least one match

    // Sort by best match score, then by fewest missing ingredients
    return matchedRecipes.sort((a, b) => {
        if (b.matchScore !== a.matchScore) {
            return b.matchScore - a.matchScore;
        }
        return a.missingIngredients.length - b.missingIngredients.length;
    });
};
