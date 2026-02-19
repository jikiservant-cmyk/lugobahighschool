'use server';

import { aiContentSuggestion } from '@/ai/flows/ai-content-suggestion';
import type { AiContentSuggestionOutput } from '@/ai/flows/ai-content-suggestion';

export async function getAiSuggestions(
  query: string
): Promise<AiContentSuggestionOutput> {
  if (!query) {
    return { suggestions: [] };
  }
  try {
    const result = await aiContentSuggestion({ currentContentOrSearchQuery: query });
    return result;
  } catch (error) {
    console.error('AI suggestion error:', error);
    return { suggestions: [] };
  }
}
