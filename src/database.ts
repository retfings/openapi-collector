import fs from 'fs';
import path from 'path';
import { API, SearchOptions } from './types.js';

export class Database {
  private apis: API[] = [];
  private dbPath: string;

  constructor(dbPath: string) {
    this.dbPath = dbPath;
    this.load();
  }

  private load(): void {
    try {
      if (fs.existsSync(this.dbPath)) {
        const data = fs.readFileSync(this.dbPath, 'utf-8');
        this.apis = JSON.parse(data);
      }
    } catch (error) {
      console.error('Failed to load database:', error);
      this.apis = [];
    }
  }

  private save(): void {
    try {
      const dir = path.dirname(this.dbPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.dbPath, JSON.stringify(this.apis, null, 2));
    } catch (error) {
      console.error('Failed to save database:', error);
    }
  }

  add(api: API): void {
    if (this.apis.find(a => a.id === api.id)) {
      throw new Error(`API with id ${api.id} already exists`);
    }
    this.apis.push(api);
    this.save();
  }

  update(id: string, updates: Partial<API>): boolean {
    const index = this.apis.findIndex(a => a.id === id);
    if (index === -1) return false;
    this.apis[index] = { ...this.apis[index], ...updates, updatedAt: new Date().toISOString() };
    this.save();
    return true;
  }

  delete(id: string): boolean {
    const index = this.apis.findIndex(a => a.id === id);
    if (index === -1) return false;
    this.apis.splice(index, 1);
    this.save();
    return true;
  }

  getById(id: string): API | undefined {
    return this.apis.find(a => a.id === id);
  }

  getAll(): API[] {
    return [...this.apis];
  }

  search(options: SearchOptions): API[] {
    return this.apis.filter(api => {
      if (options.query) {
        const query = options.query.toLowerCase();
        const matchQuery =
          api.name.toLowerCase().includes(query) ||
          api.description.toLowerCase().includes(query) ||
          api.tags.some(t => t.toLowerCase().includes(query));
        if (!matchQuery) return false;
      }
      if (options.category && api.category !== options.category) return false;
      if (options.country && api.country !== options.country) return false;
      if (options.auth && api.auth !== options.auth) return false;
      if (options.pricing && api.pricing !== options.pricing) return false;
      if (options.tags?.length) {
        const hasTag = options.tags.some(t => api.tags.includes(t));
        if (!hasTag) return false;
      }
      return true;
    });
  }

  getCount(): number {
    return this.apis.length;
  }

  getCategories(): string[] {
    return [...new Set(this.apis.map(a => a.category))];
  }

  getCountries(): string[] {
    return [...new Set(this.apis.map(a => a.country))];
  }

  import(apis: API[], merge = false): number {
    let count = 0;
    for (const api of apis) {
      if (!merge || !this.apis.find(a => a.id === api.id)) {
        this.apis.push(api);
        count++;
      }
    }
    this.save();
    return count;
  }

  export(): API[] {
    return [...this.apis];
  }
}
