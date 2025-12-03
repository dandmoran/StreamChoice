import { 
  type User, 
  type InsertUser, 
  type WatchlistItem, 
  type InsertWatchlistItem,
  users,
  watchlistItems
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Watchlist operations
  getWatchlist(userId: string): Promise<WatchlistItem[]>;
  addToWatchlist(item: InsertWatchlistItem): Promise<WatchlistItem>;
  removeFromWatchlist(userId: string, contentId: string): Promise<void>;
  isInWatchlist(userId: string, contentId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getWatchlist(userId: string): Promise<WatchlistItem[]> {
    return db.select()
      .from(watchlistItems)
      .where(eq(watchlistItems.userId, userId))
      .orderBy(watchlistItems.addedAt);
  }

  async addToWatchlist(item: InsertWatchlistItem): Promise<WatchlistItem> {
    const [newItem] = await db.insert(watchlistItems).values(item).returning();
    return newItem;
  }

  async removeFromWatchlist(userId: string, contentId: string): Promise<void> {
    await db.delete(watchlistItems)
      .where(
        and(
          eq(watchlistItems.userId, userId),
          eq(watchlistItems.contentId, contentId)
        )
      );
  }

  async isInWatchlist(userId: string, contentId: string): Promise<boolean> {
    const [item] = await db.select()
      .from(watchlistItems)
      .where(
        and(
          eq(watchlistItems.userId, userId),
          eq(watchlistItems.contentId, contentId)
        )
      );
    return !!item;
  }
}

export const storage = new DatabaseStorage();
