'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, Badge } from '@rider-ui/rider-ui';
import { ChatBox } from '@/components/view';

const demoMessages = [
  {
    id: '1',
    content: 'Hello! How can I help you today?',
    sender: 'bot' as const,
    timestamp: new Date(Date.now() - 60000),
  },
  {
    id: '2',
    content: 'I have a question about Rider UI components.',
    sender: 'user' as const,
    timestamp: new Date(Date.now() - 30000),
  },
  {
    id: '3',
    content: 'Of course! Rider UI offers 48+ components including buttons, cards, forms, and more. What would you like to know specifically?',
    sender: 'bot' as const,
    timestamp: new Date(),
  },
];

export default function ChatBlocksPage() {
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
            <span className="font-medium">Chat</span>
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
          <Badge variant="secondary" className="mb-4">Chat</Badge>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Chat Block
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Interactive chat interface with message history, typing indicators, and real-time updates.
          </p>
        </motion.div>

        {/* Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex justify-center py-12 bg-muted/30 rounded-2xl"
        >
          <ChatBox
            title="Support Chat"
            subtitle="Online - Typically replies instantly"
            initialMessages={demoMessages}
            botName="Support Bot"
            userName="You"
          />
        </motion.div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Real-time Messages',
              description: 'Instant message delivery with smooth animations',
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
            },
            {
              title: 'Typing Indicators',
              description: 'Shows when the other party is typing',
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              ),
            },
            {
              title: 'Customizable',
              description: 'Easy to customize with your own branding',
              icon: (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              ),
            },
          ].map((feature) => (
            <div key={feature.title} className="p-6 bg-background rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Usage */}
        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Usage</h2>
          <div className="bg-muted rounded-lg p-4 overflow-x-auto">
            <pre className="text-sm">
              <code>{`import { ChatBox } from '@/components/view';

export default function MyPage() {
  return (
    <ChatBox
      title="Support Chat"
      subtitle="Online"
      botName="Support Bot"
      onSendMessage={async (message) => {
        // Call your API to get a response
        const response = await fetch('/api/chat', {
          method: 'POST',
          body: JSON.stringify({ message }),
        });
        const data = await response.json();
        return data.reply;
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
