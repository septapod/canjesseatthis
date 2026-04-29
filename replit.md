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
- **Ovo-Pescatarian**: No meat except fish/seafood, YES to eggs (includes NO gelatin from beef/pork)

## Recent Changes
- **2025-10-25**: Added Recipe Finder feature - generates safe recipe ideas with AI
  * Uses Claude Haiku 4.5 to generate 3-4 recipe options based on user criteria
  * Detects unsafe ingredients and suggests safe alternatives
  * Provides full recipes with ingredients, instructions, and categorized grocery lists
  * Stores recipe history in database for easy access
  * Navigation between Food Checker and Recipe Finder pages
  * Delete functionality for both Food Checker history and Recipe history (3-second hover to reveal delete button)
- **2025-10-24**: Changed "Learn for Next Time" to "Tips and Alternatives" with enhanced AI focus on suggesting safe alternatives
- **2025-10-24**: Initial project setup with schema and frontend components
- Added Anthropic API integration for AI-powered food analysis (Claude Haiku 4.5)
- Created simple, accessible UI optimized for senior users
- **Database Migration**: Migrated from in-memory storage to PostgreSQL with Drizzle ORM for persistent data
- **AI Prompt Enhancement**: Strengthened prompt to correctly identify gelatin (from beef/pork) as non-pescatarian and high-sugar foods as unsafe
- **Bug Fix**: Gummy bears now correctly identified as UNSAFE (gelatin + high sugar)

## Project Architecture

### Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI**: Anthropic Claude (Haiku 4.5 model for cost-effective analysis)
- **Database**: PostgreSQL with Drizzle ORM for persistent storage
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state

### Key Features

#### Food Checker
1. **Large Search Input**: Extra-large text input optimized for older users
2. **AI-Powered Analysis**: Uses Claude to check foods against all dietary restrictions, correctly identifies gelatin and high-sugar foods
3. **Clear Visual Feedback**: Large YES/NO indicators with color coding (green/red)
4. **Tips and Alternatives**: Provides learning insights and suggests safe alternatives to turn "no" into "yes"
5. **Search History**: Shows recent checks for quick reference with persistent database storage
6. **Delete History**: Hover over any food check for 3 seconds to reveal delete button

#### Recipe Finder (NEW)
1. **Flexible Search**: Describe any meal criteria ("breakfast food", "warm comfort meal", "using salmon")
2. **Smart Alternatives**: Detects unsafe ingredients (like chicken) and suggests safe fish alternatives
3. **Recipe Options**: Generates 3-4 delicious recipes that are safe for Jess AND tasty for everyone
4. **Full Details**: Complete recipes with ingredients (measurements), step-by-step instructions, and categorized grocery lists
5. **Recipe History**: Saves generated recipes for easy access later
6. **Delete History**: Hover over any recipe in history for 3 seconds to reveal delete button

#### General
6. **Two-Page Navigation**: Easy toggle between Food Checker and Recipe Finder
7. **Accessibility**: High contrast, large fonts, simple navigation optimized for 70+ year old users

### File Structure
```
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── home.tsx          # Food checker interface
│   │   │   ├── recipes.tsx       # Recipe finder interface (NEW)
│   │   │   └── not-found.tsx     # 404 page
│   │   ├── components/ui/        # Shadcn UI components
│   │   ├── lib/
│   │   │   └── queryClient.ts    # TanStack Query setup
│   │   ├── App.tsx               # Root app with navigation
│   │   └── index.css             # Global styles
│   └── index.html                # HTML entry point
├── server/
│   ├── routes.ts                 # API route definitions
│   ├── storage.ts                # Database storage interface
│   ├── anthropic.ts              # Food checker AI integration
│   ├── recipe-generator.ts       # Recipe generation AI (NEW)
│   └── db.ts                     # Database connection
├── shared/
│   └── schema.ts                 # Shared types and schemas
└── replit.md                     # This file
```

### API Endpoints

#### Food Checker
- `POST /api/check-food`: Analyzes a food item against Jess's dietary restrictions using Claude AI
- `GET /api/food-checks`: Retrieves recent food check history from database
- `DELETE /api/food-checks/:id`: Deletes a food check from history

#### Recipe Finder (NEW)
- `POST /api/generate-recipes`: Generates 3-4 recipe options based on criteria, detects unsafe ingredients
- `POST /api/get-recipe-details`: Returns full recipe with ingredients, instructions, and grocery list
- `GET /api/recipes`: Retrieves recipe history from database
- `DELETE /api/recipes/:id`: Deletes a recipe from history

### Database Schema
- `food_checks`: Stores food safety check results
- `recipes`: Stores generated recipes with full details (JSONB for ingredients and grocery lists)
- `favorites`: (Reserved for future use)

**Deployment Note**: Run `npm run db:push` to create/update database tables from schema definitions in `shared/schema.ts`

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
