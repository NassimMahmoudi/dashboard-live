'use client';

import { useState } from 'react';
import { useActions, useUIState } from '@ai-sdk/rsc';
import { AI } from './actions';
import { ChatInput } from '@/components/chat/ChatInput';
import { Sparkles } from 'lucide-react';

export default function Home() {
  const [messages, setMessages] = useUIState<typeof AI>();
  const { submitUserMessage } = useActions<typeof AI>();
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (content: string) => {
    setIsLoading(true);
    
    // Add user message to UI state
    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: Date.now().toString(),
        role: 'user' as const,
        display: (
          <div className="flex justify-end mb-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="max-w-[80%] rounded-2xl bg-white/10 px-6 py-3 text-white backdrop-blur-lg border border-white/5 shadow-2xl">
              {content}
            </div>
          </div>
        ),
      },
    ]);

    try {
      // Submit user message and get response
      const response = await submitUserMessage(content);
      
      setMessages((currentMessages) => [
        ...currentMessages,
        response,
      ]);
    } catch (error) {
      console.error('Error submitting message:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between p-4 md:p-24 bg-[#020203] text-white overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(17,17,21,1)_0%,rgba(2,2,3,1)_100%)]" />
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] h-[60%] w-[60%] rounded-full bg-violet-600/10 blur-[160px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[0%] h-[50%] w-[50%] rounded-full bg-blue-500/10 blur-[140px]" />
      </div>

      <div className="w-full max-w-4xl flex-1 flex flex-col pt-8">
        <header className="mb-16 flex flex-col items-center">
          <div className="mb-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
            <Sparkles size={14} className="text-violet-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">System Online</span>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">Insight</span>
            <span className="text-violet-500">.</span>
            <span className="bg-gradient-to-b from-white to-white/30 bg-clip-text text-transparent">Dash</span>
          </h1>
          <p className="mt-6 text-center text-lg text-white/40 max-w-lg font-light leading-relaxed">
            Revolutionizing data interaction through <span className="text-white/80">Generative Intelligence</span> and seamless workspace integration.
          </p>
        </header>

        <div className="flex-1 space-y-12 pb-40">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center animate-in fade-in zoom-in duration-1000">
              <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 p-[1px] shadow-[0_0_40px_-5px_rgba(139,92,246,0.5)]">
                <div className="flex h-full w-full items-center justify-center rounded-[23px] bg-[#020203]">
                  <Sparkles size={32} className="text-white" />
                </div>
              </div>
              <h2 className="mt-8 text-2xl font-semibold text-white/90">How can I assist your team today?</h2>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {['How are we doing this month?', 'Show recent transactions', 'Analyze sales trends'].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => handleSend(hint)}
                    className="rounded-xl border border-white/5 bg-white/5 px-4 py-2 text-sm text-white/40 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white/70"
                  >
                    "{hint}"
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {messages.map((message) => (
            <div key={message.id}>
              {message.display}
            </div>
          ))}
        </div>
      </div>

      {/* Floating Chat Input */}
      <div className="fixed bottom-0 left-0 right-0 p-6 md:p-12 flex flex-col items-center gap-4 z-50">
        <div className="w-full max-w-3xl translate-y-[-20px]">
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        </div>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/20">
          <span>Powered by Vercel AI SDK</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <a 
            href="https://claysystems-web.onrender.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-violet-400 transition-colors"
          >
            Built by CLAYSYSTEMS
          </a>
        </div>
      </div>
    </main>
  );
}
