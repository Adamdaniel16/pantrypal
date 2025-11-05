
import React, { useState, useMemo } from 'react';
import type { BudgetEntry } from '../types';
import { PlusIcon, TrashIcon } from './Icons';
import { formatDate } from '../utils/dateUtils';

interface BudgetTrackerProps {
  entries: BudgetEntry[];
  onAdd: (entry: Omit<BudgetEntry, 'id'>) => void;
  onDelete: (id: string) => void;
}

export const BudgetTracker: React.FC<BudgetTrackerProps> = ({ entries, onAdd, onDelete }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<number | string>('');
  const [category, setCategory] = useState('Groceries');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const totalSpent = useMemo(() => {
    return entries.reduce((total, entry) => total + entry.amount, 0);
  }, [entries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category || !date) {
      alert("Please fill out all fields.");
      return;
    }
    onAdd({
      description,
      amount: Number(amount),
      category,
      date,
    });
    // Reset form
    setDescription('');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-700 mb-2">Budget Tracker</h2>
        <div className="bg-white p-4 rounded-lg shadow">
          <p className="text-gray-600">Total Spent:</p>
          <p className="text-3xl font-bold text-primary">${totalSpent.toFixed(2)}</p>
        </div>
      </div>
      
      <div className="bg-white p-4 sm:p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium text-gray-800 mb-4">Add New Expense</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <input type="text" id="description" value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" placeholder="e.g., Weekly groceries"/>
            </div>
             <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount ($)</label>
              <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} required min="0.01" step="0.01" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" placeholder="e.g., 55.25"/>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
              <select id="category" value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                <option>Groceries</option>
                <option>Dining Out</option>
                <option>Snacks</option>
                <option>Other</option>
              </select>
            </div>
             <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
              <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"/>
            </div>
          </div>
          <div className="text-right">
            <button type="submit" className="inline-flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg shadow-md hover:bg-green-600 transition-colors">
              <PlusIcon />
              Add Expense
            </button>
          </div>
        </form>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-800 mb-4">Expense History</h3>
        {entries.length > 0 ? (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <ul className="divide-y divide-gray-200">
              {entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(entry => (
                <li key={entry.id} className="p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-800">{entry.description}</p>
                    <p className="text-sm text-gray-500">{entry.category} on {formatDate(entry.date)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-semibold text-gray-900">${entry.amount.toFixed(2)}</p>
                    <button onClick={() => onDelete(entry.id)} className="p-2 text-gray-400 hover:text-red-600 rounded-full hover:bg-gray-100 transition-colors">
                      <TrashIcon />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No expenses recorded yet.</p>
        )}
      </div>
    </div>
  );
};
