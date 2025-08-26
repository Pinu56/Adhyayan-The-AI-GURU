
'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';


const FormSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters long.' }),
});

export type AuthState = {
  message: string;
  errors?: {
    email?: string[];
    password?: string[];
  };
};

async function handleAuthError(error: any) {
    if (error.code) {
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
                return 'Invalid email or password.';
            case 'auth/email-already-in-use':
                return 'This email is already in use.';
            case 'auth/weak-password':
                return 'The password is too weak.';
            default:
                return 'An unexpected error occurred. Please try again.';
        }
    }
    return 'An unexpected error occurred. Please try again.';
}

export async function signUpAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = FormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await createUserWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password);
  } catch (error: any) {
    const message = await handleAuthError(error);
    return { message };
  }

  revalidatePath('/');
  redirect('/');
}

export async function signInAction(prevState: AuthState, formData: FormData): Promise<AuthState> {
  const validatedFields = FormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await signInWithEmailAndPassword(auth, validatedFields.data.email, validatedFields.data.password);
  } catch (error: any) {
    const message = await handleAuthError(error);
    return { message };
  }

  revalidatePath('/');
  redirect('/');
}

export async function signOutAction() {
    await signOut(auth);
    revalidatePath('/');
    redirect('/');
}
