"use client";
import { useEffect } from 'react';
import { useTipStore } from '@/store/tipStore';

const TipComponent = () => {
  const { tips, getTips, upvote } = useTipStore();

  useEffect(() => {
    getTips();
  }, [getTips]);

  if (!tips) return <p className="text-center text-gray-500">Loading tips...</p>;

  return (
    <div className="flex flex-col gap-4">
      {tips.map((tip) => (
        <div key={tip.id} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-500 bg-blue-50 px-2 py-1 rounded">
              {tip.topic}
            </span>
            <p className="mt-2 text-gray-800 font-medium">{tip.content}</p>
          </div>
          
          <button 
            onClick={() => upvote(tip.id)}
            className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-50 border border-transparent hover:border-gray-200 transition-all"
          >
            <span className="text-xl">▲</span>
            <span className="font-bold text-gray-700">{tip.votes}</span>
          </button>
        </div>
      ))}
    </div>
  );
};

export default TipComponent;
