
import React, { useState, useMemo } from 'react';
import type { AppView, PantryItem, BudgetEntry, MatchedRecipe } from './types';
import { PantryDashboard } from './components/PantryDashboard';
import { RecipeSuggestions } from './components/RecipeSuggestions';
import { BudgetTracker } from './components/BudgetTracker';
import { findRecipes } from './services/recipeService';
import { PantryIcon, RecipeIcon, BudgetIcon } from './components/Icons';

// Mock initial data
const getInitialPantryItems = (): PantryItem[] => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const twoWeeks = new Date(today);
  twoWeeks.setDate(today.getDate() + 14);

  return [
    { id: '1', displayName: 'Chicken Breast', nameNormalized: 'chicken', qty: 2, unit: 'lbs', expiryDate: tomorrow.toISOString().split('T')[0], createdAt: new Date().toISOString() },
    { id: '2', displayName: 'Tomatoes', nameNormalized: 'tomato', qty: 5, unit: 'pcs', expiryDate: nextWeek.toISOString().split('T')[0], createdAt: new Date().toISOString() },
    { id: '3', displayName: 'Milk', nameNormalized: 'milk', qty: 1, unit: 'gallon', expiryDate: today.toISOString().split('T')[0], createdAt: new Date().toISOString() },
    { id: '4', displayName: 'Onions', nameNormalized: 'onion', qty: 3, unit: 'pcs', expiryDate: twoWeeks.toISOString().split('T')[0], createdAt: new Date().toISOString() },
  ];
};

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('pantry');
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(getInitialPantryItems());
  const [budgetEntries, setBudgetEntries] = useState<BudgetEntry[]>([]);
  const [matchedRecipes, setMatchedRecipes] = useState<MatchedRecipe[]>([]);

  const addPantryItem = (item: Omit<PantryItem, 'id' | 'createdAt' | 'nameNormalized'>) => {
    const newItem: PantryItem = {
      ...item,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      nameNormalized: item.displayName.toLowerCase().replace(/s$/, ''),
    };
    setPantryItems(prev => [...prev, newItem].sort((a, b) => new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()));
  };

  const updatePantryItem = (updatedItem: PantryItem) => {
    setPantryItems(prev => prev.map(item => item.id === updatedItem.id ? {...updatedItem, nameNormalized: updatedItem.displayName.toLowerCase().replace(/s$/, '')} : item));
  };

  const deletePantryItem = (id: string) => {
    setPantryItems(prev => prev.filter(item => item.id !== id));
  };
  
  const addBudgetEntry = (entry: Omit<BudgetEntry, 'id'>) => {
    const newEntry: BudgetEntry = {
      ...entry,
      id: crypto.randomUUID(),
    };
    setBudgetEntries(prev => [...prev, newEntry]);
  };

  const deleteBudgetEntry = (id: string) => {
    setBudgetEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const handleFindRecipes = () => {
    const recipes = findRecipes(pantryItems);
    setMatchedRecipes(recipes);
    setView('recipes');
  };

  const NavItem: React.FC<{
    targetView: AppView;
    icon: React.ReactNode;
    label: string;
  }> = ({ targetView, icon, label }) => (
    <button
      onClick={() => setView(targetView)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs sm:text-sm transition-colors duration-200 ${
        view === targetView
          ? 'text-primary'
          : 'text-gray-500 hover:text-primary'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  const renderView = () => {
    switch (view) {
      case 'pantry':
        return <PantryDashboard items={pantryItems} onAdd={addPantryItem} onUpdate={updatePantryItem} onDelete={deletePantryItem} onFindRecipes={handleFindRecipes} />;
      case 'recipes':
        return <RecipeSuggestions recipes={matchedRecipes} pantryItems={pantryItems} />;
      case 'budget':
        return <BudgetTracker entries={budgetEntries} onAdd={addBudgetEntry} onDelete={deleteBudgetEntry} />;
      default:
        return <PantryDashboard items={pantryItems} onAdd={addPantryItem} onUpdate={updatePantryItem} onDelete={deletePantryItem} onFindRecipes={handleFindRecipes} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            PantryPal
          </h1>
        </div>
      </header>

      <main className="flex-grow max-w-4xl mx-auto w-full p-4 sm:p-6 lg:p-8 mb-16">
        {renderView()}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg flex justify-around h-16 z-10">
        <NavItem targetView="pantry" icon={<PantryIcon />} label="Pantry" />
        <NavItem targetView="recipes" icon={<RecipeIcon />} label="Recipes" />
        <NavItem targetView="budget" icon={<BudgetIcon />} label="Budget" />
      </nav>
    </div>
  );
};

export default App;
