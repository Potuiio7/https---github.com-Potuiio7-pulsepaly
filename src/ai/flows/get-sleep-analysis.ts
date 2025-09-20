'use server';

/**
 * @fileOverview An AI agent that analyzes sleep data and provides recommendations.
 *
 * - getSleepAnalysis - A function that handles the sleep analysis process.
 * - GetSleepAnalysisInput - The input type for the getSleepAnalysis function.
 * - GetSleepAnalysisOutput - The return type for the getSleepAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetSleepAnalysisInputSchema = z.object({
  sleepData: z
    .string()
    .describe('Data from the latest sleep session, including duration, stages (deep, light, REM), and interruptions.'),
});
export type GetSleepAnalysisInput = z.infer<typeof GetSleepAnalysisInputSchema>;

const GetSleepAnalysisOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summary of the sleep quality, highlighting key metrics.'),
  recommendations: z
    .string()
    .describe(
      'Personalized recommendations for improving sleep quality and consistency.'
    ),
});
export type GetSleepAnalysisOutput = z.infer<typeof GetSleepAnalysisOutputSchema>;

export async function getSleepAnalysis(input: GetSleepAnalysisInput): Promise<GetSleepAnalysisOutput> {
  return getSleepAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getSleepAnalysisPrompt',
  input: {schema: GetSleepAnalysisInputSchema},
  output: {schema: GetSleepAnalysisOutputSchema},
  prompt: `You are an AI assistant that analyzes a user's sleep data to provide insights and recommendations for better recovery.

  Analyze the provided sleep information and generate a concise summary and actionable recommendations.

  Sleep Data: {{{sleepData}}}

  Respond with a summary and recommendations based on the data provided.
  `,
});

const getSleepAnalysisFlow = ai.defineFlow(
  {
    name: 'getSleepAnalysisFlow',
    inputSchema: GetSleepAnalysisInputSchema,
    outputSchema: GetSleepAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
