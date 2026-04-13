"use client";
import { useState } from 'react';
import { useTipStore } from '@/store/tipStore';

const FilterComponent = () => {
  const { filterTips, loading, getTips } = useTipStore();
  const [topic, setTopic] = useState('');

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() === '') {
      getTips();
    } else {
      filterTips(topic);
    }
  };

  return (
    <form onSubmit={handleFilter} className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Filter by topic (e.g. React)..."
        className="flex-1 p-2 rounded-lg border border-gray-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <button 
        type="submit"
        className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
      >
        {loading ? '...' : 'Search'}
      </button>
    </form>
  );
};

export default FilterComponent;
