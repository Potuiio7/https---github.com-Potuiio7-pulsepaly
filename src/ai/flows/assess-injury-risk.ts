'use server';

/**
 * @fileOverview An AI agent that assesses injury risk based on athlete profile, training data, and biometric data.
 *
 * - assessInjuryRisk - A function that handles the injury risk assessment process.
 * - AssessInjuryRiskInput - The input type for the assessInjuryRisk function.
 * - AssessInjuryRiskOutput - The return type for the assessInjuryRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessInjuryRiskInputSchema = z.object({
  playerProfile: z
    .string()
    .describe('The player profile including personal information and medical history.'),
  trainingData: z
    .string()
    .describe('Data from the latest training session, including movements and intensity.'),
  biometricData: z
    .string()
    .describe(
      'Biometric data from the smartwatch, including heart rate, HRV, and oxygen levels.'
    ),
});
export type AssessInjuryRiskInput = z.infer<typeof AssessInjuryRiskInputSchema>;

const AssessInjuryRiskOutputSchema = z.object({
  injuryRiskScore: z
    .number()
    .describe('A score from 0-100 indicating the overall risk of injury.'),
  riskFactors: z
    .string()
    .describe('A description of the factors contributing to the injury risk.'),
  recommendations: z
    .string()
    .describe(
      'Recommendations for adjusting training and taking preventive measures to reduce injury risk.'
    ),
});
export type AssessInjuryRiskOutput = z.infer<typeof AssessInjuryRiskOutputSchema>;

export async function assessInjuryRisk(input: AssessInjuryRiskInput): Promise<AssessInjuryRiskOutput> {
  return assessInjuryRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessInjuryRiskPrompt',
  input: {schema: AssessInjuryRiskInputSchema},
  output: {schema: AssessInjuryRiskOutputSchema},
  prompt: `You are an AI assistant that assesses the injury risk of an athlete based on their profile, training data, and biometric data.

  Analyze the provided information and generate an injury risk score, identify the key risk factors, and provide personalized recommendations for injury prevention.

  Player Profile: {{{playerProfile}}}
  Training Data: {{{trainingData}}}
  Biometric Data: {{{biometricData}}}

  Respond with an injuryRiskScore (0-100), riskFactors, and recommendations based on the data provided.
  `,
});

const assessInjuryRiskFlow = ai.defineFlow(
  {
    name: 'assessInjuryRiskFlow',
    inputSchema: AssessInjuryRiskInputSchema,
    outputSchema: AssessInjuryRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
