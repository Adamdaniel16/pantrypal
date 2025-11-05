
import React, { useState, useEffect } from 'react';
import type { PantryItem } from '../types';
import { Modal } from './common/Modal';

interface PantryItemFormProps {
  item: PantryItem | null;
  onSave: (item: PantryItem | Omit<PantryItem, 'id' | 'createdAt' | 'nameNormalized'>) => void;
  onClose: () => void;
}

export const PantryItemForm: React.FC<PantryItemFormProps> = ({ item, onSave, onClose }) => {
  const [displayName, setDisplayName] = useState('');
  const [qty, setQty] = useState<number | string>(1);
  const [unit, setUnit] = useState('');
  const [expiryDate, setExpiryDate] = useState('');

  useEffect(() => {
    if (item) {
      setDisplayName(item.displayName);
      setQty(item.qty);
      setUnit(item.unit);
      setExpiryDate(item.expiryDate);
    } else {
      const today = new Date();
      today.setDate(today.getDate() + 7);
      setExpiryDate(today.toISOString().split('T')[0]);
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName || !qty || !unit || !expiryDate) {
      alert("Please fill out all fields.");
      return;
    }
    
    const submittedItem = {
      displayName,
      qty: Number(qty),
      unit,
      expiryDate,
    };
    
    if (item) {
      onSave({ ...item, ...submittedItem });
    } else {
      onSave(submittedItem);
    }
    onClose();
  };
  
  return (
    <Modal title={item ? "Edit Item" : "Add New Item"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="displayName" className="block text-sm font-medium text-gray-700">Item Name</label>
          <input
            type="text"
            id="displayName"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            placeholder="e.g., Chicken Breast"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="qty" className="block text-sm font-medium text-gray-700">Quantity</label>
            <input
              type="number"
              id="qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              min="0"
              step="any"
              required
            />
          </div>
          <div>
            <label htmlFor="unit" className="block text-sm font-medium text-gray-700">Unit</label>
            <input
              type="text"
              id="unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="e.g., lbs, pcs, oz"
              required
            />
          </div>
        </div>
        <div>
          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
          <input
            type="date"
            id="expiryDate"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            required
          />
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
            Cancel
          </button>
          <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
            Save Item
          </button>
        </div>
      </form>
    </Modal>
  );
};
