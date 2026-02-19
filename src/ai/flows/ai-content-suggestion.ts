'use server';
/**
 * @fileOverview This file implements a Genkit flow for suggesting relevant school information.
 *
 * - aiContentSuggestion - A function that suggests relevant school information based on user input.
 * - AiContentSuggestionInput - The input type for the aiContentSuggestion function.
 * - AiContentSuggestionOutput - The return type for the aiContentSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiContentSuggestionInputSchema = z.object({
  currentContentOrSearchQuery: z
    .string()
    .describe("The content the user is currently viewing or their search query."),
});
export type AiContentSuggestionInput = z.infer<
  typeof AiContentSuggestionInputSchema
>;

const AiContentSuggestionOutputSchema = z.object({
  suggestions: z.array(
    z.object({
      title: z.string().describe('The title of the suggested content.'),
      description: z
        .string()
        .describe('A brief summary of the suggested content.'),
    })
  ),
});
export type AiContentSuggestionOutput = z.infer<
  typeof AiContentSuggestionOutputSchema
>;

export async function aiContentSuggestion(
  input: AiContentSuggestionInput
): Promise<AiContentSuggestionOutput> {
  return aiContentSuggestionFlow(input);
}

const suggestionPrompt = ai.definePrompt({
  name: 'aiContentSuggestionPrompt',
  input: { schema: AiContentSuggestionInputSchema },
  output: { schema: AiContentSuggestionOutputSchema },
  prompt: `You are a helpful assistant for St. Gyaviira High School's website. Your goal is to suggest relevant school information (like announcements, events, or key policies) based on the user's current context or search query.

Provide at least 3 distinct and relevant suggestions.

User's current context or search query: {{{currentContentOrSearchQuery}}}

Output your response as a JSON object containing a 'suggestions' array, where each element is an object with 'title' and 'description' fields, exactly matching the provided schema.`,
});

const aiContentSuggestionFlow = ai.defineFlow(
  {
    name: 'aiContentSuggestionFlow',
    inputSchema: AiContentSuggestionInputSchema,
    outputSchema: AiContentSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await suggestionPrompt(input);
    return output!;
  }
);
