'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Badge } from '@rider-ui/rider-ui';
import { SignInForm, SignUpForm, ForgotPasswordForm, OtpVerificationForm } from '@/components/auth';

const authBlocks = [
  { id: 'sign-in', label: 'Sign In', component: SignInForm },
  { id: 'sign-up', label: 'Sign Up', component: SignUpForm },
  { id: 'forgot-password', label: 'Forgot Password', component: ForgotPasswordForm },
  { id: 'otp', label: 'OTP Verification', component: OtpVerificationForm },
];

export default function AuthBlocksPage() {
  const [activeBlock, setActiveBlock] = useState('sign-in');
  const ActiveComponent = authBlocks.find((b) => b.id === activeBlock)?.component || SignInForm;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
                R
              </div>
              <span className="font-bold text-lg">Rider UI</span>
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/blocks" className="hover:text-foreground transition-colors">
              Blocks
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="font-medium">Authentication</span>
          </div>
          <Link href="/blocks">
            <Button variant="outline" size="sm">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Blocks
            </Button>
          </Link>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Authentication</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Authentication Blocks
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Complete authentication flows ready to integrate into your application.
          </p>
        </motion.div>

        {/* Block Selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-muted rounded-lg p-1">
            {authBlocks.map((block) => (
              <button
                key={block.id}
                onClick={() => setActiveBlock(block.id)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeBlock === block.id
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {block.label}
              </button>
            ))}
          </div>
        </div>

        {/* Preview */}
        <motion.div
          key={activeBlock}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center py-12 bg-muted/30 rounded-2xl"
        >
          <ActiveComponent />
        </motion.div>

        {/* Usage */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Usage</h2>
          <div className="bg-muted rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm">
              <code>{`import { ${authBlocks.find((b) => b.id === activeBlock)?.component.name} } from '@/components/auth';

export default function MyPage() {
  return (
    <${authBlocks.find((b) => b.id === activeBlock)?.component.name}
      onSubmit={async (data) => {
        // Handle form submission
        console.log(data);
      }}
    />
  );
}`}</code>
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}
