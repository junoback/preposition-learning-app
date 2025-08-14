import { PrepositionData, PrepositionType } from '../types';

class DataLoader {
  private cache = new Map<string, any>();

  async loadPrepositionData(preposition: PrepositionType): Promise<PrepositionData> {
    const cacheKey = `preposition_${preposition}`;
    
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const response = await fetch(`/data/prepositions/${preposition}_examples.json`);
      if (!response.ok) {
        throw new Error(`Failed to load data for preposition: ${preposition}`);
      }
      
      const data = await response.json();
      this.cache.set(cacheKey, data);
      return data;
    } catch (error) {
      console.error(`Error loading preposition data for ${preposition}:`, error);
      throw error;
    }
  }

  async loadAllPrepositions(): Promise<PrepositionData[]> {
    const prepositions: PrepositionType[] = ['in', 'on', 'at', 'with', 'for', 'by'];
    const promises = prepositions.map(prep => this.loadPrepositionData(prep));
    
    try {
      return await Promise.all(promises);
    } catch (error) {
      console.error('Error loading all preposition data:', error);
      throw error;
    }
  }

  clearCache() {
    this.cache.clear();
  }
}

export const dataLoader = new DataLoader();