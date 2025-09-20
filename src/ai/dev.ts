import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-training-footage.ts';
import '@/ai/flows/generate-personalized-workout.ts';
import '@/ai/flows/assess-injury-risk.ts';