import { GoogleGenAI, Type } from "@google/genai";
import { Devotional } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateDevotional(passage: string, text: string): Promise<Devotional> {
  const prompt = `Create a daily devotional based on the following Bible passage (${passage}): 
  "${text}"
  
  The devotional should include:
  1. A meaningful title.
  2. A deep spiritual reflection (2-3 paragraphs).
  3. A short, heart-felt prayer.
  
  Provide the response in JSON format.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          reflection: { type: Type.STRING },
          prayer: { type: Type.STRING },
        },
        required: ["title", "reflection", "prayer"]
      }
    }
  });

  const data = JSON.parse(response.text);

  return {
    id: crypto.randomUUID(),
    date: new Date().toISOString(),
    passage,
    title: data.title,
    reflection: data.reflection,
    prayer: data.prayer
  };
}

export async function generateVerseImage(passage: string): Promise<string | undefined> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: `A serene, atmospheric background image for a Bible verse: ${passage}. Minimalist, aesthetic, spiritual, high quality.`,
      config: {
        imageConfig: {
          aspectRatio: "16:9",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Failed to generate image", error);
  }
  return undefined;
}
