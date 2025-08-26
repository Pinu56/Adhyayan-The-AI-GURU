
'use server';

import { z } from 'zod';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '@/lib/firebase';

const FormSchema = z.object({
  feedback: z.string().min(10, {
    message: 'Please provide at least 10 characters of feedback.',
  }),
});

export type FeedbackState = {
  message: 'success' | 'error' | '';
  errors?: {
    feedback?: string[];
  };
};

export async function submitFeedbackAction(
  prevState: FeedbackState,
  formData: FormData
): Promise<FeedbackState> {
  const validatedFields = FormSchema.safeParse({
    feedback: formData.get('feedback'),
  });

  if (!validatedFields.success) {
    return {
      message: 'error',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const user = auth.currentUser;

  try {
    await addDoc(collection(db, 'feedback'), {
      content: validatedFields.data.feedback,
      createdAt: serverTimestamp(),
      userId: user ? user.uid : null,
      userEmail: user ? user.email : null,
    });
    return { message: 'success' };
  } catch (error) {
    console.error('Error submitting feedback:', error);
    return { message: 'error' };
  }
}

