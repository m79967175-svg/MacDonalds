import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Meal Recommendation Route
  app.post("/api/gemini/recommend", async (req, res) => {
    try {
      const { userPrompt, budget, dietaryPreference, calorieLimit, availableItems } = req.body;

      const ai = getGeminiClient();

      if (!ai) {
        // Fallback intelligent curated recommendations if no API key in environment
        return res.json({
          headline: "Golden Chef Curated Recommendation",
          description: "Here is a flavor-packed combo matched to your craving!",
          suggestedItems: [
            {
              itemId: "grand-double-burger",
              reason: "Our #1 best-selling double beef patty loaded with savory cheddar cheese and signature golden sauce.",
              customizationNote: "Pairs perfectly with extra smoked bacon."
            },
            {
              itemId: "world-famous-fries",
              reason: "Crispy salted golden crinkle fries, cooked fresh to order.",
              customizationNote: "Upgrade to Large for maximum crunch."
            },
            {
              itemId: "triple-thick-vanilla-shake",
              reason: "Ultra-thick Madagascar vanilla soft serve shake to balance the savory flavor.",
              customizationNote: "Top with whipped cream and a cherry."
            }
          ],
          totalPrice: 14.57,
          totalCalories: 1680,
          dietaryFitNotes: ["High protein (54g)", "Satisfies savory & sweet cravings", "Ready in under 5 minutes"]
        });
      }

      const promptContext = `
You are the expert Golden AI Fast-Food Chef & Order Optimizer for a premier McDonald's-style restaurant.
The user wants meal recommendations based on their cravings, budget, dietary restrictions, or occasion.

User Request: "${userPrompt || 'Surprise me with something amazing and delicious'}"
User Constraints:
- Target Budget: ${budget ? '$' + budget : 'Flexible'}
- Dietary Preference: ${dietaryPreference || 'None specified'}
- Max Calories: ${calorieLimit ? calorieLimit + ' kcal' : 'Flexible'}

Here is the current restaurant menu catalog (JSON):
${JSON.stringify(availableItems || [])}

Rules:
1. Select 2 to 4 items from the provided catalog by their EXACT 'id'.
2. Provide an appetizing, enthusiastic 1-2 sentence reason for each selected item.
3. Suggest a mouthwatering customization or pairing tip if applicable.
4. Calculate the sum of prices and sum of calories of the suggested items accurately.
5. Provide a catchy, high-energy headline and brief description.
6. Provide 2-3 brief highlight bullet points explaining why this combo fits their request.
7. Return ONLY clean valid JSON matching this schema:
{
  "headline": "string",
  "description": "string",
  "suggestedItems": [
    {
      "itemId": "string (exact id from catalog)",
      "reason": "string",
      "customizationNote": "string"
    }
  ],
  "totalPrice": number,
  "totalCalories": number,
  "dietaryFitNotes": ["string"]
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: promptContext,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);

      return res.json(parsedData);
    } catch (error: any) {
      console.error("Gemini recommendation error:", error);
      // Fallback gracefully
      return res.status(200).json({
        headline: "The Golden Favorite Combo",
        description: "A signature combo guaranteed to hit the spot!",
        suggestedItems: [
          {
            itemId: "crispy-chicken-deluxe",
            reason: "Crispy fried whole chicken breast with tangy pickles and savory herb aioli.",
            customizationNote: "Add pepper jack cheese for a mild kick."
          },
          {
            itemId: "world-famous-fries",
            reason: "Hot, crispy golden fries salted right out of the fryer.",
            customizationNote: "Comes with tangy BBQ dipping sauce."
          },
          {
            itemId: "fountain-drink-coke",
            reason: "Ice-cold fountain drink poured over crushed ice.",
            customizationNote: "Refreshing ice-cold hydration."
          }
        ],
        totalPrice: 11.97,
        totalCalories: 1210,
        dietaryFitNotes: ["36g protein power", "Quick grab & go meal", "Freshly prepared"]
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Golden Arches server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
