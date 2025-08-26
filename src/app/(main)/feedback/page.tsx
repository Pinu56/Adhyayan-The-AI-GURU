
'use client';

import { useActionState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitFeedbackAction, type FeedbackState } from '@/app/feedback/actions';
import { useToast } from '@/hooks/use-toast';
import { SubmitButton } from '@/components/submit-button';

const initialState: FeedbackState = {
  message: '',
  errors: undefined,
};

export default function FeedbackPage() {
  const [state, formAction] = useActionState(submitFeedbackAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'success') {
      toast({
        title: 'Feedback Submitted',
        description: 'Thank you for your feedback!',
      });
      formRef.current?.reset();
    } else if (state.message === 'error' && !state.errors) {
       toast({
         variant: 'destructive',
         title: 'An error occurred',
         description: 'Failed to submit feedback. Please try again.',
       });
    }
  }, [state, toast]);

  return (
    <main className="flex items-center justify-center flex-1">
      <Card className="w-full max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Submit Feedback</CardTitle>
          <CardDescription>
            We would love to hear your thoughts on how we can improve.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form ref={formRef} action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="feedback">Your Feedback</Label>
              <Textarea
                id="feedback"
                name="feedback"
                placeholder="Tell us what you love or what could be better..."
                rows={6}
                required
              />
              {state.errors?.feedback && <p className="text-sm font-medium text-destructive">{state.errors.feedback[0]}</p>}
            </div>
            <SubmitButton idleText="Submit Feedback" submittingText="Submitting..." />
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
