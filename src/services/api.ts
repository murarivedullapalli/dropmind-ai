/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, SavedItem } from '../types';

const getAuthToken = () => localStorage.getItem('dropmind_auth_token');
const setAuthToken = (token: string) => localStorage.setItem('dropmind_auth_token', token);
const clearAuthToken = () => localStorage.removeItem('dropmind_auth_token');

export class ApiService {
  private static getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };
    const token = getAuthToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  // Auth Operations
  static async register(payload: any): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to register account.');
    setAuthToken(data.token);
    return data;
  }

  static async login(payload: any): Promise<{ user: User; token: string }> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Invalid email or password.');
    setAuthToken(data.token);
    return data;
  }

  static async getMe(): Promise<{ user: User } | null> {
    const token = getAuthToken();
    if (!token) return null;
    try {
      const res = await fetch('/api/auth/me', {
        headers: this.getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) {
        clearAuthToken();
        return null;
      }
      return data;
    } catch (e) {
      return null;
    }
  }

  static async updateProfile(payload: any): Promise<{ user: User }> {
    const res = await fetch('/api/auth/profile', {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to update profile.');
    return data;
  }

  static logout() {
    clearAuthToken();
  }

  static isLoggedIn(): boolean {
    return !!getAuthToken();
  }

  // Saved Items Operations
  static async getSavedItems(): Promise<SavedItem[]> {
    const res = await fetch('/api/user/saved', {
      headers: this.getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) return [];
    return data.savedItems || [];
  }

  static async saveItem(payload: { type: string; title: string; subtitle?: string; itemData: any }): Promise<SavedItem> {
    const res = await fetch('/api/user/saved', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save item.');
    return data.savedItem;
  }

  static async unsaveItem(id: string): Promise<boolean> {
    const res = await fetch(`/api/user/saved/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    const data = await res.json();
    return !!data.success;
  }

  // Gemini AI Engine Calls
  static async analyzeProduct(payload: {
    productName: string;
    category: string;
    targetCountry?: string;
    budget?: string;
    marketplace?: string;
    shipping?: string;
  }): Promise<any> {
    const res = await fetch('/api/gemini/analyze-product', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'AI Product Analysis failed.');
    return data.report;
  }

  static async optimizePricing(payload: {
    cost: number;
    shipping: number;
    marketing: number;
    targetProfit: number;
  }): Promise<any> {
    const res = await fetch('/api/gemini/optimize-pricing', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'AI Pricing Optimization failed.');
    return data.pricing;
  }

  static async analyzeCompetitors(payload: {
    productName: string;
    competitorUrl?: string;
    competitorPrice?: number;
  }): Promise<any> {
    const res = await fetch('/api/gemini/analyze-competitors', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'AI Competitor Scanning failed.');
    return data.analysis;
  }

  static async generateMarketingContent(payload: {
    productName: string;
    category?: string;
    keywords?: string;
    targetAudience?: string;
    contentType: string;
  }): Promise<any> {
    const res = await fetch('/api/gemini/marketing', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'AI Marketing Content generation failed.');
    return data.content;
  }

  static async askAI(messages: { role: 'user' | 'model'; text: string }[]): Promise<string> {
    const res = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ messages }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'AI Chatbot is offline.');
    return data.text;
  }
}
