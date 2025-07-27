'use server';

/**
 * @fileOverview A sales tip generator AI agent.
 *
 * - generateSalesTip - A function that generates sales tips for potential partners.
 * - SalesTipInput - The input type for the generateSalesTip function.
 * - SalesTipOutput - The return type for the generateSalesTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SalesTipInputSchema = z.object({
  partnerNeeds: z
    .string()
    .describe('The specific needs and interests of the potential partner.'),
  platformFeatures: z
    .string()
    .describe('The features and capabilities of the Fixify platform.'),
});
export type SalesTipInput = z.infer<typeof SalesTipInputSchema>;

const SalesTipOutputSchema = z.object({
  salesTip: z
    .string()
    .describe('An AI-generated sales tip tailored to the partner needs and platform features.'),
});
export type SalesTipOutput = z.infer<typeof SalesTipOutputSchema>;

export async function generateSalesTip(input: SalesTipInput): Promise<SalesTipOutput> {
  return generateSalesTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'salesTipPrompt',
  input: {schema: SalesTipInputSchema},
  output: {schema: SalesTipOutputSchema},
  prompt: `You are an AI assistant for a sales team member.

  Based on the potential partner's needs and the platform's features, generate a sales tip that highlights the value proposition and addresses their specific needs.

  Partner Needs: {{{partnerNeeds}}}
  Platform Features: {{{platformFeatures}}}

  Sales Tip:`,
});

const generateSalesTipFlow = ai.defineFlow(
  {
    name: 'generateSalesTipFlow',
    inputSchema: SalesTipInputSchema,
    outputSchema: SalesTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
