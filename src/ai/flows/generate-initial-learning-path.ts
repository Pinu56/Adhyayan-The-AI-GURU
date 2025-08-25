'use server';

/**
 * @fileOverview Generates an initial learning path for a new user based on their goals and knowledge level.
 *
 * - generateInitialLearningPath - A function that generates the initial learning path.
 * - GenerateInitialLearningPathInput - The input type for the generateInitialLearningPath function.
 * - GenerateInitialLearningPathOutput - The return type for the generateInitialLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialLearningPathInputSchema = z.object({
  goals: z
    .string()
    .describe('The learning goals of the user. Be as specific as possible.'),
  currentKnowledgeLevel: z
    .string()
    .describe(
      'The current knowledge level of the user. Options: beginner, intermediate, advanced.'
    ),
});
export type GenerateInitialLearningPathInput = z.infer<
  typeof GenerateInitialLearningPathInputSchema
>;

const GenerateInitialLearningPathOutputSchema = z.object({
  learningPath: z
    .string()
    .describe(
      `A learning path tailored to the user, including specific topics and resources.
      Provide the learning path in markdown format. Be as concise as possible. Do not exceed 10 steps.`
    ),
});
export type GenerateInitialLearningPathOutput = z.infer<
  typeof GenerateInitialLearningPathOutputSchema
>;

export async function generateInitialLearningPath(
  input: GenerateInitialLearningPathInput
): Promise<GenerateInitialLearningPathOutput> {
  return generateInitialLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialLearningPathPrompt',
  input: {schema: GenerateInitialLearningPathInputSchema},
  output: {schema: GenerateInitialLearningPathOutputSchema},
  prompt: `You are an AI learning path generator. Based on the user's goals and current knowledge level, you will generate a learning path for them.

User Goals: {{{goals}}}
Current Knowledge Level: {{{currentKnowledgeLevel}}}

Generate a learning path with a list of resources.
`,
});

const generateInitialLearningPathFlow = ai.defineFlow(
  {
    name: 'generateInitialLearningPathFlow',
    inputSchema: GenerateInitialLearningPathInputSchema,
    outputSchema: GenerateInitialLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
