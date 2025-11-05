
import React from 'react';
import type { MatchedRecipe } from '../types';
import { CheckCircleIcon, XCircleIcon, LinkIcon } from './Icons';

interface RecipeCardProps {
  recipe: MatchedRecipe;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-xl">
      <img src={recipe.imageUrl} alt={recipe.title} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-800">{recipe.title}</h3>
        <p className="text-sm text-gray-500 mb-2">From {recipe.source}</p>
        
        <div className="flex-grow space-y-3 mt-2">
          <div>
            <p className="text-sm font-semibold text-green-700 mb-1">You have ({recipe.matchedIngredients.length}):</p>
            <ul className="text-sm text-gray-600 list-inside list-none space-y-1">
              {recipe.matchedIngredients.map(ing => (
                <li key={ing} className="flex items-center gap-2">
                  <CheckCircleIcon className="text-green-500" />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          {recipe.missingIngredients.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-red-700 mb-1">You need ({recipe.missingIngredients.length}):</p>
              <ul className="text-sm text-gray-600 list-inside list-none space-y-1">
                {recipe.missingIngredients.map(ing => (
                  <li key={ing} className="flex items-center gap-2">
                    <XCircleIcon className="text-red-500" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <a
            href={recipe.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 w-full justify-center bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors"
          >
            <LinkIcon />
            View Recipe
          </a>
        </div>
      </div>
    </div>
  );
};
