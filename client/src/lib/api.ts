import type { WatchlistItem } from "@shared/schema";

const API_BASE = "/api";

export const watchlistApi = {
  async getAll(): Promise<WatchlistItem[]> {
    const response = await fetch(`${API_BASE}/watchlist`);
    if (!response.ok) throw new Error("Failed to fetch watchlist");
    return response.json();
  },

  async add(contentId: string): Promise<WatchlistItem> {
    const response = await fetch(`${API_BASE}/watchlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contentId }),
    });
    if (!response.ok) {
      if (response.status === 409) {
        throw new Error("Item already in watchlist");
      }
      throw new Error("Failed to add to watchlist");
    }
    return response.json();
  },

  async remove(contentId: string): Promise<void> {
    const response = await fetch(`${API_BASE}/watchlist/${contentId}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to remove from watchlist");
  },
};
