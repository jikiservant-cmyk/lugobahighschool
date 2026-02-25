'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { SchoolLogo } from './school-logo';

const formSchema = z.object({
  firstName: z.string().min(1, { message: 'First name is required.' }),
  lastName: z.string().min(1, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  phone: z.string().optional(),
});

export function ContactSection() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    // Here you would typically send the form data to a server
    toast({
      title: 'Form Submitted!',
      description: 'Thank you for getting in touch.',
    });
    form.reset();
  }

  return (
    <section id="contact-form" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4 items-center">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <SchoolLogo className="h-24 w-auto" />
            <div className="flex flex-col">
              <span className="font-body text-2xl font-bold uppercase leading-none text-foreground">
                Nkoowe
              </span>
              <span className="text-sm font-light uppercase tracking-wider text-muted-foreground">
                High School
              </span>
              <p className="mt-2 text-sm font-medium text-muted-foreground">
                Determined to Succeed
              </p>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-md">
            We are here to help and answer any question you might have. We look forward to hearing from you. Fill out the form, and we'll be in touch as soon as possible.
          </p>
        </div>
        <div className="space-y-6">
          <h3 className="text-lg font-semibold tracking-wider uppercase text-foreground">
            GET IN TOUCH
          </h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First name *</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last name *</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email *</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="pt-2">
                <Button
                  type="submit"
                  variant="destructive"
                  size="lg"
                  className="px-12"
                >
                  Send
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
