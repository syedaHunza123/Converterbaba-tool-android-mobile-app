import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ConversionHistory {
  id: string;
  toolId: string;
  toolName: string;
  fileName: string;
  timestamp: number;
  success: boolean;
}

export interface FavoriteTool {
  toolId: string;
  addedAt: number;
}

const HISTORY_KEY = 'converter_history';
const FAVORITES_KEY = 'favorite_tools';
const MAX_HISTORY = 50;

export class StorageService {
  /**
   * Add a conversion to history
   */
  static async addToHistory(
    toolId: string,
    toolName: string,
    fileName: string,
    success: boolean
  ): Promise<void> {
    try {
      const history = await this.getHistory();
      const newEntry: ConversionHistory = {
        id: `${Date.now()}-${Math.random()}`,
        toolId,
        toolName,
        fileName,
        timestamp: Date.now(),
        success,
      };

      // Add new entry to the beginning
      const updated = [newEntry, ...history].slice(0, MAX_HISTORY);
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to add to history:', error);
    }
  }

  /**
   * Get conversion history
   */
  static async getHistory(): Promise<ConversionHistory[]> {
    try {
      const data = await AsyncStorage.getItem(HISTORY_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get history:', error);
      return [];
    }
  }

  /**
   * Clear conversion history
   */
  static async clearHistory(): Promise<void> {
    try {
      await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (error) {
      console.error('Failed to clear history:', error);
    }
  }

  /**
   * Delete a specific history entry
   */
  static async deleteHistoryEntry(id: string): Promise<void> {
    try {
      const history = await this.getHistory();
      const updated = history.filter(entry => entry.id !== id);
      await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to delete history entry:', error);
    }
  }

  /**
   * Add tool to favorites
   */
  static async addFavorite(toolId: string): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      if (!favorites.find(fav => fav.toolId === toolId)) {
        const newFavorite: FavoriteTool = {
          toolId,
          addedAt: Date.now(),
        };
        await AsyncStorage.setItem(
          FAVORITES_KEY,
          JSON.stringify([...favorites, newFavorite])
        );
      }
    } catch (error) {
      console.error('Failed to add favorite:', error);
    }
  }

  /**
   * Remove tool from favorites
   */
  static async removeFavorite(toolId: string): Promise<void> {
    try {
      const favorites = await this.getFavorites();
      const updated = favorites.filter(fav => fav.toolId !== toolId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  }

  /**
   * Get all favorite tools
   */
  static async getFavorites(): Promise<FavoriteTool[]> {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get favorites:', error);
      return [];
    }
  }

  /**
   * Check if a tool is favorited
   */
  static async isFavorited(toolId: string): Promise<boolean> {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(fav => fav.toolId === toolId);
    } catch (error) {
      console.error('Failed to check favorite status:', error);
      return false;
    }
  }

  /**
   * Clear all favorites
   */
  static async clearFavorites(): Promise<void> {
    try {
      await AsyncStorage.removeItem(FAVORITES_KEY);
    } catch (error) {
      console.error('Failed to clear favorites:', error);
    }
  }

  /**
   * Get conversion statistics
   */
  static async getStatistics(): Promise<{
    totalConversions: number;
    successfulConversions: number;
    failedConversions: number;
    mostUsedTool: string | null;
  }> {
    try {
      const history = await this.getHistory();
      const totalConversions = history.length;
      const successfulConversions = history.filter(h => h.success).length;
      const failedConversions = totalConversions - successfulConversions;

      // Find most used tool
      const toolUsage: Record<string, number> = {};
      history.forEach(entry => {
        toolUsage[entry.toolId] = (toolUsage[entry.toolId] || 0) + 1;
      });

      const mostUsedTool = Object.entries(toolUsage).sort(
        ([, a], [, b]) => b - a
      )[0]?.[0] || null;

      return {
        totalConversions,
        successfulConversions,
        failedConversions,
        mostUsedTool,
      };
    } catch (error) {
      console.error('Failed to get statistics:', error);
      return {
        totalConversions: 0,
        successfulConversions: 0,
        failedConversions: 0,
        mostUsedTool: null,
      };
    }
  }
}
