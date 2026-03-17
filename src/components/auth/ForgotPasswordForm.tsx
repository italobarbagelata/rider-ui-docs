'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Input, FormItem, Card, CardContent, CardHeader, Alert } from '@rider-ui/rider-ui';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const validationSchema = z.object({
  email: z
    .string()
    .min(1, 'Please enter your email')
    .email('Please enter a valid email'),
});

type ForgotPasswordFormSchema = z.infer<typeof validationSchema>;

interface ForgotPasswordFormProps {
  onSubmit?: (values: ForgotPasswordFormSchema) => Promise<void>;
  signInUrl?: string;
}

export default function ForgotPasswordForm({
  onSubmit,
  signInUrl = '/blocks/auth/sign-in',
}: ForgotPasswordFormProps) {
  const [isSubmitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const {
    handleSubmit,
    formState: { errors },
    control,
    getValues,
  } = useForm<ForgotPasswordFormSchema>({
    resolver: zodResolver(validationSchema),
  });

  const handleForgotPassword = async (values: ForgotPasswordFormSchema) => {
    setSubmitting(true);
    setMessage('');
    try {
      if (onSubmit) {
        await onSubmit(values);
        setEmailSent(true);
      } else {
        // Demo mode
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setEmailSent(true);
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <Card>
        <CardHeader className="text-center pb-0">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
              R
            </div>
          </div>
          <h2 className="text-2xl font-bold">
            {emailSent ? 'Check your email' : 'Forgot password?'}
          </h2>
          <p className="text-muted-foreground mt-1">
            {emailSent
              ? `We've sent a password reset link to ${getValues('email')}`
              : "No worries, we'll send you reset instructions"}
          </p>
        </CardHeader>
        <CardContent className="pt-6">
          {message && (
            <Alert className="mb-4" variant="error">
              {message}
            </Alert>
          )}

          {!emailSent ? (
            <form onSubmit={handleSubmit(handleForgotPassword)} className="space-y-4">
              <FormItem label="Email" required error={errors.email?.message}>
                <Controller
                  name="email"
                  control={control}
                  render={({ field }) => (
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      {...field}
                    />
                  )}
                />
              </FormItem>

              <Button
                type="submit"
                fullWidth
                isLoading={isSubmitting}
                loadingText="Sending..."
              >
                Send Reset Link
              </Button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-green-600 dark:text-green-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                Didn&apos;t receive the email?{' '}
                <button
                  type="button"
                  onClick={() => handleForgotPassword(getValues())}
                  className="text-primary font-semibold hover:underline"
                >
                  Click to resend
                </button>
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link
              href={signInUrl}
              className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
