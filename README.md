# Can Jess Eat This?

A simple, senior-friendly food checker app designed for folks who love Jess to quickly determine if foods are safe for Jess to eat.

## Overview

This web application uses AI to analyze food items against Jess's dietary restrictions and provides clear YES/NO answers with educational insights. It's specifically designed for older users (70+) with large text, high contrast, and simple navigation.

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

## Features

✅ **Large Search Input** - Extra-large text input optimized for older users  
✅ **AI-Powered Analysis** - Uses Claude 3.5 Haiku to check foods against all dietary restrictions  
✅ **Clear Visual Feedback** - Large YES/NO indicators with color coding (green/red)  
✅ **Tips and Alternatives** - Provides educational insights and suggests safe alternatives to turn "no" into "yes"  
✅ **Search History** - Shows recent checks with persistent database storage  
✅ **Accessibility** - High contrast, large fonts, simple navigation  

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **AI**: Anthropic Claude (3.5 Haiku model)
- **Database**: PostgreSQL with Drizzle ORM
- **State Management**: TanStack Query

## Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Anthropic API key

## Environment Variables

Create a `.env` file with the following:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
DATABASE_URL=your_postgres_connection_string
SESSION_SECRET=your_random_session_secret
```

## Installation

```bash
# Install dependencies
npm install

# Push database schema
npm run db:push

# Start development server
npm run dev
```

The app will be available at `http://localhost:5000`

## Project Structure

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
│   ├── storage.ts                # Database storage layer
│   ├── anthropic.ts              # AI integration
│   └── db.ts                     # Database connection
├── shared/
│   └── schema.ts                 # Shared types and schemas
└── replit.md                     # Project documentation
```

## API Endpoints

### `POST /api/check-food`
Analyzes a food item against Jess's dietary restrictions using Claude AI.

**Request Body:**
```json
{
  "foodName": "gummy bears"
}
```

**Response:**
```json
{
  "isSafe": false,
  "explanation": "Gummy bears are unsafe for Jess because they contain gelatin (made from beef or pork) and are very high in sugar...",
  "educationalTips": [
    "Gelatin is found in many gummy candies and marshmallows",
    "Most candy is high in sugar and should be avoided",
    "Look for plant-based alternatives like agar-agar"
  ]
}
```

### `GET /api/food-checks`
Retrieves recent food check history from the database.

**Response:**
```json
[
  {
    "id": "uuid",
    "foodName": "salmon",
    "isSafe": true,
    "explanation": "...",
    "educationalTips": ["..."],
    "checkedAt": "2025-10-24T19:30:00.000Z"
  }
]
```

## Design Philosophy

- **Simplicity First**: Minimal clicks, clear actions, no confusion
- **Large & Readable**: Text sizes 2-3x larger than typical web apps
- **High Contrast**: Excellent visibility for older users
- **Immediate Feedback**: Fast responses with clear loading states
- **Educational**: Each check teaches patterns to build intuition

## Use Cases

- **Grocery Shopping**: Quickly check if products are safe
- **Restaurant Dining**: Verify menu items on the spot
- **Meal Planning**: Reference safe foods from history
- **Learning Tool**: Build intuition about dietary restrictions

## Recent Updates

- Enhanced AI prompt to correctly identify gelatin (from beef/pork) as non-pescatarian
- Strengthened detection of high-sugar foods like candy and desserts
- Migrated to PostgreSQL for persistent data storage
- Bug fix: Gummy bears now correctly identified as UNSAFE

## License

MIT

## Support

For questions or issues, please open an issue on GitHub.
