'use client';

import { useState } from 'react';

export default function CreatePost({ onPost }: { onPost: (content: string) => void }) {
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    onPost(content);
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-2">
      <textarea
        className="w-full border rounded-lg p-2 resize-none"
        placeholder="Bạn đang nghĩ gì?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Đăng
      </button>
    </form>
  );
}
