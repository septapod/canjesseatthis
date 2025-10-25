import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const foodChecks = pgTable("food_checks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  foodName: text("food_name").notNull(),
  isSafe: boolean("is_safe").notNull(),
  explanation: text("explanation").notNull(),
  educationalTips: text("educational_tips").array(),
  checkedAt: timestamp("checked_at").defaultNow().notNull(),
});

export const insertFoodCheckSchema = createInsertSchema(foodChecks).omit({
  id: true,
  checkedAt: true,
});

export type InsertFoodCheck = z.infer<typeof insertFoodCheckSchema>;
export type FoodCheck = typeof foodChecks.$inferSelect;

export const checkFoodRequestSchema = z.object({
  foodName: z.string().min(1, "Please enter a food name"),
});

export type CheckFoodRequest = z.infer<typeof checkFoodRequestSchema>;

export interface CheckFoodResponse {
  isSafe: boolean;
  explanation: string;
  educationalTips: string[];
}

export const favorites = pgTable("favorites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  foodName: text("food_name").notNull().unique(),
  addedAt: timestamp("added_at").defaultNow().notNull(),
});

export const insertFavoriteSchema = createInsertSchema(favorites).omit({
  id: true,
  addedAt: true,
});

export type InsertFavorite = z.infer<typeof insertFavoriteSchema>;
export type Favorite = typeof favorites.$inferSelect;

export const recipes = pgTable("recipes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  criteria: text("criteria").notNull(),
  recipeName: text("recipe_name").notNull(),
  description: text("description").notNull(),
  ingredients: jsonb("ingredients").notNull().$type<Array<{ item: string; amount: string }>>(),
  instructions: text("instructions").array().notNull(),
  groceryList: jsonb("grocery_list").notNull().$type<Array<{ category: string; items: string[] }>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertRecipeSchema = createInsertSchema(recipes).omit({
  id: true,
  createdAt: true,
});

export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type Recipe = typeof recipes.$inferSelect;

export const generateRecipesRequestSchema = z.object({
  criteria: z.string().min(1, "Please enter what kind of recipe you're looking for"),
  adjustment: z.string().optional(),
});

export type GenerateRecipesRequest = z.infer<typeof generateRecipesRequestSchema>;

export interface RecipeOption {
  name: string;
  description: string;
  whySafe: string;
}

export interface GenerateRecipesResponse {
  unsafeIngredientWarning: string | null;
  options: RecipeOption[];
}

export interface RecipeDetails {
  name: string;
  description: string;
  ingredients: Array<{ item: string; amount: string }>;
  instructions: string[];
  groceryList: Array<{ category: string; items: string[] }>;
}

export const getRecipeDetailsRequestSchema = z.object({
  criteria: z.string().min(1),
  selectedRecipeName: z.string().min(1),
  selectedRecipeDescription: z.string().min(1),
});

export type GetRecipeDetailsRequest = z.infer<typeof getRecipeDetailsRequestSchema>;
