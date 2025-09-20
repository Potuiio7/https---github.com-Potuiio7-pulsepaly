'use server';

/**
 * @fileOverview This file contains the Genkit flow for analyzing training footage.
 *
 * - analyzeTrainingFootage - A function that takes video footage and returns analysis results.
 * - AnalyzeTrainingFootageInput - The input type for the analyzeTrainingFootage function.
 * - AnalyzeTrainingFootageOutput - The return type for the analyzeTrainingFootage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTrainingFootageInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video of an athlete training, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  sport: z.string().describe('The sport the athlete is training for.'),
  athleteProfile: z
    .string()
    .describe('Details about the athlete, including age, height, weight, and any past injuries.'),
});
export type AnalyzeTrainingFootageInput = z.infer<typeof AnalyzeTrainingFootageInputSchema>;

const AnalyzeTrainingFootageOutputSchema = z.object({
  movementAnalysis: z.string().describe('Analysis of the athlete’s movements, identifying areas of improvement.'),
  injuryRisks: z.string().describe('Potential injury risks based on the movement analysis.'),
  recommendations: z.string().describe('Personalized recommendations to improve performance and reduce injury risks.'),
});
export type AnalyzeTrainingFootageOutput = z.infer<typeof AnalyzeTrainingFootageOutputSchema>;

export async function analyzeTrainingFootage(
  input: AnalyzeTrainingFootageInput
): Promise<AnalyzeTrainingFootageOutput> {
  return analyzeTrainingFootageFlow(input);
}

const analyzeTrainingFootagePrompt = ai.definePrompt({
  name: 'analyzeTrainingFootagePrompt',
  input: {schema: AnalyzeTrainingFootageInputSchema},
  output: {schema: AnalyzeTrainingFootageOutputSchema},
  prompt: `You are an AI sports analyst. You will analyze the athlete's training footage and provide feedback on their movements, potential injury risks, and personalized recommendations.

  Sport: {{{sport}}}
  Athlete Profile: {{{athleteProfile}}}
  Video: {{media url=videoDataUri}}

  Analyze the training footage and provide a detailed analysis of the athlete's movements, identify any potential injury risks, and provide personalized recommendations to improve performance and reduce injury risks.
  Be sure to include specific examples from the video footage to support your analysis.
`,
});

const analyzeTrainingFootageFlow = ai.defineFlow(
  {
    name: 'analyzeTrainingFootageFlow',
    inputSchema: AnalyzeTrainingFootageInputSchema,
    outputSchema: AnalyzeTrainingFootageOutputSchema,
  },
  async input => {
    const {output} = await analyzeTrainingFootagePrompt(input);
    return output!;
  }
);
