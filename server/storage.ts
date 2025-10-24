import { type FoodCheck, type InsertFoodCheck } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createFoodCheck(check: InsertFoodCheck): Promise<FoodCheck>;
  getFoodChecks(): Promise<FoodCheck[]>;
}

export class MemStorage implements IStorage {
  private foodChecks: Map<string, FoodCheck>;

  constructor() {
    this.foodChecks = new Map();
  }

  async createFoodCheck(insertCheck: InsertFoodCheck): Promise<FoodCheck> {
    const id = randomUUID();
    const foodCheck: FoodCheck = {
      ...insertCheck,
      id,
      checkedAt: new Date(),
      educationalTips: insertCheck.educationalTips || null,
    };
    this.foodChecks.set(id, foodCheck);
    return foodCheck;
  }

  async getFoodChecks(): Promise<FoodCheck[]> {
    return Array.from(this.foodChecks.values())
      .sort((a, b) => b.checkedAt.getTime() - a.checkedAt.getTime());
  }
}

export const storage = new MemStorage();
