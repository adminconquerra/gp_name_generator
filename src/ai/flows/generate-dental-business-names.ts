'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating medical practice name ideas.
 *
 * The flow takes various inputs such as practice type, location, target audience, brand personality, and keywords,
 * and uses an LLM to generate multiple name ideas. For each name, it also generates a rationale, scores,
 * a unique brand kit (colors and fonts), and SEO metadata.
 *
 * @exports generateMedicalBusinessNames - The main function to trigger the flow.
 * @exports GenerateMedicalBusinessNamesInput - The input type for the flow.
 * @exports GenerateMedicalBusinessNamesOutput - The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

const GenerateMedicalBusinessNamesInputSchema = z.object({
  practiceType: z.string().describe('Type of medical practice (e.g., General Practice, Family Medicine).'),
  location: z.string().describe('City or suburb (e.g., Austin).'),
  country: z.string().describe('Country of the practice (e.g., Australia).'),
  targetAudience: z.array(z.string()).describe('Target audience (e.g., Families, Kids).'),
  brandPersonality: z.array(z.string()).describe('Brand personality (e.g., Friendly, Professional).'),
  mustIncludeWords: z.string().optional().describe('Comma-separated words to include.'),
  wordsToAvoid: z.string().optional().describe('Comma-separated words to avoid.'),
  maxNameLength: z.coerce.number().positive().optional().describe('Maximum name length in characters or words.'),
  includeOwnerName: z.boolean().optional().describe('Whether to include the owner name.'),
  ownerName: z.string().optional().describe('The name of the owner.'),
});
export type GenerateMedicalBusinessNamesInput = z.infer<typeof GenerateMedicalBusinessNamesInputSchema>;

const ColorPaletteSchema = z.object({
  primary: z.string().describe('Primary color hex code (e.g., #3870A4).'),
  accent: z.string().describe('Accent color hex code (e.g., #A7E0DD).'),
  background: z.string().describe('Background color hex code (e.g., #F0F2F5).'),
  foreground: z.string().describe('Foreground color hex code (e.g., #2D3748).'),
});

const BrandKitSchema = z.object({
  headingFont: z.string().describe("Font for headings (e.g., 'Poppins', 'Montserrat')."),
  bodyFont: z.string().describe("Font for UI/body text (e.g., 'Inter', 'Lato', 'Roboto')."),
  colorPalette: ColorPaletteSchema,
});

const SeoMetadataSchema = z.object({
  title: z.string().describe('SEO title tag for the business.'),
  description: z.string().describe('SEO meta description for the business.'),
});

const MedicalBusinessNameSchema = z.object({
  name: z.string().describe('Generated medical practice name.'),
  rationale: z.string().describe('Rationale for the generated name.'),
  pronounceabilityScore: z.number().describe('Pronounceability score (0-10).'),
  totalNameScore: z.number().describe('Total name score (0-100).'),
  brandKit: BrandKitSchema.describe('A unique brand kit for this name.'),
  seo: SeoMetadataSchema.describe('Unique SEO metadata for this name.'),
});

const GenerateMedicalBusinessNamesOutputSchema = z.array(MedicalBusinessNameSchema);
export type GenerateMedicalBusinessNamesOutput = z.infer<typeof GenerateMedicalBusinessNamesOutputSchema>;

export async function generateDentalBusinessNames(input: GenerateMedicalBusinessNamesInput): Promise<GenerateMedicalBusinessNamesOutput> {
  return generateMedicalBusinessNamesFlow(input);
}

const generateNamesPrompt = ai.definePrompt({
  name: 'generateNamesPrompt',
  input: {schema: GenerateMedicalBusinessNamesInputSchema},
  output: {schema: GenerateMedicalBusinessNamesOutputSchema},
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an expert at generating medical practice names. Generate at least 12 name ideas based on the following criteria.

Practice Type: {{{practiceType}}}
Location: {{{location}}}
Country: {{{country}}}
Target Audience: {{{targetAudience}}}
Brand Personality: {{{brandPersonality}}}
Must-Include Words: {{{mustIncludeWords}}}
Words to Avoid: {{{wordsToAvoid}}}
Max Name Length: {{{maxNameLength}}}

{{#if includeOwnerName}}
Include Owner Name: Yes, the owner's name is {{{ownerName}}}.
{{/if}}

Important: While the location is provided for context, do not include it in every name. Strive for a good balance of names with and without the location. Some names can be creative and not tied to the location at all.
`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
       {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const generateMedicalBusinessNamesFlow = ai.defineFlow(
  {
    name: 'generateMedicalBusinessNamesFlow',
    inputSchema: GenerateMedicalBusinessNamesInputSchema,
    outputSchema: GenerateMedicalBusinessNamesOutputSchema,
  },
  async (input) => {
    const { output } = await generateNamesPrompt(input);
    if (!output) {
        throw new Error("Failed to generate business names. The AI model did not return a valid response.");
    }
    return output;
  }
);
