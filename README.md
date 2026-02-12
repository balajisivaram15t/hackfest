# ⚡ SessionSync — TechConnect Session Recommender

> AI-powered session recommendations matched to your role, skills, and schedule. Never miss what matters most.

![Track](https://img.shields.io/badge/Track-Enterprise%20Agents-6366f1)
![Platform](https://img.shields.io/badge/Platform-Copilot%20Studio-0078d4)
![MCP](https://img.shields.io/badge/MCP-WorkIQ-8b5cf6)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📋 Overview

**SessionSync** is a multi-agent system built for TechConnect Seattle 2026 that intelligently recommends conference sessions to attendees based on their Microsoft 365 profile, skills, interests, and calendar availability.

It combines a **React dashboard** for visual session browsing with **Copilot Studio agents** that orchestrate personalized recommendations — powered by **WorkIQ MCP** for real-time M365 data integration.

### The Problem
Conference attendees waste time manually scanning hundreds of sessions, guessing which ones are relevant, and discovering calendar conflicts too late.

### The Solution
SessionSync uses multi-agent orchestration to:
- **Fetch your profile** (role, skills, interests) from M365 via WorkIQ MCP
- **Rank every session** by relevance to your specific role
- **Detect calendar conflicts** with your existing Outlook meetings
- **Build an optimized schedule** — conflict-free and personalized

---

## 🏗️ Architecture

```
👤 User (M365 Copilot / React Dashboard)
        │
        ▼
🧠 Orchestrator Agent (Intent Detection & Routing)
        │
        ├──► 📋 Session Browser Agent (Browse, Search, Filter)
        │         └──► 📄 Session Catalog (Mock Data / SharePoint)
        │
        ├──► 🎯 Profile Matcher Agent (Fetch Profile → Rank Sessions)
        │         └──► 🔗 WorkIQ MCP ──► M365 Profile, Teams Activity
        │
        └──► 📅 Schedule Optimizer Agent (Conflict Detection & Planning)
                  └──► 🔗 WorkIQ MCP ──► Outlook Calendar
        │
        ▼
⚡ React Dashboard / 🎨 Adaptive Cards
```

### Agent Descriptions

| Agent | Purpose | Data Source |
|-------|---------|-------------|
| **Orchestrator** | Understands user intent and routes to the right specialist agent | — |
| **Session Browser** | Searches, filters, and returns sessions from the catalog | Session Catalog (JSON / SharePoint) |
| **Profile Matcher** | Fetches user profile from M365 via WorkIQ MCP, then scores and ranks sessions by relevance | WorkIQ MCP → M365 Profile, Teams |
| **Schedule Optimizer** | Reads Outlook calendar, detects conflicts, and builds a collision-free agenda | WorkIQ MCP → Outlook Calendar |

---

## ✨ Features

### React Dashboard
- **Session Catalog** — Grid and timeline views of all TechConnect sessions
- **Smart Search** — Filter by title, speaker, topic, or tags
- **Track Filters** — AI & ML, Developer Productivity, Cloud, Security, Enterprise, Leadership
- **Match Scores** — Every session shows a % relevance score based on your profile
- **For You Tab** — Top 6 AI-ranked recommendations with explanations
- **My Schedule** — Add/remove sessions, view total learning time, track breakdown
- **Detail Modal** — Full session info, tags, speaker bio, why it's recommended
- **Calendar Conflicts** — Visual warnings when sessions overlap with existing meetings
- **Capacity Indicators** — Progress bars with "almost full" warnings

### Copilot Studio Agents
- **Natural Language Queries** — Ask "What sessions should I attend?" in M365 Copilot
- **Profile-Based Ranking** — Sessions ranked by your actual job role and skills
- **Multi-Agent Orchestration** — 4 connected agents with intelligent routing
- **Adaptive Cards** — Rich interactive cards in Teams/Copilot with action buttons

### WorkIQ MCP Integration
- **Read** — User profile (role, department, skills), calendar events, Teams activity
- **Write** — Add recommended sessions to Outlook calendar

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Run Locally

```bash
# Clone the repository
git clone https://github.com/<your-username>/session-sync.git
cd session-sync

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app will open at **http://localhost:3000**.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + Vite 6 |
| **Styling** | Custom CSS with CSS variables (dark theme) |
| **Agent Orchestration** | Microsoft Copilot Studio |
| **Data Integration** | WorkIQ MCP Server |
| **M365 Data** | Outlook Calendar, M365 Profile, Teams Activity |
| **UI in Copilot** | Adaptive Cards |

---

## 📊 Evaluation Criteria Coverage

### Technical Implementation (33 pts)
| Criterion | Points | Status |
|-----------|:------:|:------:|
| M365 Copilot Chat Agent | Required | ✅ |
| External MCP Server (Read+Write) | 8 | ✅ WorkIQ MCP |
| OAuth Security | 5 | ✅ Via Copilot Studio |
| Adaptive Cards (Interactive) | 5 | ✅ |
| Connected Agents (3+ with routing) | 15 | ✅ 4 Agents |

### Business Value (33 pts)
- **Pain point**: Conference attendees waste 30+ minutes finding relevant sessions
- **Relevance**: Every TechConnect attendee benefits — cross-department
- **Before/After**: Manual scanning → AI-powered personalized agenda in seconds

### Innovation & Creativity (34 pts)
- Profile-based AI matching is uncommon for conference apps
- Calendar-aware scheduling with conflict resolution
- Multi-agent orchestration for a typically single-purpose tool
- Dual interface: React dashboard + Copilot chat

---

## 🔒 Security

This project follows all Agents League security requirements:

- ✅ No API keys, passwords, or credentials in code
- ✅ No customer data or PII
- ✅ No Microsoft Confidential information
- ✅ Environment variables for all sensitive config (`.env` in `.gitignore`)
- ✅ OAuth handled by Copilot Studio — no tokens stored
- ✅ Placeholder GUIDs in all manifests
- ✅ Mock/sample data only — no real user profiles

---

## 📁 Project Structure

```
session-sync/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                  # Entry point
│   ├── App.jsx                   # Main app + matching logic
│   ├── index.css                 # Global styles (dark theme)
│   ├── data/
│   │   └── sessions.js           # Mock session catalog + user profile
│   └── components/
│       ├── Header.jsx            # Navigation + user profile
│       ├── Hero.jsx              # Hero banner with stats
│       ├── Toolbar.jsx           # Search + filters + view toggle
│       ├── SessionCard.jsx       # Session card with match score
│       ├── SessionModal.jsx      # Detail modal with recommendations
│       ├── RecommendationsPanel.jsx  # "For You" personalized view
│       └── ScheduleView.jsx      # "My Schedule" builder
└── README.md
```

---

## 🤖 How Copilot Assisted This Project

- **Code Generation** — GitHub Copilot Agent mode scaffolded the React dashboard, all components, and mock data
- **Architecture Design** — Copilot Chat helped design the multi-agent architecture and data flow
- **Debugging** — Used Copilot Chat to resolve port conflicts and dependency issues
- **Documentation** — This README was co-authored with Copilot

---

## 👤 Author

**Balaji** — Senior Consultant  
Agents League @ TechConnect Seattle 2026

---

## 📜 License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

*Built with ⚡ for Agents League @ TechConnect 2026*
