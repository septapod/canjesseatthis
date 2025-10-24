import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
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
