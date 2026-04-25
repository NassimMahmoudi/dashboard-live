'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (value: string) => void;
  isLoading: boolean;
}

export function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input);
    setInput('');
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="relative flex w-full max-w-3xl items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-2xl shadow-[0_0_50px_-12px_rgba(139,92,246,0.3)]"
    >
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about your data..."
        className="flex-1 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/30"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={!input.trim() || isLoading}
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white transition-all hover:bg-violet-500 disabled:opacity-50 disabled:hover:bg-violet-600"
      >
        <Send size={18} className={isLoading ? 'animate-pulse' : ''} />
      </button>
    </form>
  );
}
