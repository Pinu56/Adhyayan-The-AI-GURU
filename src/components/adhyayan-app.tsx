
'use client';

import { useFormState } from 'react-dom';
import { generateLearningPathAction, type State } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SubmitButton } from '@/components/submit-button';
import { MarkdownRenderer } from '@/components/markdown-renderer';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: State = {
  message: '',
  data: '',
  errors: undefined,
};

export default function AdhyayanApp() {
  const [state, formAction] = useFormState(generateLearningPathAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message === 'error' && (!state.errors || Object.keys(state.errors).length === 0)) {
       toast({
         variant: 'destructive',
         title: 'An error occurred',
         description: 'Failed to generate learning path. Please check your connection and try again.',
       });
    } else if (state.message === 'success') {
      formRef.current?.reset();
    }
  }, [state, toast]);


  return (
    <div className="container py-12 mx-auto max-w-screen-2xl">
      <div className="grid items-start grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex flex-col justify-center space-y-4 lg:pt-16">
          <h1 className="text-4xl font-bold tracking-tighter font-headline sm:text-5xl xl:text-6xl/none">
            Your Personalized AI Learning Companion
          </h1>
          <p className="max-w-[600px] text-muted-foreground md:text-xl">
            Adhyayan crafts unique learning journeys just for you. Tell us your goals, and let our AI build your path to mastery.
          </p>
        </div>
        <Card className="w-full max-w-lg mx-auto">
          <CardHeader>
            <CardTitle className="font-headline">Create Your Learning Path</CardTitle>
            <CardDescription>
              Describe your learning objectives and current skill level.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="goals">Learning Goals</Label>
                <Textarea
                  id="goals"
                  name="goals"
                  placeholder="e.g., I want to learn Next.js to build modern web applications."
                  rows={4}
                  required
                />
                {state.errors?.goals && <p className="text-sm font-medium text-destructive">{state.errors.goals[0]}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="knowledge-level">Current Knowledge Level</Label>
                <Select name="currentKnowledgeLevel" defaultValue="beginner" required>
                  <SelectTrigger id="knowledge-level" className="w-full">
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                {state.errors?.currentKnowledgeLevel && <p className="text-sm font-medium text-destructive">{state.errors.currentKnowledgeLevel[0]}</p>}
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>

      {state.message === 'success' && state.data && (
        <div className="mt-16">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Custom Learning Path</CardTitle>
              <CardDescription>
                Here is a step-by-step guide to help you achieve your goals.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MarkdownRenderer content={state.data} />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
