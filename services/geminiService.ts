
import { GoogleGenAI, Type } from '@google/genai';
import type { GeneratedContent, SocialPost } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const generateTextPrompt = (idea: string, tone: string): string => {
  return `
    Based on the following idea, generate social media posts tailored for LinkedIn, Twitter/X, and Instagram.
    The desired tone is "${tone}".

    **Idea:** "${idea}"

    For each platform, provide:
    1.  'text': The body of the post.
        - For Twitter/X, keep it concise and punchy, under 280 characters. Use 1-2 relevant hashtags.
        - For LinkedIn, make it professional and longer-form, suitable for a business audience. Use professional hashtags.
        - For Instagram, write a visually-focused caption. Include a block of 5-7 relevant, popular hashtags.
    2.  'imagePrompt': A creative, detailed prompt for an AI image generator to create a compelling visual for the post. The prompt should be unique and tailored to the platform's style.

    Return the response in the specified JSON format.
  `;
};

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    linkedin: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        imagePrompt: { type: Type.STRING },
      },
      required: ['text', 'imagePrompt'],
    },
    twitter: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        imagePrompt: { type: Type.STRING },
      },
      required: ['text', 'imagePrompt'],
    },
    instagram: {
      type: Type.OBJECT,
      properties: {
        text: { type: Type.STRING },
        imagePrompt: { type: Type.STRING },
      },
      required: ['text', 'imagePrompt'],
    },
  },
  required: ['linkedin', 'twitter', 'instagram'],
};

type AspectRatio = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

const generateImage = async (prompt: string, aspectRatio: AspectRatio): Promise<string | null> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        console.error("No image was generated for prompt:", prompt);
        return null;
    } catch (error) {
        console.error(`Failed to generate image with prompt "${prompt}":`, error);
        return null;
    }
};


export const generateSocialContent = async (idea: string, tone: string): Promise<GeneratedContent> => {
  // Step 1: Generate all text and image prompts with one call
  const textGenerationResponse = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: generateTextPrompt(idea, tone),
    config: {
      responseMimeType: 'application/json',
      responseSchema: responseSchema,
    },
  });

  const textContent = JSON.parse(textGenerationResponse.text) as Omit<GeneratedContent, 'imageUrl'>;

  if (!textContent.linkedin || !textContent.twitter || !textContent.instagram) {
    throw new Error('AI failed to generate content for all platforms.');
  }

  // Step 2: Generate images in parallel
  const [linkedinImage, twitterImage, instagramImage] = await Promise.all([
    generateImage(textContent.linkedin.imagePrompt, '4:3'),
    generateImage(textContent.twitter.imagePrompt, '16:9'),
    generateImage(textContent.instagram.imagePrompt, '1:1'),
  ]);

  // Step 3: Combine text and generated images
  return {
    linkedin: { ...textContent.linkedin, imageUrl: linkedinImage ?? undefined },
    twitter: { ...textContent.twitter, imageUrl: twitterImage ?? undefined },
    instagram: { ...textContent.instagram, imageUrl: instagramImage ?? undefined },
  };
};
