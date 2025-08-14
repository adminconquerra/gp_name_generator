'use server';

/**
 * @fileOverview Scores medical practice names based on pronounceability and suitability.
 *
 * - scoreMedicalPracticeName - A function that scores a medical practice name.
 * - ScoreMedicalPracticeNameInput - The input type for the scoreMedicalPracticeName function.
 * - ScoreMedicalPracticeNameOutput - The return type for the scoreMedicalPracticeName function.
 */

import {ai} from '@/ai/genkit';
import { googleAI } from '@genkit-ai/googleai';
import {z} from 'genkit';

const ScoreMedicalPracticeNameInputSchema = z.object({
  name: z.string().describe('The medical practice name to score.'),
  practiceType: z.string().describe('The type of medical practice.'),
  location: z.string().describe('The location of the medical practice.'),
  targetAudience: z.array(z.string()).describe('The target audience of the medical practice.'),
  brandPersonality: z.array(z.string()).describe('The brand personality of the medical practice.'),
  mustIncludeWords: z.string().optional().describe('Words that must be included in the name.'),
  wordsToAvoid: z.string().optional().describe('Words to avoid in the name.'),
});
export type ScoreMedicalPracticeNameInput = z.infer<typeof ScoreMedicalPracticeNameInputSchema>;

const ScoreMedicalPracticeNameOutputSchema = z.object({
  pronounceabilityScore: z.number().describe('A score from 0-10 indicating how easy the name is to pronounce.'),
  suitabilityScore: z.number().describe('A score from 0-100 indicating how suitable the name is for a medical business.'),
  rationale: z.string().describe('A rationale for the given scores.'),
});
export type ScoreMedicalPracticeNameOutput = z.infer<typeof ScoreMedicalPracticeNameOutputSchema>;

export async function scoreDentalBusinessName(
  input: ScoreMedicalPracticeNameInput
): Promise<ScoreMedicalPracticeNameOutput> {
  return scoreMedicalPracticeNameFlow(input);
}

const prompt = ai.definePrompt({
  name: 'scoreMedicalPracticeNamePrompt',
  input: {schema: ScoreMedicalPracticeNameInputSchema},
  output: {schema: ScoreMedicalPracticeNameOutputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an expert in branding and naming for medical businesses.

You will receive a medical practice name, and you will score it based on its pronounceability and suitability for a medical business.

Consider the following information about the medical practice when scoring the name:

Practice Type: {{practiceType}}
Location: {{location}}
Target Audience: {{targetAudience}}
Brand Personality: {{brandPersonality}}
Must Include Words: {{mustIncludeWords}}
Words to Avoid: {{wordsToAvoid}}

Provide a pronounceability score from 0-10, where 10 is the easiest to pronounce.
Provide a suitability score from 0-100, where 100 is the most suitable.
Provide a rationale for the scores you have given.

Name: {{name}}`,
});

const scoreMedicalPracticeNameFlow = ai.defineFlow(
  {
    name: 'scoreMedicalPracticeNameFlow',
    inputSchema: ScoreMedicalPracticeNameInputSchema,
    outputSchema: ScoreMedicalPracticeNameOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
