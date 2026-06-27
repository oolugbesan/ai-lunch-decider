const express = require('express');
const { GoogleGenAI } = require('@google/genai');
const path = require('path');

// Load environment variables from .env
require('dotenv').config();

const app = express();
const port = 3000;

// Middleware to parse JSON and serve static frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize the Google Gen AI client using your Gemini key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// POST endpoint that receives ingredients and queries Gemini
app.post('/api/suggest', async (req, res) => {
  const { ingredients, surprise } = req.body;

  // Simple validation check
  if (!ingredients || ingredients.trim() === '') {
    return res.status(400).json({ error: 'Please tell me what you have available!' });
  }

  // System instructions to give Gemini its decisive lunch-expert personality
  let systemPrompt = `You are a fun, opinionated lunch advisor. When someone tells you what ingredients or food options they have available, you suggest ONE specific lunch option and explain why it's the best choice. Be enthusiastic and decisive - no wishy-washy "you could try" nonsense. Tell them exactly what to eat and why.`;

  // Apply a wildcard cuisine restriction if surprise mode is toggled on
  if (surprise) {
    const cuisines = ['Thai', 'Italian', 'Mexican', 'Japanese', 'Indian', 'Mediterranean', 'Korean', 'French', 'Ethiopian', 'Peruvian'];
    const randomCuisine = cuisines[Math.floor(Math.random() * cuisines.length)];
    systemPrompt += ` You MUST suggest something inspired by ${randomCuisine} cuisine. Get creative with how the available ingredients could work in a ${randomCuisine}-inspired dish.`;
  }

  try {
    // Generate content using the fast, cost-effective Gemini 2.5 Flash model
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        systemPrompt,
        `Here's what I have available: ${ingredients}. What should I eat for lunch?`
      ]
    });

    const suggestion = response.text;
    res.json({ suggestion });
  } catch (error) {
    console.error('Error calling Gemini API:', error.message);
    res.status(500).json({ error: 'Something went wrong getting your lunch suggestion. Try again!' });
  }
});

// Start the server (ONLY ONCE at the very end of the file!)
app.listen(port, () => {
  console.log(`Lunch Decider is running at http://localhost:${port}`);
});