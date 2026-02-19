'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Lightbulb, Search, Loader2, ServerCrash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { getAiSuggestions } from '@/app/actions';
import type { AiContentSuggestionOutput } from '@/ai/flows/ai-content-suggestion';

const formSchema = z.object({
  query: z.string().min(3, {
    message: 'Please enter at least 3 characters.',
  }),
});

export function AiSuggestionTool() {
  const [suggestions, setSuggestions] = useState<
    AiContentSuggestionOutput['suggestions']
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    try {
      const result = await getAiSuggestions(values.query);
      if (result.suggestions.length === 0) {
        setError(
          "I couldn't find any specific suggestions for that. Please try a different topic related to our school."
        );
      }
      setSuggestions(result.suggestions);
    } catch (e) {
      setError(
        'An error occurred while fetching suggestions. Please try again later.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-suggester" className="py-12 md:py-20 bg-background">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3">
            <Lightbulb className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold font-headline text-primary md:text-4xl">
              AI-Powered Assistant
            </h2>
          </div>
          <p className="mt-2 text-lg text-foreground/80">
            Have a question? Type a keyword like "admissions," "sports," or
            "school calendar" to get instant suggestions.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-start gap-2"
          >
            <FormField
              control={form.control}
              name="query"
              render={({ field }) => (
                <FormItem className="flex-grow">
                  <FormControl>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="e.g., 'uniform policy'"
                        {...field}
                        className="h-12 pl-10 text-lg"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="h-12">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Searching...
                </>
              ) : (
                'Suggest'
              )}
            </Button>
          </form>
        </Form>

        <div className="mt-8 space-y-4">
          {isLoading && (
            <div className="flex items-center justify-center text-foreground/80">
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              <span>Generating suggestions...</span>
            </div>
          )}

          {error && !isLoading && (
            <Card className="border-destructive/50 bg-destructive/10">
              <CardHeader className="flex-row items-center gap-4">
                <ServerCrash className="h-6 w-6 text-destructive" />
                <CardTitle className="text-lg text-destructive">
                  Suggestion Error
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-destructive">{error}</p>
              </CardContent>
            </Card>
          )}

          {!isLoading && suggestions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-center text-xl font-semibold text-primary">
                Here are some suggestions:
              </h3>
              {suggestions.map((suggestion, index) => (
                <Card
                  key={index}
                  className="animate-fade-in shadow-md"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <CardTitle>{suggestion.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">
                      {suggestion.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
