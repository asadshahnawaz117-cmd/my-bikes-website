import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  app.use(express.json());

  const PORT = Number(process.env.PORT || 3000);

  // Initialize Gemini AI SDK on server side
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API endpoint for AI Bike Advisor / Matchmaker
  app.post('/api/ai-recommend', async (req, res) => {
    try {
      const { ridingStyle, experience, budget, height, preference } = req.body;

      const prompt = `You are MotoPulse AI, an expert motorcycle master mechanic and master riding advisor.
A customer is looking for their dream motorcycle with the following profile:
- Riding Style: ${ridingStyle || 'Any'}
- Experience Level: ${experience || 'Intermediate'}
- Budget Range: ${budget || '$10,000 - $20,000'}
- Rider Height: ${height || 'Average'}
- Specific Preference / Use Case: ${preference || 'Balanced performance and comfort'}

Provide a personalized motorcycle recommendation from top brands (like Ducati, BMW, Kawasaki, Harley-Davidson, Yamaha, Honda) with:
1. Recommended Bike Model & Brand
2. Engine Specs & Horsepower summary
3. Why this bike matches their profile (Pros & Ergonomics)
4. Key Safety & Tech features
5. Expert Rider Tip for this model

Keep your tone professional, enthusiastic, knowledgeable, and formatted cleanly in JSON or structured markdown.
Respond in JSON format with keys:
- recommendedBike (string)
- brand (string)
- priceEstimate (string)
- matchScore (number, e.g. 96)
- summary (string)
- keyPros (array of strings)
- riderTip (string)
`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          systemInstruction: 'You are an expert motorcycle consultant. Provide precise, expert recommendations in JSON format.',
        },
      });

      const text = response.text || '{}';
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (error: any) {
      console.error('Gemini AI recommendation error:', error);
      res.status(500).json({
        error: 'Failed to generate AI recommendation. Please ensure GEMINI_API_KEY is configured.',
        details: error.message,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MotoPulse server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Error starting server:', err);
});
