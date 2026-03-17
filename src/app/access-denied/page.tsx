'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Card, CardContent } from '@rider-ui/rider-ui';

const errorPages = [
  {
    code: '403',
    title: 'Forbidden',
    description: 'You don\'t have permission to access this resource.',
    href: '/access-denied/403',
  },
  {
    code: '404',
    title: 'Not Found',
    description: 'The page you\'re looking for doesn\'t exist.',
    href: '/access-denied/404',
  },
  {
    code: '500',
    title: 'Server Error',
    description: 'Something went wrong on our end.',
    href: '/access-denied/500',
  },
];

export default function AccessDeniedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Error Pages</h1>
          <p className="text-muted-foreground">
            Pre-built error pages for common HTTP status codes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {errorPages.map((error, index) => (
            <motion.div
              key={error.code}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={error.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <CardContent className="p-6 text-center">
                    <div className="text-6xl font-bold text-primary mb-4">{error.code}</div>
                    <h3 className="text-xl font-semibold mb-2">{error.title}</h3>
                    <p className="text-sm text-muted-foreground">{error.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/">
            <Button variant="outline">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
