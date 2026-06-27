/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Set up directory for simulated database storage
const DB_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'mongodb_sim.json');

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Simple file-backed simulated database
class SimulatedMongo {
  private data: {
    users: any[];
    savedItems: any[];
    chatHistories: any[];
  } = { users: [], savedItems: [], chatHistories: [] };

  constructor() {
    this.load();
  }

  private load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(raw);
      } else {
        this.save();
      }
    } catch (e) {
      console.error('Error loading simulated DB, resetting:', e);
      this.save();
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error('Error saving simulated DB:', e);
    }
  }

  // Users Collection
  getUsers() { return this.data.users; }
  addUser(user: any) {
    this.data.users.push(user);
    this.save();
    return user;
  }
  updateUser(id: string, updates: any) {
    const idx = this.data.users.findIndex(u => u.id === id);
    if (idx !== -1) {
      this.data.users[idx] = { ...this.data.users[idx], ...updates };
      this.save();
      return this.data.users[idx];
    }
    return null;
  }

  // Saved Items Collection
  getSavedItems(userId: string) {
    return this.data.savedItems.filter(item => item.userId === userId);
  }
  addSavedItem(item: any) {
    this.data.savedItems.push(item);
    this.save();
    return item;
  }
  removeSavedItem(id: string, userId: string) {
    const initialLen = this.data.savedItems.length;
    this.data.savedItems = this.data.savedItems.filter(item => !(item.id === id && item.userId === userId));
    const finalLen = this.data.savedItems.length;
    this.save();
    return initialLen > finalLen;
  }
}

const db = new SimulatedMongo();

// Server-side initialization of Gemini API client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Authentication Helpers
const generateSessionToken = (user: any) => {
  const secret = process.env.JWT_SECRET || 'dropmind_secret_2026';
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ id: user.id, email: user.email, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
  return `${header}.${payload}.${signature}`;
};

const verifySessionToken = (token: string) => {
  try {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, payload, signature] = parts;
    const secret = process.env.JWT_SECRET || 'dropmind_secret_2026';
    const computedSig = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
    if (computedSig !== signature) return null;

    const decodedPayload = JSON.parse(Buffer.from(payload, 'base64').toString('utf-8'));
    if (decodedPayload.exp < Date.now()) return null; // expired
    return decodedPayload;
  } catch (e) {
    return null;
  }
};

// Authentication Middleware
const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required.' });
  }

  const payload = verifySessionToken(token);
  if (!payload) {
    return res.status(403).json({ error: 'Session expired or invalid token.' });
  }

  // Find user in simulated DB
  const user = db.getUsers().find(u => u.id === payload.id);
  if (!user) {
    return res.status(404).json({ error: 'User account not found.' });
  }

  req.user = user;
  next();
};

// Add standard TS express typing bypass
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

// ==================== AUTH API ENDPOINTS ====================

app.post('/api/auth/register', (req, res) => {
  const { email, password, name, mobile } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Name, email and password are required.' });
  }

  const existing = db.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'Email address is already registered.' });
  }

  // Create robust user object
  const user = {
    id: 'usr_' + crypto.randomBytes(4).toString('hex'),
    email: email.toLowerCase(),
    passwordHash: crypto.createHash('sha256').update(password).digest('hex'),
    name,
    mobile: mobile || '',
    subscriptionTier: 'free', // Default is free tier
    notificationPreferences: {
      lowStock: true,
      highDemand: true,
      priceAlert: true,
      weeklyDigest: true
    },
    createdAt: new Date().toISOString()
  };

  db.addUser(user);

  const { passwordHash, ...userResponse } = user;
  const token = generateSessionToken(user);

  res.status(201).json({ user: userResponse, token });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = db.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(400).json({ error: 'Invalid email address or password.' });
  }

  const hashedInput = crypto.createHash('sha256').update(password).digest('hex');
  if (hashedInput !== user.passwordHash) {
    return res.status(400).json({ error: 'Invalid email address or password.' });
  }

  const { passwordHash, ...userResponse } = user;
  const token = generateSessionToken(user);

  res.json({ user: userResponse, token });
});

app.get('/api/auth/me', authenticateToken, (req, res) => {
  const { passwordHash, ...userResponse } = req.user;
  res.json({ user: userResponse });
});

app.put('/api/auth/profile', authenticateToken, (req, res) => {
  const { name, mobile, subscriptionTier, notificationPreferences } = req.body;
  const updates: any = {};
  if (name !== undefined) updates.name = name;
  if (mobile !== undefined) updates.mobile = mobile;
  if (subscriptionTier !== undefined) updates.subscriptionTier = subscriptionTier;
  if (notificationPreferences !== undefined) updates.notificationPreferences = notificationPreferences;

  const updatedUser = db.updateUser(req.user.id, updates);
  if (!updatedUser) {
    return res.status(404).json({ error: 'Failed to update user profile.' });
  }

  const { passwordHash, ...userResponse } = updatedUser;
  res.json({ user: userResponse });
});

// ==================== SAVED ITEMS API ENDPOINTS ====================

app.get('/api/user/saved', authenticateToken, (req, res) => {
  const items = db.getSavedItems(req.user.id);
  res.json({ savedItems: items });
});

app.post('/api/user/saved', authenticateToken, (req, res) => {
  const { type, title, subtitle, itemData } = req.body;

  if (!type || !title) {
    return res.status(400).json({ error: 'Type and title are required.' });
  }

  const savedItem = {
    id: 'save_' + crypto.randomBytes(4).toString('hex'),
    userId: req.user.id,
    type,
    title,
    subtitle: subtitle || '',
    itemData,
    createdAt: new Date().toISOString()
  };

  db.addSavedItem(savedItem);
  res.status(201).json({ savedItem });
});

app.delete('/api/user/saved/:id', authenticateToken, (req, res) => {
  const removed = db.removeSavedItem(req.params.id, req.user.id);
  if (removed) {
    res.json({ success: true, message: 'Item successfully unsaved.' });
  } else {
    res.status(404).json({ error: 'Saved item not found or unauthorized.' });
  }
});

// ==================== GEMINI AI POWERED PLATFORM API ROUTES ====================

// Route for Product Discovery Intelligence
app.post('/api/gemini/analyze-product', async (req, res) => {
  const { productName, category, targetCountry, budget, marketplace, shipping } = req.body;

  if (!productName || !category) {
    return res.status(400).json({ error: 'Product Name and Category are required parameters.' });
  }

  try {
    const prompt = `Analyze the potential of dropshipping the following product:
    Product Name: "${productName}"
    Category: "${category}"
    Target Country: "${targetCountry || 'United States'}"
    Startup Budget Limit: "${budget || 'Flexible'}"
    Target Marketplace: "${marketplace || 'Shopify'}"
    Shipping Preference: "${shipping || 'Fastest Shipping'}"

    Using current e-commerce intelligence trends, search volume indicators, and seasonal metrics, provide a high-fidelity dropshipping analysis report. Return exactly the response schema specified. Avoid any preamble; output only valid JSON.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: [
            'demandScore', 'competitionScore', 'profitabilityScore', 'riskLevel',
            'trendGrowth', 'searchVolume', 'marketSaturation', 'expectedSales',
            'recommendedPrice', 'description', 'keyFeatures', 'targetAudience',
            'suppliers', 'charts'
          ],
          properties: {
            demandScore: { type: Type.INTEGER, description: 'Demand score out of 100' },
            competitionScore: { type: Type.INTEGER, description: 'Competition level out of 100' },
            profitabilityScore: { type: Type.INTEGER, description: 'Profitability rating out of 100' },
            riskLevel: { type: Type.STRING, description: 'Risk level: low, medium, or high' },
            trendGrowth: { type: Type.NUMBER, description: 'Trend growth percentage over last 90 days' },
            searchVolume: { type: Type.INTEGER, description: 'Estimated monthly search volume' },
            marketSaturation: { type: Type.INTEGER, description: 'Estimated saturation percentage (0-100)' },
            expectedSales: { type: Type.INTEGER, description: 'Expected monthly unit sales' },
            recommendedPrice: { type: Type.NUMBER, description: 'Recommended selling price in USD' },
            description: { type: Type.STRING, description: 'AI product market summary description' },
            keyFeatures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Key selling features to focus on in advertising'
            },
            targetAudience: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Principal target demographic segments'
            },
            suppliers: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['name', 'price', 'shippingTime', 'country', 'reliability', 'quality', 'rating', 'returnPolicy', 'processingTime'],
                properties: {
                  name: { type: Type.STRING, description: 'Supplier name' },
                  price: { type: Type.NUMBER, description: 'Wholesale unit cost in USD' },
                  shippingTime: { type: Type.INTEGER, description: 'Average shipping time in days' },
                  country: { type: Type.STRING, description: 'Country of dispatch' },
                  reliability: { type: Type.INTEGER, description: 'Reliability percentage (0-100)' },
                  quality: { type: Type.NUMBER, description: 'Quality rating (1-5)' },
                  rating: { type: Type.NUMBER, description: 'Supplier rating (1-5)' },
                  returnPolicy: { type: Type.STRING, description: 'Return policy statement' },
                  processingTime: { type: Type.INTEGER, description: 'Order processing dispatch time in days' }
                }
              }
            },
            charts: {
              type: Type.OBJECT,
              required: ['trendHistory', 'demandGrowth', 'profitForecast', 'competitionTrend'],
              properties: {
                trendHistory: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['period', 'value'],
                    properties: {
                      period: { type: Type.STRING, description: 'Period (e.g., Month Name, or Jan-Jun)' },
                      value: { type: Type.INTEGER, description: 'Search score index (0-100)' }
                    }
                  }
                },
                demandGrowth: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['period', 'value'],
                    properties: {
                      period: { type: Type.STRING },
                      value: { type: Type.INTEGER, description: 'Demand score' }
                    }
                  }
                },
                profitForecast: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['period', 'revenue', 'profit'],
                    properties: {
                      period: { type: Type.STRING },
                      revenue: { type: Type.NUMBER, description: 'Forecasted monthly revenue in USD' },
                      profit: { type: Type.NUMBER, description: 'Forecasted monthly net profit in USD' }
                    }
                  }
                },
                competitionTrend: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['period', 'value'],
                    properties: {
                      period: { type: Type.STRING },
                      value: { type: Type.INTEGER, description: 'Competition score (0-100)' }
                    }
                  }
                }
              }
            }
          }
        }
      }
    });

    const reportData = JSON.parse(response.text.trim());
    res.json({ report: reportData });
  } catch (error: any) {
    console.error('Gemini Analyze Product error:', error);
    res.status(500).json({ error: 'AI engine failed to analyze product. Please try again.', details: error.message });
  }
});

// Route for AI Pricing Optimizer
app.post('/api/gemini/optimize-pricing', async (req, res) => {
  const { cost, shipping, marketing, targetProfit } = req.body;

  if (cost === undefined || shipping === undefined) {
    return res.status(400).json({ error: 'Product unit cost and shipping cost are required.' });
  }

  try {
    const prompt = `Perform pricing optimization analysis for a dropshipping product.
    Product Unit Cost: $${cost}
    Shipping Cost: $${shipping}
    Est. Marketing Cost per Sale: $${marketing || 10}
    Target Profit per Sale: $${targetProfit || 15}

    Formulate the recommended retail price, break-even limits, markup strategy, price sensitivity index, competitor matches, and discount recommendations. Output strictly valid JSON aligned with the response schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: [
            'recommendedSellingPrice', 'maxProfitMargin', 'breakevenPrice',
            'profitPerUnit', 'roi', 'discountSuggestions', 'competitorPriceComparison',
            'sensitivityAnalysis'
          ],
          properties: {
            recommendedSellingPrice: { type: Type.NUMBER, description: 'Optimized selling price in USD' },
            maxProfitMargin: { type: Type.NUMBER, description: 'Net profit margin percentage' },
            breakevenPrice: { type: Type.NUMBER, description: 'Break-even point price in USD' },
            profitPerUnit: { type: Type.NUMBER, description: 'Projected dollar profit per unit' },
            roi: { type: Type.NUMBER, description: 'Return on investment percentage' },
            discountSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['scenario', 'suggestedDiscount', 'impactOnMargin', 'psychologicalHook'],
                properties: {
                  scenario: { type: Type.STRING, description: 'e.g., Flash Sale, Bundle buy, Welcome Offer' },
                  suggestedDiscount: { type: Type.STRING, description: 'Discount percentage or flat rate' },
                  impactOnMargin: { type: Type.NUMBER, description: 'Resulting profit margin percentage' },
                  psychologicalHook: { type: Type.STRING, description: 'Retail trigger wording' }
                }
              }
            },
            competitorPriceComparison: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['channel', 'averagePrice', 'pricingModel'],
                properties: {
                  channel: { type: Type.STRING, description: 'Competitor platform e.g., Amazon, Shopify Store, eBay' },
                  averagePrice: { type: Type.NUMBER, description: 'Average competitor price in USD' },
                  pricingModel: { type: Type.STRING, description: 'Pricing stance e.g., Premium pricing, low margin' }
                }
              }
            },
            sensitivityAnalysis: {
              type: Type.OBJECT,
              required: ['priceRanges', 'customerDemandRating', 'optimumConversionRate'],
              properties: {
                priceRanges: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    required: ['price', 'conversionProbability'],
                    properties: {
                      price: { type: Type.NUMBER },
                      conversionProbability: { type: Type.INTEGER, description: 'Score out of 100 on likelihood' }
                    }
                  }
                },
                customerDemandRating: { type: Type.STRING, description: 'AI demand elasticity evaluation' },
                optimumConversionRate: { type: Type.STRING, description: 'Estimated ideal conversion percentage' }
              }
            }
          }
        }
      }
    });

    const pricingData = JSON.parse(response.text.trim());
    res.json({ pricing: pricingData });
  } catch (error: any) {
    console.error('Gemini Pricing Optimizer error:', error);
    res.status(500).json({ error: 'AI engine failed to optimize pricing.', details: error.message });
  }
});

// Route for Competitor Analyzer
app.post('/api/gemini/analyze-competitors', async (req, res) => {
  const { productName, competitorUrl, competitorPrice } = req.body;

  if (!productName) {
    return res.status(400).json({ error: 'Product name is required for competitor scan.' });
  }

  try {
    const prompt = `Analyze dropshipping competitors for the product "${productName}".
    ${competitorUrl ? `Known Competitor Link: ${competitorUrl}` : ''}
    ${competitorPrice ? `Known Competitor Price: $${competitorPrice}` : ''}

    Generate realistic competitor strategies, market stances, estimated sales metrics, visual marketing scores, and explicit AI suggestions on how an independent merchant can outperform them. Return valid JSON aligned with the schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['competitors', 'aiRecommendations'],
          properties: {
            competitors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['storeName', 'price', 'rating', 'reviewsCount', 'estimatedSales', 'storePerformance', 'pricingStrategy', 'customerFeedback'],
                properties: {
                  storeName: { type: Type.STRING },
                  price: { type: Type.NUMBER },
                  rating: { type: Type.NUMBER },
                  reviewsCount: { type: Type.INTEGER },
                  estimatedSales: { type: Type.INTEGER },
                  storePerformance: { type: Type.STRING, description: 'Excellent, Good, Average, Poor' },
                  pricingStrategy: { type: Type.STRING },
                  customerFeedback: { type: Type.STRING }
                }
              }
            },
            aiRecommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'AI-generated tactical strategies to outperform competitors'
            }
          }
        }
      }
    });

    const competitorAnalysis = JSON.parse(response.text.trim());
    res.json({ analysis: competitorAnalysis });
  } catch (error: any) {
    console.error('Gemini Competitor Analyzer error:', error);
    res.status(500).json({ error: 'AI engine failed to analyze competitors.', details: error.message });
  }
});

// Route for AI Marketing Center Content Generation
app.post('/api/gemini/marketing', async (req, res) => {
  const { productName, category, keywords, targetAudience, contentType } = req.body;

  if (!productName || !contentType) {
    return res.status(400).json({ error: 'Product name and content type are required.' });
  }

  try {
    const prompt = `Generate expert dropshipping marketing content for "${productName}" (Category: "${category || 'General'}").
    Target Keywords: "${keywords || 'trending, online shop, best price'}"
    Target Demographic: "${targetAudience || 'General online shoppers'}"
    Content format requested: "${contentType}" (e.g., SEO Product Title, Product Description, Meta Description, Facebook Ads, Instagram Captions, Google Ads, Email Marketing, TikTok Content, Blog Articles, Marketing Strategies).

    Produce highly persuasive, modern, copywriter-grade copy designed to maximize conversion rates. Output strictly valid JSON representing the response schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['headline', 'bodyContent', 'callToAction', 'hashtagsOrKeywords', 'marketingStrategyTips'],
          properties: {
            headline: { type: Type.STRING, description: 'Catchy product title, subject line, or hook' },
            bodyContent: { type: Type.STRING, description: 'Main copy structured beautifully with spacing and bullet points' },
            callToAction: { type: Type.STRING, description: 'High-converting action phrase' },
            hashtagsOrKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Recommended tags or search keywords'
            },
            marketingStrategyTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Growth hacks on how to scale ads for this specific platform'
            }
          }
        }
      }
    });

    const marketingContent = JSON.parse(response.text.trim());
    res.json({ content: marketingContent });
  } catch (error: any) {
    console.error('Gemini Marketing Center error:', error);
    res.status(500).json({ error: 'AI engine failed to generate marketing assets.', details: error.message });
  }
});

// Route for AI Consultant Chatbot (Business Assistant)
app.post('/api/gemini/chat', async (req, res) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Chat conversation messages history array is required.' });
  }

  try {
    const systemInstruction = `You are DropMind AI, a veteran e-commerce and dropshipping business intelligence consultant. Your role is to help dropshippers, Shopify entrepreneurs, and online sellers find profitable products, select reliable suppliers, optimize pricing structures, navigate global shipping, and scale Facebook/TikTok ads.
    Be analytical, highly professional, direct, and supportive. Use concrete mathematical margins and practical strategies. Provide scannable, nicely formatted answers with clear headers, bullet points, and realistic calculations. Avoid any generic high-level fluff—always deliver actionable commerce value.`;

    // Map conversation array to Gemini-sdk expected chat shape
    // Each element in history must have form: { role: 'user' | 'model', parts: [{ text: string }] }
    const history = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const latestMessage = messages[messages.length - 1]?.text;

    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction,
        temperature: 0.7
      },
      history
    });

    const response = await chat.sendMessage({ message: latestMessage });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini Business Consultant Chat error:', error);
    res.status(500).json({ error: 'AI Consultant temporarily offline. Please ask your question again.', details: error.message });
  }
});

// ==================== DEVELOPMENT & PRODUCTION STATIC SERVING ====================

// Initialize development server if not running in production
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DropMind AI Server running on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
