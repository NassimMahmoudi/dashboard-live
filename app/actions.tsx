'use server';

import { streamUI, createAI, getMutableAIState } from '@ai-sdk/rsc';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';
import { MetricCard } from '@/components/registry/MetricCard';
import { SalesChart } from '@/components/registry/SalesChart';
import { StatusTable } from '@/components/registry/StatusTable';
import { getMetrics, getSalesData, getTransactions } from '@/lib/mock-data';
import { ReactNode } from 'react';
import { nanoid } from 'nanoid';

export interface ServerMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ClientMessage {
  id: string;
  role: 'user' | 'assistant';
  display: ReactNode;
}

export async function submitUserMessage(content: string): Promise<ClientMessage> {
  const aiState = getMutableAIState<typeof AI>();

  aiState.update([
    ...aiState.get(),
    {
      role: 'user',
      content,
    },
  ]);

  // Fallback for missing API Key
  if (!process.env.OPENAI_API_KEY) {
    console.warn('OPENAI_API_KEY is missing. Using mock response logic.');
    
    const lowerContent = content.toLowerCase();
    let display: ReactNode;

    if (lowerContent.includes('how') || lowerContent.includes('overview') || lowerContent.includes('month') || lowerContent.includes('doing')) {
      const metrics = await getMetrics();
      const sales = await getSalesData();
      display = (
        <div className="flex flex-col gap-4">
          <p className="text-white/70 leading-relaxed max-w-2xl">
            Here is your current performance overview. Revenue is looking strong this month!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full my-4">
            {metrics.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
          <div className="w-full my-4">
            <SalesChart data={sales} />
          </div>
        </div>
      );
    } else if (lowerContent.includes('transaction') || lowerContent.includes('sale') || lowerContent.includes('recent')) {
      const txs = await getTransactions();
      display = (
        <div className="flex flex-col gap-4">
          <p className="text-white/70 leading-relaxed max-w-2xl">
            Retrieved the most recent transactions from the database.
          </p>
          <div className="w-full my-4">
            <StatusTable transactions={txs} />
          </div>
        </div>
      );
    } else {
      display = (
        <p className="text-white/70">
          I'm in "offline demo mode" as no API key was found. I can show you "performance overview" or "recent transactions". Try asking for those!
        </p>
      );
    }

    return {
      id: nanoid(),
      role: 'assistant',
      display,
    };
  }

  const result = await streamUI({
    model: openai('gpt-4o'),
    system: `You are a visionary dashboard assistant for the year 2026. 
    Your goal is to provide functional, beautiful React components to answer user data queries.
    
    Guidelines:
    - If the user asks "How are we doing?", "Give me an overview", or similar general queries, call BOTH 'showMetrics' and 'showSalesTrend'.
    - If the user asks for transactions, payments, or recent activity, call 'showTransactions'.
    - Always provide a brief text explanation along with the components.`,
    messages: aiState.get(),
    text: ({ content, done }) => {
      if (done) {
        aiState.done([
          ...aiState.get(),
          {
            role: 'assistant',
            content,
          },
        ]);
      }
      return <p className="text-white/70 leading-relaxed max-w-2xl">{content}</p>;
    },
    tools: {
      showMetrics: {
        description: 'Display key performance indicators (revenue, users, growth).',
        parameters: z.object({}),
        generate: async function* () {
          yield <div className="h-32 w-full animate-pulse rounded-2xl bg-white/5" />;
          const metrics = await getMetrics();
          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full my-4">
              {metrics.map((m) => (
                <MetricCard key={m.label} {...m} />
              ))}
            </div>
          );
        },
      },
      showSalesTrend: {
        description: 'Display a responsive area chart showing sales trends.',
        parameters: z.object({}),
        generate: async function* () {
          yield <div className="h-[300px] w-full animate-pulse rounded-2xl bg-white/5" />;
          const data = await getSalesData();
          return (
            <div className="w-full my-4">
              <SalesChart data={data} />
            </div>
          );
        },
      },
      showTransactions: {
        description: 'Display a table of recent transactions.',
        parameters: z.object({}),
        generate: async function* () {
          yield <div className="h-64 w-full animate-pulse rounded-2xl bg-white/5" />;
          const data = await getTransactions();
          return (
            <div className="w-full my-4">
              <StatusTable transactions={data} />
            </div>
          );
        }
      }
    }
  });

  return {
    id: nanoid(),
    role: 'assistant',
    display: result.value,
  };
}

// Initial AI and UI State
const initialAIState: ServerMessage[] = [];
const initialUIState: ClientMessage[] = [];

// Create the AI provider
export const AI = createAI({
  actions: {
    submitUserMessage,
  },
  initialUIState,
  initialAIState,
});
