
'use server';

import { z } from 'zod';
import { generateInitialLearningPath } from '@/ai/flows/generate-initial-learning-path';

const FormSchema = z.object({
  goals: z.string().min(10, {
    message: 'Please describe your learning goals in at least 10 characters.',
  }),
  currentKnowledgeLevel: z.enum(['beginner', 'intermediate', 'advanced'], {
    errorMap: () => ({ message: 'Please select a knowledge level.' }),
  }),
});

export type State = {
  message: 'success' | 'error' | '';
  data?: string;
  errors?: {
    goals?: string[];
    currentKnowledgeLevel?: string[];
  };
};

export async function generateLearningPathAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = FormSchema.safeParse({
    goals: formData.get('goals'),
    currentKnowledgeLevel: formData.get('currentKnowledgeLevel'),
  });

  if (!validatedFields.success) {
    return {
      message: 'error',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateInitialLearningPath(validatedFields.data);
    if (!result.learningPath) {
      return { message: 'error', errors: {} };
    }
    return { message: 'success', data: result.learningPath };
  } catch (error) {
    console.error(error);
    return { message: 'error', errors: {} };
  }
}
