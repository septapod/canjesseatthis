import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeFoodForJess } from "./anthropic";
import { generateRecipeOptions, getRecipeDetails } from "./recipe-generator";
import { checkFoodRequestSchema, insertFavoriteSchema, generateRecipesRequestSchema, getRecipeDetailsRequestSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/check-food", async (req, res) => {
    try {
      const validation = checkFoodRequestSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: validation.error.errors 
        });
      }

      const { foodName } = validation.data;

      const result = await analyzeFoodForJess(foodName);

      await storage.createFoodCheck({
        foodName,
        isSafe: result.isSafe,
        explanation: result.explanation,
        educationalTips: result.educationalTips,
      });

      res.json(result);
    } catch (error) {
      console.error("Error checking food:", error);
      res.status(500).json({ 
        error: "Failed to check food. Please try again." 
      });
    }
  });

  app.get("/api/food-checks", async (req, res) => {
    try {
      const checks = await storage.getFoodChecks();
      res.json(checks);
    } catch (error) {
      console.error("Error fetching food checks:", error);
      res.status(500).json({ 
        error: "Failed to fetch food check history." 
      });
    }
  });

  app.delete("/api/food-checks/:id", async (req, res) => {
    try {
      await storage.deleteFoodCheck(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting food check:", error);
      res.status(500).json({ 
        error: "Failed to delete food check." 
      });
    }
  });

  app.post("/api/favorites", async (req, res) => {
    try {
      const validation = insertFavoriteSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: validation.error.errors 
        });
      }

      const existing = await storage.getFavoriteByName(validation.data.foodName);
      if (existing) {
        return res.status(409).json({ 
          error: "This food is already in your favorites." 
        });
      }

      const favorite = await storage.createFavorite(validation.data);
      res.json(favorite);
    } catch (error) {
      console.error("Error adding favorite:", error);
      res.status(500).json({ 
        error: "Failed to add favorite. Please try again." 
      });
    }
  });

  app.get("/api/favorites", async (req, res) => {
    try {
      const favs = await storage.getFavorites();
      res.json(favs);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ 
        error: "Failed to fetch favorites." 
      });
    }
  });

  app.delete("/api/favorites/:id", async (req, res) => {
    try {
      await storage.deleteFavorite(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting favorite:", error);
      res.status(500).json({ 
        error: "Failed to delete favorite. Please try again." 
      });
    }
  });

  app.post("/api/generate-recipes", async (req, res) => {
    try {
      const validation = generateRecipesRequestSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: validation.error.errors 
        });
      }

      const { criteria, adjustment } = validation.data;
      const result = await generateRecipeOptions(criteria, adjustment);
      
      res.json(result);
    } catch (error) {
      console.error("Error generating recipes:", error);
      res.status(500).json({ 
        error: "Failed to generate recipes. Please try again." 
      });
    }
  });

  app.post("/api/get-recipe-details", async (req, res) => {
    try {
      const validation = getRecipeDetailsRequestSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Invalid request", 
          details: validation.error.errors 
        });
      }

      const { criteria, selectedRecipeName, selectedRecipeDescription } = validation.data;
      const details = await getRecipeDetails(criteria, selectedRecipeName, selectedRecipeDescription);

      await storage.createRecipe({
        criteria,
        recipeName: details.name,
        description: details.description,
        ingredients: details.ingredients,
        instructions: details.instructions,
        groceryList: details.groceryList,
      });

      res.json(details);
    } catch (error) {
      console.error("Error getting recipe details:", error);
      res.status(500).json({ 
        error: "Failed to get recipe details. Please try again." 
      });
    }
  });

  app.get("/api/recipes", async (req, res) => {
    try {
      const recipes = await storage.getRecipes();
      res.json(recipes);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      res.status(500).json({ 
        error: "Failed to fetch recipe history." 
      });
    }
  });

  app.delete("/api/recipes/:id", async (req, res) => {
    try {
      await storage.deleteRecipe(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting recipe:", error);
      res.status(500).json({ 
        error: "Failed to delete recipe." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
