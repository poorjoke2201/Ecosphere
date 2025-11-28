/**
 * Google Gemini API Integration for Waste Classification
 * 
 * This module provides AI-powered waste classification using Google's Gemini API.
 * 
 * API INTEGRATION STATUS:
 * ✅ Core structure implemented
 * ✅ Error handling and fallback mechanisms  
 * ✅ Response validation and parsing
 * ⚠️  Requires valid GEMINI_API_KEY in environment variables
 * 
 * ENVIRONMENT VARIABLES REQUIRED:
 * - GEMINI_API_KEY: Your Google Gemini API key (get from Google AI Studio)
 * 
 * USAGE INSTRUCTIONS:
 * 1. Obtain API key from: https://makersuite.google.com/app/apikey
 * 2. Add GEMINI_API_KEY to your .env file
 * 3. The system will automatically use AI classification when available
 * 4. Falls back to manual classification if API is unavailable
 * 
 * PLACEHOLDER IMPLEMENTATION:
 * When GEMINI_API_KEY is not provided, the system will:
 * - Return safe default classifications
 * - Log warnings for missing API configuration
 * - Continue operating with manual classification modes
 */

const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Initialize Gemini AI with error handling
let genAI;
try {
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_google_gemini_api_key_here') {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log('🤖 Gemini AI initialized successfully');
  } else {
    console.log('⚠️  Gemini API key not configured. Using fallback classification.');
    genAI = null;
  }
} catch (error) {
  console.error('❌ Failed to initialize Gemini AI:', error.message);
  genAI = null;
}

// Waste classification function with comprehensive error handling
const classifyWasteImage = async (imagePath) => {
  try {
    // Check if Gemini AI is available
    if (!genAI) {
      console.log('🔄 Using fallback classification (Gemini API not configured)');
      return {
        category: 'landfill',
        confidence: 0.5,
        specificType: 'unknown item',
        reasoning: 'AI service not configured - using safe default classification',
        fallback: true
      };
    }

    // Resolve a supported model. Prefer env override, then try modern models.
    const requestedModel = (process.env.GEMINI_MODEL || '').trim();
    const candidateModels = [
      // Allow explicit override first
      ...(requestedModel ? [requestedModel] : []),
      // Fast, cost‑efficient
      'gemini-2.5-flash',
      // High quality
      'gemini-2.5-pro',
      // Widely available fallback
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      // Legacy multimodal model
      'gemini-1.0-pro-vision'
    ];

    const generationConfig = {
      temperature: 0.1,
      topK: 1,
      topP: 1,
      maxOutputTokens: 2048,
    };

    // Read and convert image to base64
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    
    // Determine MIME type
    const ext = path.extname(imagePath).toLowerCase();
    let mimeType = 'image/jpeg';
    if (ext === '.png') mimeType = 'image/png';
    else if (ext === '.webp') mimeType = 'image/webp';

    // Create detailed classification prompt
    const prompt = `You are a waste classification expert. Analyze this image carefully and classify the waste item.

CLASSIFICATION CATEGORIES:
1. recyclable - Items that can be recycled (plastic bottles, paper, cardboard, metal cans, glass containers)
2. compostable - Organic waste that can be composted (food scraps, plant material, biodegradable items)
3. landfill - General waste that must go to landfill (mixed materials, dirty items, non-recyclable plastics)
4. hazardous - Dangerous waste requiring special disposal (batteries, electronics, chemicals, medical waste)

ANALYSIS REQUIREMENTS:
- Look for recycling symbols, material composition, cleanliness
- Consider if items are mixed materials or contaminated
- Identify specific type of waste (e.g., "plastic water bottle", "banana peel", "food wrapper")
- Provide confidence level based on image clarity and identifiable features

RESPONSE FORMAT (JSON ONLY):
{
  "category": "recyclable",
  "confidence": 0.89,
  "specificType": "plastic water bottle",
  "reasoning": "Clear plastic bottle with #1 PET recycling symbol, appears clean and empty"
}

IMPORTANT: Respond ONLY with the JSON object, no additional text.`;

    // Try models until one works (handles SDK/model availability mismatches)
    let text;
    let modelUsed = null;
    let lastError = null;
    const sleep = (ms) => new Promise(res => setTimeout(res, ms));

    async function generateWithRetry(modelName, attempts = 3) {
      let err;
      for (let i = 0; i < attempts; i++) {
        try {
          const model = genAI.getGenerativeModel({ model: modelName, generationConfig });
          const result = await model.generateContent([
            prompt,
            { inlineData: { data: base64Image, mimeType } }
          ]);
          const response = await result.response;
          return response.text();
        } catch (e) {
          err = e;
          const msg = String(e?.message || '');
          // Retry on transient overloads or rate limits
          if (msg.includes('503') || msg.toLowerCase().includes('overloaded') || msg.includes('429')) {
            const waitMs = 700 * (i + 1);
            console.warn(`⏳ Transient error with '${modelName}' (attempt ${i + 1}/${attempts}). Waiting ${waitMs}ms then retrying...`);
            await sleep(waitMs);
            continue;
          }
          // Non-retryable
          throw e;
        }
      }
      throw err;
    }
    for (const modelName of candidateModels) {
      try {
        text = await generateWithRetry(modelName, 3);
        modelUsed = modelName;
        console.log(`✅ Gemini classification succeeded with model: ${modelName}`);
        break;
      } catch (err) {
        lastError = err;
        const msg = String(err?.message || '');
        // If model doesn't exist or doesn't support this method, try next
        if (msg.includes('404 Not Found') || msg.includes('is not found') || msg.includes('not supported')) {
          console.warn(`⚠️  Model '${modelName}' unsupported or not found. Trying next candidate...`);
          continue;
        }
        // For rate-limit/transient/network issues, break and surface
        if (msg.includes('503') || msg.includes('429')) {
          // Already retried; proceed to next candidate
          console.warn(`⚠️  Model '${modelName}' is temporarily unavailable after retries. Trying next candidate...`);
          continue;
        }
        throw err;
      }
    }

    if (!text) {
      const reason = lastError?.message || 'No supported Gemini model available';
      throw new Error(reason);
    }

    // Parse JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini API');
    }

    const classification = JSON.parse(jsonMatch[0]);
    
    // Validate response structure
    if (!classification.category || typeof classification.confidence !== 'number' || !classification.specificType) {
      throw new Error('Missing required fields in Gemini response');
    }

    // Validate category
    const validCategories = ['recyclable', 'compostable', 'landfill', 'hazardous'];
    if (!validCategories.includes(classification.category)) {
      throw new Error(`Invalid category: ${classification.category}`);
    }

    // Validate confidence
    if (classification.confidence < 0 || classification.confidence > 1) {
      throw new Error(`Invalid confidence value: ${classification.confidence}`);
    }

    return {
      category: classification.category,
      confidence: Math.round(classification.confidence * 100) / 100, // Round to 2 decimal places
      specificType: classification.specificType,
      reasoning: classification.reasoning || 'AI analysis completed',
      model: modelUsed
    };

  } catch (error) {
    console.error('Gemini Classification Error:', error.message);
    
    // Log detailed error for debugging
    console.error('📊 Error details:', {
      message: error.message,
      code: error.code,
      status: error.status,
      timestamp: new Date().toISOString()
    });
    
    // Return safe fallback classification
    console.log('🔄 Using fallback classification due to error');
    return {
      category: 'landfill',
      confidence: 0.5,
      specificType: 'unknown item',
      reasoning: 'AI classification failed - using safe default for safety',
      fallback: true,
      error: error.message
    };
  }
};

// Helper function to clean up uploaded files
const cleanupImage = (imagePath) => {
  try {
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
      console.log('Cleaned up image file:', imagePath);
    }
  } catch (error) {
    console.error('Error cleaning up image:', error.message);
  }
};

// Helper function to get disposal tip based on category
const getDisposalTip = (category) => {
  const tips = {
    recyclable: "Great! Place this in your blue recycling bin. Make sure it's clean and dry.",
    compostable: "Perfect for composting! Add it to your compost bin or garden waste.",
    landfill: "This should go in the general waste bin. Consider reducing such items in the future.",
    hazardous: "⚠️ Requires special disposal. Contact your local waste management facility."
  };
  
  return tips[category] || "When in doubt, check with your local waste management guidelines.";
};

// Helper function to calculate CO2 impact
const calculateCO2Impact = (category, weight = 0.5) => {
  // kg CO2 per kg of waste (positive = saved, negative = emitted)
  const impactFactors = {
    recyclable: 0.5,    // Saved by recycling
    compostable: 0.3,   // Saved by composting
    landfill: -0.8,     // Emitted by landfill
    hazardous: -1.2     // Emitted by hazardous waste processing
  };
  
  return weight * impactFactors[category] || 0;
};

// Function to check Gemini API status
const getGeminiStatus = () => {
  return {
    available: !!genAI,
    configured: !!(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_google_gemini_api_key_here'),
    message: genAI ? 'Gemini AI is ready for waste classification' : 'Gemini AI not configured - using fallback classification',
    instructions: genAI ? null : 'To enable AI classification, add GEMINI_API_KEY to your .env file'
  };
};

module.exports = {
  classifyWasteImage,
  cleanupImage,
  getDisposalTip,
  calculateCO2Impact,
  getGeminiStatus
};