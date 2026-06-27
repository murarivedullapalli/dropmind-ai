/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, CompetitorData, InventoryItem, User } from './types';

export const MOCK_USER: User = {
  id: 'usr_9831',
  email: 'murarivedullapalli@gmail.com',
  name: 'Murari Vedullapalli',
  mobile: '+1 (555) 019-2831',
  subscriptionTier: 'pro',
  notificationPreferences: {
    lowStock: true,
    highDemand: true,
    priceAlert: true,
    weeklyDigest: false
  },
  createdAt: '2026-01-15T08:30:00Z'
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Lumira Aura Smart Ambient Lamp',
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1507646227500-4d389b0012be?w=500&auto=format&fit=crop&q=60',
    cost: 14.50,
    price: 49.99,
    profitMargin: 71,
    rating: 4.8,
    reviewsCount: 1240,
    trendGrowth: 68.2,
    searchVolume: 45000,
    demandScore: 92,
    competitionScore: 35,
    profitabilityScore: 89,
    riskLevel: 'low',
    expectedSales: 1200,
    marketSaturation: 22,
    shippingTime: '6-10 Days',
    description: 'An AI-synced smart desk lamp with dynamic RGB color scheduling, circadian rhythm simulation, and voice control via Alexa/Google Home. Perfect for modern home office setups and aesthetic bedroom spacing.',
    keyFeatures: [
      'Circadian rhythm sleep tracking sync',
      '16 million custom color variations',
      'Acoustic sound sensor music sync',
      'Sleek sandblasted aluminum finish'
    ],
    targetAudience: ['Gamers', 'Home Office Professionals', 'Interior Design Enthusiasts', 'Gen Z Students'],
    suppliers: [
      {
        id: 'sup_1a',
        name: 'Shenzhen Apex Optoelectronics',
        price: 13.20,
        shippingTime: 8,
        country: 'China',
        reliability: 96,
        quality: 4.7,
        rating: 4.8,
        returnPolicy: '30-Day Money Back',
        processingTime: 2
      },
      {
        id: 'sup_1b',
        name: 'EuroLite Logistics GmbH',
        price: 18.50,
        shippingTime: 4,
        country: 'Germany',
        reliability: 99,
        quality: 4.9,
        rating: 4.9,
        returnPolicy: '60-Day Full Exchange',
        processingTime: 1
      },
      {
        id: 'sup_1c',
        name: 'Vanguard US Direct',
        price: 21.00,
        shippingTime: 3,
        country: 'United States',
        reliability: 94,
        quality: 4.6,
        rating: 4.5,
        returnPolicy: '14-Day Free Returns',
        processingTime: 1
      }
    ]
  },
  {
    id: 'prod_2',
    name: 'ActiveGlow Ultrasonic Facial Cleanser',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60',
    cost: 8.20,
    price: 34.95,
    profitMargin: 76,
    rating: 4.6,
    reviewsCount: 890,
    trendGrowth: 112.5,
    searchVolume: 62000,
    demandScore: 96,
    competitionScore: 55,
    profitabilityScore: 94,
    riskLevel: 'medium',
    expectedSales: 2100,
    marketSaturation: 41,
    shippingTime: '5-9 Days',
    description: 'A professional-grade sonic silicone skin exfoliator. Featuring 8 adjustable speed pulses and medical-grade anti-bacterial silicone brushes, it removes 99.5% of facial impurities effortlessly.',
    keyFeatures: [
      '12,000 sonic pulsations per minute',
      'Ultra-hygienic hypoallergenic silicone',
      '100% IPX7 completely waterproof',
      'USB rechargeable with 300-use battery life'
    ],
    targetAudience: ['Skincare Enthusiasts', 'Beauty Bloggers', 'Busy Moms', 'Luxury Self-care Shoppers'],
    suppliers: [
      {
        id: 'sup_2a',
        name: 'Ningbo Beautytech Industries',
        price: 7.50,
        shippingTime: 9,
        country: 'China',
        reliability: 91,
        quality: 4.5,
        rating: 4.6,
        returnPolicy: '15-Day Quality Guarantee',
        processingTime: 3
      },
      {
        id: 'sup_2b',
        name: 'Pacific Skinworks Corp',
        price: 11.20,
        shippingTime: 3,
        country: 'United States',
        reliability: 97,
        quality: 4.8,
        rating: 4.7,
        returnPolicy: '30-Day Satisfaction Return',
        processingTime: 1
      }
    ]
  },
  {
    id: 'prod_3',
    name: 'ThermaPet Orthopedic Memory Foam Bed',
    category: 'Pet Supplies',
    image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1ad0?w=500&auto=format&fit=crop&q=60',
    cost: 16.90,
    price: 59.99,
    profitMargin: 71,
    rating: 4.9,
    reviewsCount: 1650,
    trendGrowth: 44.1,
    searchVolume: 28000,
    demandScore: 85,
    competitionScore: 28,
    profitabilityScore: 82,
    riskLevel: 'low',
    expectedSales: 750,
    marketSaturation: 18,
    shippingTime: '6-11 Days',
    description: 'Premium medical-grade orthopedic cooling memory foam bed designed for elderly dogs and cats. Built with self-warming thermal layers and a completely removable machine-washable waterproof cover.',
    keyFeatures: [
      'High-density human-grade orthopedic foam',
      'Self-heating thermal reflective core',
      'Waterproof interior protective liner',
      'Non-slip heavy duty rubberized bottom'
    ],
    targetAudience: ['Dog Owners', 'Veterinary Believers', 'Elderly Pet Adopters', 'Eco-friendly Homeowners'],
    suppliers: [
      {
        id: 'sup_3a',
        name: 'Hangzhou Comfort Pet Co.',
        price: 15.00,
        shippingTime: 10,
        country: 'China',
        reliability: 95,
        quality: 4.8,
        rating: 4.8,
        returnPolicy: '30-Day Defect Refund',
        processingTime: 2
      },
      {
        id: 'sup_3b',
        name: 'Texas Pet Supply Co',
        price: 24.50,
        shippingTime: 4,
        country: 'United States',
        reliability: 98,
        quality: 4.9,
        rating: 4.9,
        returnPolicy: '30-Day Free Reship',
        processingTime: 1
      }
    ]
  },
  {
    id: 'prod_4',
    name: 'FlexiBlend Pro Portable USB Blender',
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=500&auto=format&fit=crop&q=60',
    cost: 7.10,
    price: 29.99,
    profitMargin: 76,
    rating: 4.5,
    reviewsCount: 2150,
    trendGrowth: 135.0,
    searchVolume: 85000,
    demandScore: 98,
    competitionScore: 78,
    profitabilityScore: 91,
    riskLevel: 'high',
    expectedSales: 3400,
    marketSaturation: 68,
    shippingTime: '4-8 Days',
    description: 'An ultra-compact personal smoothie blender powered by a rechargeable lithium-ion battery. Perfect for mixing protein shakes, fruit juices, and baby food on the go. Spill-proof and travel-ready.',
    keyFeatures: [
      '6 stainless steel surgical blades',
      '20,000 RPM high-speed motor',
      '4000mAh battery (up to 20 blenders)',
      'BPA-free medical-grade borosilicate'
    ],
    targetAudience: ['Fitness Enthusiasts', 'Office Commuters', 'Hikers & Campers', 'Health-conscious parents'],
    suppliers: [
      {
        id: 'sup_4a',
        name: 'Guangdong Elec-Tech Ltd',
        price: 6.20,
        shippingTime: 8,
        country: 'China',
        reliability: 93,
        quality: 4.4,
        rating: 4.5,
        returnPolicy: '180-Day Manufacturer Support',
        processingTime: 2
      },
      {
        id: 'sup_4b',
        name: 'AeroDistribution US',
        price: 10.50,
        shippingTime: 3,
        country: 'United States',
        reliability: 96,
        quality: 4.6,
        rating: 4.6,
        returnPolicy: '30-Day Return Window',
        processingTime: 1
      }
    ]
  },
  {
    id: 'prod_5',
    name: 'AeroTrack Pro Wireless Gaming Mouse',
    category: 'Gadgets',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60',
    cost: 11.80,
    price: 45.00,
    profitMargin: 73,
    rating: 4.7,
    reviewsCount: 560,
    trendGrowth: 89.4,
    searchVolume: 39000,
    demandScore: 88,
    competitionScore: 42,
    profitabilityScore: 86,
    riskLevel: 'medium',
    expectedSales: 950,
    marketSaturation: 29,
    shippingTime: '6-9 Days',
    description: 'High-precision lightweight wireless gaming mouse with 26,000 DPI, zero-latency optical switches, adjustable weights, and RGB custom base station. Loved by competitive eSports players.',
    keyFeatures: [
      'PixArt 3395 Optical Flagship Sensor',
      'Ultra-lightweight 58g ergonomic mold',
      'Dual wireless 2.4G & Bluetooth 5.2',
      'Up to 150 hours persistent play battery'
    ],
    targetAudience: ['PC Gamers', 'eSports Competitors', 'Graphic Designers', 'Tech Gear Collectors'],
    suppliers: [
      {
        id: 'sup_5a',
        name: 'Shenzhen Apex Peripheral Tech',
        price: 10.80,
        shippingTime: 7,
        country: 'China',
        reliability: 97,
        quality: 4.7,
        rating: 4.7,
        returnPolicy: '1-Year Limited Warranty',
        processingTime: 2
      },
      {
        id: 'sup_5b',
        name: 'Periphex Australia',
        price: 15.20,
        shippingTime: 4,
        country: 'Australia',
        reliability: 98,
        quality: 4.8,
        rating: 4.8,
        returnPolicy: '30-Day Change of Mind',
        processingTime: 1
      }
    ]
  },
  {
    id: 'prod_6',
    name: 'ThermoSip Smart Vacuum Water Bottle',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&auto=format&fit=crop&q=60',
    cost: 5.90,
    price: 24.99,
    profitMargin: 76,
    rating: 4.4,
    reviewsCount: 740,
    trendGrowth: 51.3,
    searchVolume: 19000,
    demandScore: 81,
    competitionScore: 48,
    profitabilityScore: 83,
    riskLevel: 'medium',
    expectedSales: 600,
    marketSaturation: 33,
    shippingTime: '7-12 Days',
    description: 'Double-walled insulated stainless steel bottle with built-in LED touch screen lid showing exact liquid temperature. Features dynamic hydration notifications and a medical-grade UV sterilizer.',
    keyFeatures: [
      'Real-time LCD temperature readout cap',
      '254nm UVC sterilization destroys 99% germs',
      'Keep hot 12 hrs, icy cool 24 hrs',
      'BPA-free food-grade 316 stainless steel'
    ],
    targetAudience: ['Gym Goers', 'Yoga Practitioners', 'Travelers & Explorers', 'Eco Conscious Shoppers'],
    suppliers: [
      {
        id: 'sup_6a',
        name: 'Wuyi Smart Housewares Corp',
        price: 5.20,
        shippingTime: 11,
        country: 'China',
        reliability: 89,
        quality: 4.3,
        rating: 4.4,
        returnPolicy: '15-Day Quality Return',
        processingTime: 3
      },
      {
        id: 'sup_6b',
        name: 'Oasis Bottling UK',
        price: 8.80,
        shippingTime: 4,
        country: 'United Kingdom',
        reliability: 98,
        quality: 4.6,
        rating: 4.6,
        returnPolicy: '45-Day Satisfaction Return',
        processingTime: 1
      }
    ]
  }
];

export const INITIAL_COMPETITORS: CompetitorData[] = [
  {
    id: 'comp_1',
    storeName: 'AeroSmartShop (Shopify)',
    price: 49.99,
    rating: 4.7,
    reviewsCount: 450,
    estimatedSales: 820,
    storePerformance: 'Excellent',
    pricingStrategy: 'Premium Skimming',
    customerFeedback: 'Extremely positive feedback regarding aesthetics, with minor complaints about delayed customer service replies.'
  },
  {
    id: 'comp_2',
    storeName: 'AestheticLiving (Amazon FBA)',
    price: 44.95,
    rating: 4.4,
    reviewsCount: 1820,
    estimatedSales: 1500,
    storePerformance: 'Good',
    pricingStrategy: 'Competitive Penetration',
    customerFeedback: 'Praise for ultra-fast Prime delivery, but some negative reviews complain about fragility of plastic parts.'
  },
  {
    id: 'comp_3',
    storeName: 'TrendVibeExpress (AliExpress Dropshipper)',
    price: 32.50,
    rating: 4.1,
    reviewsCount: 88,
    estimatedSales: 240,
    storePerformance: 'Average',
    pricingStrategy: 'Low-cost Undercutting',
    customerFeedback: 'Highly critical of shipping times exceeding 20 days. Positive regarding price points.'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv_1',
    productName: 'Lumira Aura Smart Ambient Lamp',
    category: 'Electronics',
    stockLevel: 420,
    monthlySales: 1200,
    forecastStockOutDays: 10,
    restockingSuggestion: 800,
    lowStockAlert: true,
    speed: 'Fast'
  },
  {
    id: 'inv_2',
    productName: 'ActiveGlow Ultrasonic Facial Cleanser',
    category: 'Beauty',
    stockLevel: 150,
    monthlySales: 2100,
    forecastStockOutDays: 2,
    restockingSuggestion: 1800,
    lowStockAlert: true,
    speed: 'Fast'
  },
  {
    id: 'inv_3',
    productName: 'ThermaPet Orthopedic Memory Foam Bed',
    category: 'Pet Supplies',
    stockLevel: 320,
    monthlySales: 750,
    forecastStockOutDays: 13,
    restockingSuggestion: 500,
    lowStockAlert: true,
    speed: 'Moderate'
  },
  {
    id: 'inv_4',
    productName: 'FlexiBlend Pro Portable USB Blender',
    category: 'Home & Kitchen',
    stockLevel: 1450,
    monthlySales: 3400,
    forecastStockOutDays: 12,
    restockingSuggestion: 2500,
    lowStockAlert: true,
    speed: 'Fast'
  },
  {
    id: 'inv_5',
    productName: 'AeroTrack Pro Wireless Gaming Mouse',
    category: 'Gadgets',
    stockLevel: 800,
    monthlySales: 950,
    forecastStockOutDays: 25,
    restockingSuggestion: 500,
    lowStockAlert: false,
    speed: 'Moderate'
  }
];

export const INITIAL_TRENDS = {
  trendingCategories: [
    { name: 'Eco-Friendly Smart Gadgets', score: 94, growth: '+142%', status: 'viral' },
    { name: 'Orthopedic Pet Wear', score: 88, growth: '+85%', status: 'rising' },
    { name: 'Waterless Personal Cleansing', score: 81, growth: '+62%', status: 'seasonal' },
    { name: 'MagSafe Multi-Chargers', score: 95, growth: '+188%', status: 'viral' },
    { name: 'Ergonomic Desk Accessories', score: 76, growth: '+34%', status: 'stable' }
  ],
  viralProducts: [
    { name: 'Anti-Gravity Humidifier Diffuser', platform: 'TikTok Shop', views: '4.2M', potentialScore: 97, reason: 'High visual hook, aesthetic appeal' },
    { name: 'Portable MagSafe Pocket Power Bank', platform: 'Instagram Reels', views: '2.8M', potentialScore: 93, reason: 'Solving daily battery anxiety, compact' },
    { name: 'Silicone Reusable Heat Food Sealers', platform: 'Pinterest Trends', views: '1.4M', potentialScore: 89, reason: 'Eco-conscious household money-saver' },
    { name: 'Adjustable RGB Backlit Monitor Lightbar', platform: 'YouTube Tech', views: '1.9M', potentialScore: 91, reason: 'Aesthetic workstation desks craze' }
  ],
  marketOpportunities: [
    { market: 'United Kingdom', category: 'Pet Supplies', unmetDemand: 'High quality local fast-shipping options for large dog beds', profitIndex: 9.2 },
    { market: 'Germany', category: 'Electronics', unmetDemand: 'Eco-conscious certified low-voltage smart timers', profitIndex: 8.8 },
    { market: 'Australia', category: 'Beauty', unmetDemand: 'Hydrating vegan solid travel-shampoo bars', profitIndex: 8.5 }
  ]
};

export const FAQ_ITEMS = [
  {
    q: 'How does DropMind AI collect product data and insights?',
    a: 'DropMind AI uses a proprietary machine learning engine that monitors multiple online sales channels, search volume engines, social media trends (TikTok, Instagram, Pinterest), and wholesale suppliers list. The aggregate intelligence is contextualized and predicted through Gemini LLM optimization for accurate ratings, risk evaluation, and profit forecasting.'
  },
  {
    q: 'Is the Gemini business assistant real or simulated?',
    a: 'It is a fully active integration! By connecting with the official Google Gemini API server-side, our assistant provides state-of-the-art e-commerce advice, live strategies, description optimizations, pricing sensitivity estimates, and supply chain solutions on the fly.'
  },
  {
    q: 'Can I export the reports?',
    a: 'Yes, DropMind AI offers built-in client-side exports. You can seamlessly export detailed product analysis sheets, price optimization summaries, and market forecasts as formatted PDF summaries or organized CSV/Excel templates.'
  },
  {
    q: 'What is the "Business Health Score"?',
    a: 'It is an aggregated KPI computed in real time from your profit margin, supplier reliability ratings, shipping times, market risk factor, and estimated competitor saturation level. A score above 80 indicate high profitability potential with negligible supply chain volatility.'
  }
];

export const BLOG_POSTS = [
  {
    id: 'blog_1',
    title: 'How to Discover Viral Dropshipping Products in 2026: The Gemini Blueprint',
    excerpt: 'The e-commerce landscape is moving faster than ever. Learn how to combine visual hooks with social telemetry and artificial intelligence to catch product waves before your competitors.',
    date: 'June 25, 2026',
    author: 'Murari Vedullapalli',
    readTime: '6 min read'
  },
  {
    id: 'blog_2',
    title: 'The Math of Pricing: Why 3x Cost is No Longer Enough for Modern Stores',
    excerpt: 'With skyrocketing CPMs on Facebook and TikTok, pricing optimization requires sophisticated model scaling. Let’s break down break-even limits, price sensitivity points, and dynamic discounting rules.',
    date: 'June 18, 2026',
    author: 'AI Commerce Specialist',
    readTime: '8 min read'
  }
];
