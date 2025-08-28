'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating smart reply suggestions based on incoming messages.
 *
 * - `generateSmartReplies`: A function that takes an incoming message and returns a list of suggested replies.
 * - `SmartReplyInput`: The input type for the `generateSmartReplies` function, containing the incoming message text.
 * - `SmartReplyOutput`: The output type for the `generateSmartReplies` function, containing an array of suggested replies.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartReplyInputSchema = z.object({
  message: z.string().describe('The incoming message text.'),
});
export type SmartReplyInput = z.infer<typeof SmartReplyInputSchema>;

const SmartReplyOutputSchema = z.object({
  suggestions: z.array(z.string()).describe('An array of suggested replies.'),
});
export type SmartReplyOutput = z.infer<typeof SmartReplyOutputSchema>;

export async function generateSmartReplies(input: SmartReplyInput): Promise<SmartReplyOutput> {
  return smartReplyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartReplyPrompt',
  input: {schema: SmartReplyInputSchema},
  output: {schema: SmartReplyOutputSchema},
  prompt: `You are a customer service AI assistant. Given the following incoming message, suggest three short replies that the agent can use.

Message: {{{message}}}

Suggestions:`, 
});

const smartReplyFlow = ai.defineFlow(
  {
    name: 'smartReplyFlow',
    inputSchema: SmartReplyInputSchema,
    outputSchema: SmartReplyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
