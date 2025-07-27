'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getSalesTipAction } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Lightbulb className="mr-2 h-5 w-5" />
          Generate Sales Tip
        </>
      )}
    </Button>
  );
}

export function AssistantForm() {
  const initialState = { message: null, salesTip: null, errors: {} };
  const [state, dispatch] = useFormState(getSalesTipAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message.startsWith('Validation failed')) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
    if (state.message && state.message.startsWith('An unexpected error')) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <div className="mt-12 space-y-8">
      <Card>
        <CardContent className="p-6">
          <form action={dispatch} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="partnerNeeds" className="text-lg font-semibold">
                Potential Partner's Needs
              </Label>
              <Textarea
                id="partnerNeeds"
                name="partnerNeeds"
                placeholder="e.g., A multi-location restaurant chain needs to minimize downtime for their kitchen equipment and wants predictable maintenance costs."
                rows={4}
                required
                className="text-base"
              />
              {state.errors?.partnerNeeds && (
                <p className="text-sm font-medium text-destructive">{state.errors.partnerNeeds[0]}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="platformFeatures" className="text-lg font-semibold">
                Our Platform's Features
              </Label>
              <Textarea
                id="platformFeatures"
                name="platformFeatures"
                placeholder="e.g., We offer AI-powered predictive maintenance, automated technician dispatch, and a real-time service tracking portal."
                rows={4}
                required
                className="text-base"
              />
              {state.errors?.platformFeatures && (
                <p className="text-sm font-medium text-destructive">{state.errors.platformFeatures[0]}</p>
              )}
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      {state.salesTip && (
        <Card className="bg-secondary animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <Lightbulb className="h-7 w-7 text-primary" />
              Your AI-Generated Sales Tip
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed">{state.salesTip}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
