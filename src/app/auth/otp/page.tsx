'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { OtpVerificationForm } from '@/components/auth';

export default function OtpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-muted/30">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold">
              R
            </div>
            <span className="text-xl font-bold">Rider UI</span>
          </Link>
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2">Verify Your Identity</h1>
          <p className="text-muted-foreground">
            We've sent a verification code to your email
          </p>
        </div>

        <OtpVerificationForm />

        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link href="/auth/sign-in" className="text-primary hover:underline inline-flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
