'use server';

/**
 * @fileOverview An AI tutor support flow.
 *
 * - aiTutorSupport - A function that provides AI tutor support.
 * - AiTutorSupportInput - The input type for the aiTutorSupport function.
 * - AiTutorSupportOutput - The return type for the aiTutorSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTutorSupportInputSchema = z.object({
  question: z.string().describe('The question from the student.'),
  material: z.string().describe('The learning material the student is asking about.'),
});
export type AiTutorSupportInput = z.infer<typeof AiTutorSupportInputSchema>;

const AiTutorSupportOutputSchema = z.object({
  answer: z.string().describe('The answer to the question from the AI tutor.'),
});
export type AiTutorSupportOutput = z.infer<typeof AiTutorSupportOutputSchema>;

export async function aiTutorSupport(input: AiTutorSupportInput): Promise<AiTutorSupportOutput> {
  return aiTutorSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTutorSupportPrompt',
  input: {schema: AiTutorSupportInputSchema},
  output: {schema: AiTutorSupportOutputSchema},
  prompt: `You are an AI tutor, skilled at explaining complex concepts in simple terms.

  A student is asking a question about the following material:
  {{material}}

  The student's question is:
  {{question}}

  Provide a clear and concise answer to the student's question.
  `,
});

const aiTutorSupportFlow = ai.defineFlow(
  {
    name: 'aiTutorSupportFlow',
    inputSchema: AiTutorSupportInputSchema,
    outputSchema: AiTutorSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
