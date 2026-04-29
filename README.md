<p align="center">
  <img src="attached_assets/jesschef_1761372271905.png" alt="Jess in a chef hat, ready to eat!" width="200" />
</p>

<h1 align="center">Can Jess Eat This?</h1>

<p align="center">
  A food safety checker built with love for Jess — and designed so that <em>anyone</em> who cares about her can use it, no tech skills required.
</p>

<p align="center">
  <a href="#what-is-this">What Is This?</a> &bull;
  <a href="#jesss-allergies--dietary-needs">Jess's Allergies</a> &bull;
  <a href="#how-to-use-it">How To Use It</a> &bull;
  <a href="#for-developers">For Developers</a> &bull;
  <a href="#license">License</a>
</p>

---

## What Is This?

Jess has a long list of food allergies and dietary restrictions — some of them **life-threatening**. When the people who love her (parents, family, friends) want to feed her, cook for her, or pick something up at the store, it can be stressful to remember what's safe and what isn't.

**Can Jess Eat This?** is a simple web app that answers that question instantly. Type in a food (like "gummy bears" or "salmon"), and the app tells you:

- **YES** (safe!) or **NO** (not safe) — in big, clear text
- **Why** it's safe or not — in plain language
- **Tips** to help you learn the patterns over time
- **Safe alternatives** when the answer is "no" — so you can still find something great

<p align="center">
  <img src="attached_assets/jesshungry_1761348741208.png" alt="Jess holding a fork and knife, ready to eat!" width="180" />
</p>

The app was specifically designed for **older users (70+)** — with extra-large text, high contrast, and zero clutter. No accounts, no passwords, no confusing menus. Just type and tap.

---

## Jess's Allergies & Dietary Needs

### SEVERE ALLERGIES (Life-Threatening)

These foods can cause a **dangerous allergic reaction** and must be completely avoided:

| Allergen | Details |
|----------|---------|
| **Dairy** | The most dangerous one. No milk, cheese, yogurt, butter, cream, whey, or casein — in any amount, in any form. |
| **Walnuts** | Severe allergic reaction. |
| **Mangos** | Severe allergic reaction. |
| **Pineapple** | Severe allergic reaction. |

### Dietary Restrictions

| Restriction | What It Means |
|-------------|---------------|
| **No Gluten** | Jess has celiac disease / gluten sensitivity. No wheat, barley, rye, or malt. |
| **Low Sugar** | Avoid high-sugar foods, candy, desserts, and anything with high-fructose corn syrup. |
| **Ovo-Pescatarian** | No meat — except fish and seafood. Eggs are fine. No gelatin (it comes from beef or pork). |

> **Quick rule of thumb:** If it's a simple whole food (fruit, vegetable, fish, eggs, rice), it's *probably* fine. If it's processed, packaged, or from a bakery — check first!

---

## How To Use It

### Food Checker

1. Go to the app
2. Type a food into the search box (e.g., "cheddar cheese" or "grilled salmon")
3. Tap **"Can Jess Eat This?"**
4. Get an instant **YES** or **NO** with a clear explanation

That's it. No sign-up. No settings. Just answers.

### Recipe Finder

The app also has a **Recipe Finder** that generates recipes safe for Jess:

1. Switch to the "Recipe Finder" tab
2. Describe what you're looking for (e.g., "warm comfort meal" or "quick breakfast")
3. Browse 3-4 recipe options — all guaranteed safe for Jess
4. Tap a recipe for full ingredients, step-by-step instructions, and a grocery list

### When Would I Use This?

- **At the grocery store** — quickly check if a product is safe before buying it
- **At a restaurant** — look up a menu item before ordering
- **Planning a meal** — find recipes that are safe and delicious
- **Learning** — over time, you'll start to recognize the patterns yourself

---

## For Developers

This section is for anyone who wants to run, modify, or contribute to the project.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, TypeScript, Tailwind CSS, Shadcn UI |
| Backend | Express.js, Node.js |
| AI | Anthropic Claude (Haiku 4.5) |
| Database | PostgreSQL with Drizzle ORM |
| State | TanStack Query (React Query) |
| Routing | Wouter |
| Build | Vite + esbuild |

### Prerequisites

- Node.js 18+
- PostgreSQL database
- [Anthropic API key](https://console.anthropic.com/)

### Setup

1. **Clone the repo:**
   ```bash
   git clone https://github.com/septapod/canjesseatthis.git
   cd canjesseatthis
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the project root:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key
   DATABASE_URL=your_postgres_connection_string
   ```

4. **Set up the database:**
   ```bash
   npm run db:push
   ```

5. **Start the dev server:**
   ```bash
   npm run dev
   ```

   The app runs at `http://localhost:5000`.

### Scripts

| Command | What It Does |
|---------|-------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build for production (frontend + backend) |
| `npm run start` | Run the production build |
| `npm run check` | Type-check TypeScript |
| `npm run db:push` | Push database schema changes |

### Project Structure

```
client/                 React frontend
  src/
    pages/
      home.tsx          Food checker page
      recipes.tsx       Recipe finder page
    components/ui/      Shadcn UI components
    lib/                Query client & utilities
server/                 Express backend
  routes.ts             API endpoints
  anthropic.ts          Food checker AI logic
  recipe-generator.ts   Recipe generation AI logic
  storage.ts            Database layer (Drizzle ORM)
  db.ts                 Database connection
shared/
  schema.ts             Shared types & database schema
```

### API Endpoints

#### Food Checker

- `POST /api/check-food` — Check if a food is safe for Jess
  ```json
  { "foodName": "gummy bears" }
  ```
  Returns `isSafe`, `explanation`, and `educationalTips`.

- `GET /api/food-checks` — Recent check history
- `DELETE /api/food-checks/:id` — Delete a check

#### Recipe Finder

- `POST /api/generate-recipes` — Generate safe recipe options
- `POST /api/get-recipe-details` — Get full recipe with ingredients and instructions
- `GET /api/recipes` — Recipe history
- `DELETE /api/recipes/:id` — Delete a recipe

---

## Design Philosophy

This app was built for people who might not be comfortable with technology — specifically parents and family members aged 70+. Every design choice reflects that:

- **Extra-large text** — 2-3x bigger than a typical website
- **High contrast** — easy to read in any lighting
- **One-column layout** — no confusing sidebars or multi-panel views
- **Minimal clicks** — type, tap, done
- **No accounts or passwords** — just open it and use it
- **Educational** — each check teaches you something, so you get more confident over time

---

## Contributing

Contributions are welcome! If you'd like to improve the app, fix a bug, or add a feature, feel free to open an issue or submit a pull request.

Please keep the **accessibility-first** philosophy in mind — any changes should maintain (or improve) the experience for non-technical, older users.

---

## License

This project is licensed under the **Creative Commons Attribution-NonCommercial 4.0 International License** (CC BY-NC 4.0).

**In plain language, this means you can:**
- View, copy, and share this code freely
- Modify it and build on it for personal or educational use
- Fork it to make your own version for a loved one with dietary restrictions

**As long as you:**
- Give credit to this project (attribution)
- Don't use it to make money (non-commercial)

Read the full license: [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) | [LICENSE file](./LICENSE)

---

<p align="center">
  Made with love for Jess — by the people who want to keep her safe and well-fed.
</p>
