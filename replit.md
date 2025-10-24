# Jess's Food Checker

## Overview
A simple, senior-friendly web application designed for folks who love Jess to quickly check if foods are safe for Jess to eat. The app uses AI to analyze food items against Jess's dietary restrictions and provides clear YES/NO answers with educational insights.

## Purpose
Help folks who love Jess (primarily 70-year-old parents) easily determine if grocery store or restaurant foods are suitable for Jess's dietary needs while gradually teaching them to recognize safe vs. unsafe foods.

## Jess's Dietary Restrictions & Allergies

### ⚠️ SEVERE ALLERGIES (LIFE-THREATENING):
- **DAIRY ALLERGY (MOST DANGEROUS)**: Severe, life-threatening allergy to ALL dairy products (milk, cheese, yogurt, butter, cream, whey, casein)
- **Walnuts**: Severe allergic reaction
- **Mangos**: Severe allergic reaction  
- **Pineapple**: Severe allergic reaction

### Dietary Restrictions:
- **No Gluten**: Celiac disease or gluten sensitivity (wheat, barley, rye, malt)
- **Low Sugar**: Must avoid high-sugar foods, candy, desserts, HFCS
- **Pescatarian**: No meat except fish/seafood (includes NO gelatin from beef/pork)

## Recent Changes
- **2025-10-24**: Initial project setup with schema and frontend components
- Added Anthropic API integration for AI-powered food analysis (Claude 3.5 Haiku)
- Created simple, accessible UI optimized for senior users
- **Database Migration**: Migrated from in-memory storage to PostgreSQL with Drizzle ORM for persistent data
- **AI Prompt Enhancement**: Strengthened prompt to correctly identify gelatin (from beef/pork) as non-pescatarian and high-sugar foods as unsafe
- **Bug Fix**: Gummy bears now correctly identified as UNSAFE (gelatin + high sugar)
- Simplified feature set based on user feedback - focused on core functionality

## Project Architecture

### Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI**: Anthropic Claude (3.5 Haiku model for cost-effective analysis)
- **Database**: PostgreSQL with Drizzle ORM for persistent storage
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state

### Key Features
1. **Large Search Input**: Extra-large text input optimized for older users
2. **AI-Powered Analysis**: Uses Claude to check foods against all dietary restrictions, correctly identifies gelatin and high-sugar foods
3. **Clear Visual Feedback**: Large YES/NO indicators with color coding (green/red)
4. **Educational Tips**: Provides learning insights to build intuition
5. **Search History**: Shows recent checks for quick reference with persistent database storage
6. **Accessibility**: High contrast, large fonts, simple navigation

### File Structure
```
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── home.tsx          # Main food checker interface
│   │   │   └── not-found.tsx     # 404 page
│   │   ├── components/ui/        # Shadcn UI components
│   │   ├── lib/
│   │   │   └── queryClient.ts    # TanStack Query setup
│   │   ├── App.tsx               # Root app component
│   │   └── index.css             # Global styles
│   └── index.html                # HTML entry point
├── server/
│   ├── routes.ts                 # API route definitions
│   ├── storage.ts                # In-memory storage interface
│   └── anthropic.ts              # AI integration
├── shared/
│   └── schema.ts                 # Shared types and schemas
└── replit.md                     # This file
```

### API Endpoints
- `POST /api/check-food`: Analyzes a food item against Jess's dietary restrictions using Claude AI
- `GET /api/food-checks`: Retrieves recent food check history from database

## Design Philosophy
- **Simplicity First**: Minimal clicks, clear actions, no confusion
- **Large & Readable**: Text sizes 2-3x larger than typical web apps
- **High Contrast**: Excellent visibility for older users
- **Immediate Feedback**: Fast responses with clear loading states
- **Educational**: Each check teaches patterns to build intuition

## User Preferences
- Target audience: 70+ year old users with limited tech experience
- Primary use case: Quick grocery store/restaurant decision making
- Secondary goal: Gradual education on dietary restrictions
- Must be usable on both mobile phones and tablets/desktops
