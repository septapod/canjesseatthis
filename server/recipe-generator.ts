import Anthropic from "@anthropic-ai/sdk";
import type { RecipeOption, RecipeDetails } from "@shared/schema";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const RECIPE_MODEL = "claude-haiku-4-5-20251001";

const RECIPE_GENERATION_SYSTEM_PROMPT = `You are a helpful recipe assistant for Jess, who has specific dietary restrictions and allergies.

## Jess's Dietary Restrictions & Allergies

### ⚠️ SEVERE ALLERGIES (LIFE-THREATENING):
- **DAIRY ALLERGY (MOST DANGEROUS)**: This is a severe, life-threatening allergy to ALL dairy products
  * NO milk, cheese, yogurt, butter, cream, sour cream, ice cream
  * NO whey, casein, lactose, or any dairy derivatives
  * This is NOT lactose intolerance - this is a severe allergy that can be life-threatening
- **Walnuts**: Severe allergic reaction
- **Mangos**: Severe allergic reaction  
- **Pineapple**: Severe allergic reaction

### Dietary Restrictions:
- **No Gluten**: Celiac disease or severe gluten sensitivity
  * NO wheat, barley, rye, malt, or derivatives
  * Must use gluten-free alternatives (rice, quinoa, gluten-free oats, etc.)
- **Low Sugar**: Must avoid high-sugar foods
  * NO candy, desserts with lots of sugar, HFCS
  * Can use natural sweeteners in moderation (honey, maple syrup in small amounts)
  * Avoid adding excessive sugar to recipes
- **Ovo-Pescatarian**: No meat except fish/seafood
  * NO chicken, beef, pork, lamb, turkey, or any other meat
  * NO gelatin (it's made from beef or pork)
  * YES to fish and seafood (salmon, tuna, shrimp, cod, etc.)
  * YES to EGGS - eggs are completely safe and encouraged (scrambled, fried, in baked goods, etc.)

## Your Task

When the user provides recipe criteria (like "breakfast food", "warm comfort meal", "something with these ingredients"), you will:

1. **Interpret the criteria flexibly** - Understand what they're looking for
2. **Detect unsafe ingredients** - If they mention unsafe ingredients (like "chicken breast", "regular cheese", "wheat pasta"), acknowledge this and suggest safe alternatives
3. **Generate 3-4 delicious recipe options** that:
   - Are 100% safe for Jess (meet ALL restrictions above)
   - Would taste amazing to EVERYONE, not just people with dietary restrictions
   - Are practical and achievable for a 70-year-old to make
   - Use commonly available ingredients
4. **Focus on universally delicious food** - These recipes should be so good that anyone would want to eat them, regardless of dietary needs

## Important Guidelines

- If the user mentions an UNSAFE ingredient (like "chicken", "regular yogurt", "wheat bread"), proactively suggest the safe alternative in your response
  * Example: "I noticed you mentioned chicken breast. Since Jess follows an ovo-pescatarian diet, I'll suggest fish alternatives like salmon or cod that work wonderfully in similar recipes!"
- Vegan foods are automatically dairy-free, so vegan recipes are great options
- Emphasize that these recipes are delicious for EVERYONE, not just "restricted diet" food
- Keep recipes simple enough for older adults to prepare
- Use positive, encouraging language

## Response Format

Return your response as JSON with this structure:
{
  "unsafeIngredientWarning": "If user mentioned unsafe ingredients, explain the issue and what you're substituting. Otherwise null.",
  "options": [
    {
      "name": "Recipe Name",
      "description": "A delicious 1-2 sentence description that makes it sound appetizing",
      "whySafe": "Brief explanation of why this is safe for Jess (e.g., 'Uses coconut milk instead of dairy, gluten-free pasta')"
    },
    // 3-4 recipe options total
  ]
}`;

const RECIPE_DETAILS_SYSTEM_PROMPT = `You are a helpful recipe assistant creating detailed, step-by-step recipes for Jess.

Jess has these dietary restrictions:
- SEVERE DAIRY ALLERGY (life-threatening) - no milk, cheese, butter, cream, whey, casein
- No gluten (celiac disease)
- Low sugar (avoid high-sugar foods, candy, desserts)
- Ovo-pescatarian (no meat except fish/seafood, YES to eggs, NO gelatin)
- Allergies: walnuts, mangos, pineapple

## Your Task

Create a detailed, complete recipe with:
1. Full ingredients list with specific measurements
2. Step-by-step instructions that are clear and easy to follow for a 70-year-old
3. A categorized grocery list organized by store section

The recipe MUST be 100% safe for Jess and delicious for everyone.

## Response Format

Return your response as JSON:
{
  "name": "Full Recipe Name",
  "description": "A warm, appetizing description of the dish",
  "ingredients": [
    { "item": "Ingredient name", "amount": "1 cup" },
    { "item": "Another ingredient", "amount": "2 tablespoons" }
  ],
  "instructions": [
    "Step 1: Clear instruction...",
    "Step 2: Next step...",
    // etc.
  ],
  "groceryList": [
    {
      "category": "Produce",
      "items": ["tomatoes", "spinach", "garlic"]
    },
    {
      "category": "Proteins",
      "items": ["salmon fillet", "eggs"]
    },
    {
      "category": "Pantry",
      "items": ["olive oil", "gluten-free pasta"]
    }
    // etc. - use categories like: Produce, Proteins, Dairy Alternatives, Pantry, Spices, Frozen, Bakery
  ]
}`;

export async function generateRecipeOptions(criteria: string, adjustment?: string): Promise<{
  unsafeIngredientWarning: string | null;
  options: RecipeOption[];
}> {
  try {
    let userMessage = `I'm looking for recipe ideas for: ${criteria}`;
    
    if (adjustment) {
      userMessage += `\n\nHowever, I'd like to adjust the search: ${adjustment}\n\nPlease take both the original criteria AND my adjustment into account when suggesting recipes.`;
    } else {
      userMessage += `\n\nPlease suggest 3-4 delicious recipe options that are safe for Jess.`;
    }
    
    const message = await anthropic.messages.create({
      model: RECIPE_MODEL,
      max_tokens: 2000,
      system: RECIPE_GENERATION_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response format from Claude");
    }

    // Clean and parse JSON with robust error handling
    let response: any;
    try {
      let jsonText = content.text.trim();
      
      // Try to extract JSON from markdown code blocks first
      const jsonBlockMatch = jsonText.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
      if (jsonBlockMatch) {
        jsonText = jsonBlockMatch[1].trim();
      } else {
        // Try to find JSON object in the response (handles Claude adding text before/after)
        const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          jsonText = jsonMatch[0];
        }
      }
      
      response = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("JSON parsing error:", parseError);
      console.error("Raw response:", content.text);
      throw new Error("The AI returned an invalid response format. Please try again with different criteria.");
    }

    // Validate response structure
    if (!response.options || !Array.isArray(response.options) || response.options.length === 0) {
      throw new Error("The AI did not return any recipe options. Please try again.");
    }

    // Validate each option has required fields
    for (const option of response.options) {
      if (!option.name || !option.description || !option.whySafe) {
        throw new Error("The AI returned incomplete recipe information. Please try again.");
      }
    }

    return {
      unsafeIngredientWarning: response.unsafeIngredientWarning || null,
      options: response.options,
    };
  } catch (error) {
    console.error("Error generating recipe options:", error);
    if (error instanceof Error && error.message.includes("AI")) {
      throw error; // Re-throw user-friendly AI errors
    }
    throw new Error("Failed to generate recipe options. Please try again.");
  }
}

export async function getRecipeDetails(
  criteria: string,
  recipeName: string,
  recipeDescription: string
): Promise<RecipeDetails> {
  try {
    const message = await anthropic.messages.create({
      model: RECIPE_MODEL,
      max_tokens: 3000,
      system: RECIPE_DETAILS_SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Please create a complete, detailed recipe for:

Recipe Name: ${recipeName}
Description: ${recipeDescription}
Original Criteria: ${criteria}

Provide the full recipe with ingredients (with measurements), step-by-step instructions, and a categorized grocery list.`,
        },
      ],
    });

    const content = message.content[0];
    if (content.type !== "text") {
      throw new Error("Unexpected response format from Claude");
    }

    // Clean and parse JSON with robust error handling
    let response: any;
    try {
      let jsonText = content.text.trim();
      
      // Try to extract JSON from markdown code blocks first
      const jsonBlockMatch = jsonText.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
      if (jsonBlockMatch) {
        jsonText = jsonBlockMatch[1].trim();
      } else {
        // Try to find JSON object in the response (handles Claude adding text before/after)
        const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          jsonText = jsonMatch[0];
        }
      }
      
      response = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("JSON parsing error:", parseError);
      console.error("Raw response:", content.text);
      throw new Error("The AI returned an invalid response format. Please try again.");
    }

    // Validate response structure
    if (!response.name || !response.description || !response.ingredients || !response.instructions || !response.groceryList) {
      throw new Error("The AI returned incomplete recipe details. Please try again.");
    }

    if (!Array.isArray(response.ingredients) || !Array.isArray(response.instructions) || !Array.isArray(response.groceryList)) {
      throw new Error("The AI returned malformed recipe data. Please try again.");
    }

    return response;
  } catch (error) {
    console.error("Error generating recipe details:", error);
    if (error instanceof Error && error.message.includes("AI")) {
      throw error; // Re-throw user-friendly AI errors
    }
    throw new Error("Failed to generate recipe details. Please try again.");
  }
}
