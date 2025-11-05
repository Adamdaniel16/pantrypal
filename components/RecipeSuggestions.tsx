
import React from 'react';
import type { MatchedRecipe, PantryItem } from '../types';
import { RecipeCard } from './RecipeCard';

interface RecipeSuggestionsProps {
  recipes: MatchedRecipe[];
  pantryItems: PantryItem[];
}

export const RecipeSuggestions: React.FC<RecipeSuggestionsProps> = ({ recipes, pantryItems }) => {
  if (pantryItems.length === 0) {
    return (
       <div className="text-center py-12 px-6 bg-white rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-800">Your pantry is empty!</h3>
          <p className="text-gray-500 mt-2">Add items to your pantry to get recipe suggestions.</p>
        </div>
    )
  }

  if (recipes.length === 0) {
     return (
       <div className="text-center py-12 px-6 bg-white rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-800">No Recipes Found</h3>
          <p className="text-gray-500 mt-2">Try adding more items to your pantry or click "Find Recipes" on the Pantry page.</p>
        </div>
    )
  }
  
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-700">Recipe Suggestions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recipes.map(recipe => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};
