# Generative UI Live Dashboard Project Structure

## 📂 Directory Layout

```text
.
├── app/
│   ├── layout.tsx          # Global layout with font and background styling
│   ├── page.tsx            # Main Chat Interface (Client Component)
│   ├── actions.tsx         # Server Actions for AI streaming (streamUI)
│   └── globals.css         # Tailwind & Custom Design System (Glassmorphism)
├── components/
│   ├── registry/           # Generative UI Components
│   │   ├── SalesChart.tsx  # AreaChart (Recharts)
│   │   ├── MetricCard.tsx  # Metric summary with trends
│   │   └── StatusTable.tsx # Transaction table
│   └── chat/               # Chat-specific UI components
│       ├── chat-input.tsx
│       └── chat-message.tsx
├── lib/
│   ├── mock-data.ts        # Mock Service for Dashboard Data
│   └── utils.ts            # Tailwind merging and helper functions
├── project_structure.md    # This file
└── package.json            # Dependencies
```

## 🛠 Tech Stack Details

- **Next.js 16 (App Router)**: Core framework.
- **Vercel AI SDK 6.0 (@ai-sdk/rsc)**: Powering the Generative UI with `streamUI`.
- **Recharts 3.x**: High-performance data visualization.
- **Tailwind CSS 4.x**: Premium styling with theme tokens and glassmorphism.
- **Lucide React**: Icon system.

## 🚀 Key Workflows

1. **Prompt Analysis**: LLM identifies intent (e.g., "sales report").
2. **Component Streaming**: `streamUI` calls specific dashboard tools.
3. **Data Hydration**: Tools fetch data from `mock-data.ts`.
4. **Rendering**: Server-streamed components are rendered lazily in the client chat feed.
