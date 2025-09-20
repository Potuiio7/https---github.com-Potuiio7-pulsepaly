'use server';

/**
 * @fileOverview A personalized workout plan generator AI agent.
 *
 * - generatePersonalizedWorkout - A function that handles the generation of personalized workout plans.
 * - GeneratePersonalizedWorkoutInput - The input type for the generatePersonalizedWorkout function.
 * - GeneratePersonalizedWorkoutOutput - The return type for the generatePersonalizedWorkout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutInputSchema = z.object({
  athleteProfile: z
    .string()
    .describe('The athlete profile, including personal information, medical history, and connected devices.'),
  performanceData: z
    .string()
    .describe('The athlete performance data, including training history, match statistics, and biometric data.'),
  identifiedWeaknesses: z
    .string()
    .describe('The identified weaknesses of the athlete based on performance analysis.'),
  sport: z.string().describe('Sport for which to generate workout plan'),
  workoutFocus: z.string().describe('Specific goal of the workout'),
});
export type GeneratePersonalizedWorkoutInput = z.infer<
  typeof GeneratePersonalizedWorkoutInputSchema
>;

const GeneratePersonalizedWorkoutOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('The generated personalized workout plan based on the athlete profile, performance data, and identified weaknesses.'),
});
export type GeneratePersonalizedWorkoutOutput = z.infer<
  typeof GeneratePersonalizedWorkoutOutputSchema
>;

export async function generatePersonalizedWorkout(
  input: GeneratePersonalizedWorkoutInput
): Promise<GeneratePersonalizedWorkoutOutput> {
  return generatePersonalizedWorkoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPrompt',
  input: {schema: GeneratePersonalizedWorkoutInputSchema},
  output: {schema: GeneratePersonalizedWorkoutOutputSchema},
  prompt: `You are a personal trainer expert specializing in creating workout plans for athletes.

You will use the provided information to generate a workout plan tailored to the athlete's profile, performance data, and identified weaknesses. The workout should be specific to the sport the athlete plays, and should focus on the goal specified. Adhere to common training practices in the specified sport.

Athlete Profile: {{{athleteProfile}}}
Performance Data: {{{performanceData}}}
Identified Weaknesses: {{{identifiedWeaknesses}}}
Sport: {{{sport}}}
Workout Focus: {{{workoutFocus}}}

Workout Plan:`,
});

const generatePersonalizedWorkoutFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutFlow',
    inputSchema: GeneratePersonalizedWorkoutInputSchema,
    outputSchema: GeneratePersonalizedWorkoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

