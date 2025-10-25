import { type FoodCheck, type InsertFoodCheck, type Favorite, type InsertFavorite, type Recipe, type InsertRecipe, foodChecks, favorites, recipes } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createFoodCheck(check: InsertFoodCheck): Promise<FoodCheck>;
  getFoodChecks(): Promise<FoodCheck[]>;
  deleteFoodCheck(id: string): Promise<void>;
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  getFavorites(): Promise<Favorite[]>;
  deleteFavorite(id: string): Promise<void>;
  getFavoriteByName(foodName: string): Promise<Favorite | undefined>;
  createRecipe(recipe: InsertRecipe): Promise<Recipe>;
  getRecipes(): Promise<Recipe[]>;
  deleteRecipe(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async createFoodCheck(insertCheck: InsertFoodCheck): Promise<FoodCheck> {
    const [foodCheck] = await db
      .insert(foodChecks)
      .values(insertCheck)
      .returning();
    return foodCheck;
  }

  async getFoodChecks(): Promise<FoodCheck[]> {
    return await db
      .select()
      .from(foodChecks)
      .orderBy(desc(foodChecks.checkedAt));
  }

  async deleteFoodCheck(id: string): Promise<void> {
    await db.delete(foodChecks).where(eq(foodChecks.id, id));
  }

  async createFavorite(insertFavorite: InsertFavorite): Promise<Favorite> {
    const [favorite] = await db
      .insert(favorites)
      .values(insertFavorite)
      .returning();
    return favorite;
  }

  async getFavorites(): Promise<Favorite[]> {
    return await db
      .select()
      .from(favorites)
      .orderBy(desc(favorites.addedAt));
  }

  async deleteFavorite(id: string): Promise<void> {
    await db.delete(favorites).where(eq(favorites.id, id));
  }

  async getFavoriteByName(foodName: string): Promise<Favorite | undefined> {
    const [favorite] = await db
      .select()
      .from(favorites)
      .where(eq(favorites.foodName, foodName));
    return favorite || undefined;
  }

  async createRecipe(insertRecipe: InsertRecipe): Promise<Recipe> {
    const [recipe] = await db
      .insert(recipes)
      .values(insertRecipe as any)
      .returning();
    return recipe;
  }

  async getRecipes(): Promise<Recipe[]> {
    return await db
      .select()
      .from(recipes)
      .orderBy(desc(recipes.createdAt));
  }

  async deleteRecipe(id: string): Promise<void> {
    await db.delete(recipes).where(eq(recipes.id, id));
  }
}

export const storage = new DatabaseStorage();
