import { GoogleGenerativeAI } from '@google/generative-ai';
import type { ModerationResult } from '../types/qr.types';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

function buildPrompt(content: string): string {
  return `You are a content moderation classifier for a QR code generator.
Classify the following content that a user wants to encode into a QR code.

Respond with ONLY a single word: "SAFE" or "UNSAFE".

Respond "UNSAFE" if the content is, references, links to, or promotes any of the following:
- NSFW, pornographic, or sexually explicit material
- Adult content
- Illegal activity
- Harmful, violent, hateful, or abusive content

Otherwise respond "SAFE".

Content to classify:
"""
${content}
"""`;
}

export const isGeminiConfigured = Boolean(apiKey);

/**
 * Sends content to Gemini 2.5 Flash for a SAFE/UNSAFE classification.
 * If Gemini is not configured or the request fails, content is allowed
 * through (fails open) so moderation outages don't block legitimate use.
 */
export async function moderateContent(content: string): Promise<ModerationResult> {
  if (!apiKey) {
    return { safe: true };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const result = await model.generateContent(buildPrompt(content));
    const text = result.response.text().trim().toUpperCase();

    if (text.includes('UNSAFE')) {
      return {
        safe: false,
        reason: 'This content was flagged as potentially inappropriate or unsafe.',
      };
    }

    return { safe: true };
  } catch (error) {
    console.error('Gemini moderation request failed:', error);
    return { safe: true };
  }
}
