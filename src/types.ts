/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  name: string;
  mobile?: string;
  subscriptionTier: 'free' | 'pro' | 'enterprise';
  notificationPreferences: {
    lowStock: boolean;
    highDemand: boolean;
    priceAlert: boolean;
    weeklyDigest: boolean;
  };
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  price: number;
  shippingTime: number; // in days
  country: string;
  reliability: number; // percentage 0-100
  quality: number; // rating out of 5
  rating: number; // rating out of 5
  returnPolicy: string;
  processingTime: number; // in days
}

export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  cost: number; // product cost from supplier
  price: number; // recommended selling price
  profitMargin: number; // percentage
  rating: number;
  reviewsCount: number;
  trendGrowth: number; // percentage growth e.g. +45%
  searchVolume: number; // monthly search volume
  demandScore: number; // 0-100
  competitionScore: number; // 0-100
  profitabilityScore: number; // 0-100
  riskLevel: 'low' | 'medium' | 'high';
  expectedSales: number; // units per month
  marketSaturation: number; // percentage 0-100
  shippingTime: string;
  suppliers: Supplier[];
  description: string;
  keyFeatures: string[];
  targetAudience: string[];
}

export interface SavedItem {
  id: string;
  userId: string;
  type: 'product' | 'supplier' | 'report' | 'recommendation';
  title: string;
  subtitle: string;
  itemData: any;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface CompetitorData {
  id: string;
  storeName: string;
  price: number;
  rating: number;
  reviewsCount: number;
  estimatedSales: number; // units/month
  storePerformance: 'Excellent' | 'Good' | 'Average' | 'Poor';
  pricingStrategy: string;
  customerFeedback: string;
}

export interface InventoryItem {
  id: string;
  productName: string;
  category: string;
  stockLevel: number;
  monthlySales: number;
  forecastStockOutDays: number;
  restockingSuggestion: number;
  lowStockAlert: boolean;
  speed: 'Fast' | 'Moderate' | 'Slow';
}

export interface ProfitReport {
  revenueForecast: number;
  profitForecast: number;
  roi: number;
  expenseBreakdown: {
    productCost: number;
    shipping: number;
    marketing: number;
    platformFees: number;
    other: number;
  };
  healthScore: number; // 0-100
}

export const CATEGORIES = [
  'Electronics',
  'Home & Kitchen',
  'Beauty',
  'Fashion',
  'Pet Supplies',
  'Sports',
  'Gadgets',
  'Health',
  'Automotive',
  'Baby Products'
];

export const COUNTRIES = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'NL', name: 'Netherlands' }
];

export const MARKETPLACES = [
  'Shopify',
  'WooCommerce',
  'Amazon',
  'eBay',
  'AliExpress',
  'TikTok Shop'
];
