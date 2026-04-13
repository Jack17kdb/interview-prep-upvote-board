"use client";
import { useState } from 'react';
import { useTipStore } from '@/store/tipStore';

const PostComponent = () => {
  const [data, setData] = useState({ topic: '', content: '' });
  const { addTip, loading } = useTipStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.topic || !data.content) return;
    await addTip(data);
    setData({ topic: '', content: '' });
  };

  return (
    <div className="p-6 mb-8 rounded-xl bg-white/40 border border-white/20 shadow-xl backdrop-blur-md">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          placeholder="Topic (e.g. Node.js)"
          className="p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          value={data.topic}
          onChange={(e) => setData({ ...data, topic: e.target.value })}
        />
        <textarea
          placeholder="Share a tip..."
          className="p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          value={data.content}
          onChange={(e) => setData({ ...data, content: e.target.value })}
        />
        <button
          disabled={loading}
          className="bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition-all"
        >
          {loading ? 'Posting...' : 'Post Tip'}
        </button>
      </form>
    </div>
  );
};

export default PostComponent;
