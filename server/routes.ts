import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWatchlistItemSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

const DEFAULT_USER_ID = "default_user"; // Simple single-user system for now

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get user's watchlist
  app.get("/api/watchlist", async (req, res) => {
    try {
      const items = await storage.getWatchlist(DEFAULT_USER_ID);
      res.json(items);
    } catch (error) {
      console.error("Error fetching watchlist:", error);
      res.status(500).json({ error: "Failed to fetch watchlist" });
    }
  });

  // Add item to watchlist
  app.post("/api/watchlist", async (req, res) => {
    try {
      const validatedData = insertWatchlistItemSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID,
      });
      
      // Check if already in watchlist
      const exists = await storage.isInWatchlist(DEFAULT_USER_ID, validatedData.contentId);
      if (exists) {
        return res.status(409).json({ error: "Item already in watchlist" });
      }

      const item = await storage.addToWatchlist(validatedData);
      res.status(201).json(item);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ error: validationError.message });
      }
      console.error("Error adding to watchlist:", error);
      res.status(500).json({ error: "Failed to add to watchlist" });
    }
  });

  // Remove item from watchlist
  app.delete("/api/watchlist/:contentId", async (req, res) => {
    try {
      const { contentId } = req.params;
      await storage.removeFromWatchlist(DEFAULT_USER_ID, contentId);
      res.status(204).send();
    } catch (error) {
      console.error("Error removing from watchlist:", error);
      res.status(500).json({ error: "Failed to remove from watchlist" });
    }
  });

  return httpServer;
}
