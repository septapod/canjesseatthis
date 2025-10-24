import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeFoodForJess } from "./anthropic";
import { checkFoodRequestSchema } from "@shared/schema";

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

  const httpServer = createServer(app);

  return httpServer;
}
