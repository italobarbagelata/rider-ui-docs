'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent, Badge, Button } from '@rider-ui/rider-ui';

const blocks = [
  {
    title: 'Authentication',
    description: 'Sign in, sign up, forgot password, and OTP verification forms.',
    href: '/blocks/auth',
    count: 4,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    color: 'bg-blue-500',
  },
  {
    title: 'Forms',
    description: 'Customer forms, product forms, and other data entry templates.',
    href: '/blocks/forms',
    count: 2,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: 'bg-green-500',
  },
  {
    title: 'Chat',
    description: 'Interactive chat box component with message history and typing indicators.',
    href: '/blocks/chat',
    count: 1,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    color: 'bg-purple-500',
  },
];

export default function BlocksPage() {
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
            <span className="font-medium">Blocks</span>
          </div>
          <Link href="/ui-components">
            <Button variant="outline" size="sm">
              View Components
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
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">Pre-built Templates</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Ready-to-Use Blocks
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Copy and paste these production-ready blocks into your project.
            Built with Rider UI components, fully customizable and responsive.
          </p>
        </motion.div>

        {/* Blocks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blocks.map((block, index) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={block.href}>
                <Card className="h-full hover:shadow-lg transition-shadow group cursor-pointer">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-xl ${block.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                      {block.icon}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{block.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {block.count} blocks
                      </Badge>
                    </div>
                    <p className="text-muted-foreground">
                      {block.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground">
            More blocks coming soon: Dashboards, E-commerce, Marketing pages, and more!
          </p>
        </motion.div>
      </main>
    </div>
  );
}
