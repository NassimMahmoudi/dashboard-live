# 🌌 InsightDash | Generative UI Live Dashboard

A futuristic dashboard experience built with **Next.js 16**, **Vercel AI SDK**, and **Recharts**. This project demonstrates the power of **Generative UI**, where the LLM doesn't just return text, but fully functional, interactive React components tailored to the user's data queries.

![Experience the future](https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070)

## ✨ Core Features

- **Generative UI Streaming**: Real-time component hydration using Vercel AI SDK 6.0 (`streamUI`).
- **2026 Glassmorphism Styling**: High-performance UI with `backdrop-blur`, mesh gradients, and futuristic typography.
- **Smart Data Tools**:
  - **MetricCard**: KPI oversight with real-time trend visualization.
  - **SalesChart**: Smooth `AreaChart` animations for performance tracking.
  - **StatusTable**: Interactive transaction monitoring.
- **Offline Demo Mode**: Works even without an API key by using intelligent keyword fallback logic.

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **AI Logic**: Vercel AI SDK (RSC version)
- **Data Viz**: Recharts 3.x
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
If you have an OpenAI API key, add it to `.env.local`. If not, the dashboard will run in **Mock Mode**.
```bash
OPENAI_API_KEY=your_sk_...
```

### 3. Launch the Dashboard
```bash
npm run dev
```

## 🧠 Example Prompts
- *"How are we doing this month?"*
- *"Show me recent transactions"*
- *"Analyze our sales performance"*

---

### ⚡ Powered by [CLAYSYSTEMS](https://claysystems-web.onrender.com/)
*Building the future of Agentic Interfaces and Generative Experiences.*
