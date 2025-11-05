
import React, { useState } from 'react';
import type { PantryItem } from '../types';
import { PantryItemForm } from './PantryItemForm';
import { getDaysUntilExpiry, getExpiryStatusColor, formatDate } from '../utils/dateUtils';
import { PlusIcon, TrashIcon, EditIcon, SearchIcon } from './Icons';

interface PantryDashboardProps {
  items: PantryItem[];
  onAdd: (item: Omit<PantryItem, 'id' | 'createdAt' | 'nameNormalized'>) => void;
  onUpdate: (item: PantryItem) => void;
  onDelete: (id: string) => void;
  onFindRecipes: () => void;
}

const PantryItemCard: React.FC<{ 
  item: PantryItem;
  onEdit: (item: PantryItem) => void;
  onDelete: (id: string) => void;
}> = ({ item, onEdit, onDelete }) => {
  const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
  const expiryStatusColor = getExpiryStatusColor(daysUntilExpiry);

  const getExpiryText = () => {
    if (daysUntilExpiry < 0) return `Expired ${Math.abs(daysUntilExpiry)} days ago`;
    if (daysUntilExpiry === 0) return 'Expires today';
    if (daysUntilExpiry === 1) return 'Expires tomorrow';
    return `Expires in ${daysUntilExpiry} days`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform duration-200 hover:scale-[1.02]">
      <div className="flex-grow">
        <p className="font-bold text-lg text-gray-800">{item.displayName}</p>
        <p className="text-gray-600">{item.qty} {item.unit}</p>
        <p className="text-sm text-gray-500 mt-1">Expires on: {formatDate(item.expiryDate)}</p>
      </div>
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${expiryStatusColor}`}>
          {getExpiryText()}
        </span>
        <div className="flex items-center justify-end gap-2 mt-2 sm:mt-0">
          <button onClick={() => onEdit(item)} className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-gray-100 transition-colors">
            <EditIcon />
          </button>
          <button onClick={() => onDelete(item.id)} className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-100 transition-colors">
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export const PantryDashboard: React.FC<PantryDashboardProps> = ({ items, onAdd, onUpdate, onDelete, onFindRecipes }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PantryItem | null>(null);

  const handleEdit = (item: PantryItem) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };
  
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h2 className="text-xl font-semibold text-gray-700">My Pantry</h2>
        <button
          onClick={handleAddNew}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-green-600 transition-colors"
        >
          <PlusIcon />
          Add Item
        </button>
      </div>
      
      {items.length > 0 ? (
        <div className="space-y-4">
          {items.map(item => (
            <PantryItemCard key={item.id} item={item} onEdit={handleEdit} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-6 bg-white rounded-lg shadow">
          <h3 className="text-lg font-medium text-gray-800">Your pantry is empty!</h3>
          <p className="text-gray-500 mt-2">Add your first item to start tracking expiry dates.</p>
        </div>
      )}

      {items.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={onFindRecipes}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-orange-600 transition-transform transform hover:scale-105"
          >
            <SearchIcon />
            Find Recipes with What I Have
          </button>
        </div>
      )}

      {isFormOpen && (
        <PantryItemForm
          item={editingItem}
          onSave={editingItem ? onUpdate : onAdd}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
};
