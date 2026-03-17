'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Card, CardContent, CardHeader, Alert } from '@rider-ui/rider-ui';

interface OtpVerificationFormProps {
  email?: string;
  onSubmit?: (otp: string) => Promise<void>;
  onResend?: () => Promise<void>;
  signInUrl?: string;
  length?: number;
}

export default function OtpVerificationForm({
  email = 'user@example.com',
  onSubmit,
  onResend,
  signInUrl = '/blocks/auth/sign-in',
  length = 6,
}: OtpVerificationFormProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''));
  const [isSubmitting, setSubmitting] = useState(false);
  const [isResending, setResending] = useState(false);
  const [message, setMessage] = useState('');
  const [countdown, setCountdown] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split('').forEach((char, index) => {
      if (index < length) newOtp[index] = char;
    });
    setOtp(newOtp);

    const focusIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[focusIndex]?.focus();
  };

  const handleVerify = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== length) {
      setMessage('Please enter the complete verification code');
      return;
    }

    setSubmitting(true);
    setMessage('');
    try {
      if (onSubmit) {
        await onSubmit(otpValue);
      } else {
        // Demo mode
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setMessage('Demo: Verification successful!');
      }
    } catch (error) {
      setMessage('Invalid verification code. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    try {
      if (onResend) {
        await onResend();
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
      setCountdown(60);
      setMessage('');
    } finally {
      setResending(false);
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
          <h2 className="text-2xl font-bold">Verify your email</h2>
          <p className="text-muted-foreground mt-1">
            We&apos;ve sent a {length}-digit code to{' '}
            <span className="font-medium text-foreground">{email}</span>
          </p>
        </CardHeader>
        <CardContent className="pt-6">
          {message && (
            <Alert
              className="mb-4"
              variant={message.includes('successful') ? 'success' : 'error'}
            >
              {message}
            </Alert>
          )}

          <div className="space-y-6">
            <div className="flex justify-center gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 text-center text-xl font-semibold border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              ))}
            </div>

            <Button
              fullWidth
              onClick={handleVerify}
              isLoading={isSubmitting}
              loadingText="Verifying..."
            >
              Verify Email
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Didn&apos;t receive the code?{' '}
                {countdown > 0 ? (
                  <span className="text-foreground">Resend in {countdown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={isResending}
                    className="text-primary font-semibold hover:underline disabled:opacity-50"
                  >
                    {isResending ? 'Sending...' : 'Resend code'}
                  </button>
                )}
              </p>
            </div>
          </div>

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
