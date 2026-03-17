'use client';

import { Card, CardContent, CardHeader, Badge, Button } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

const sections = [
  {
    title: 'Getting Started',
    description: 'Learn how to install and set up Rider UI in your project.',
    items: [
      { title: 'Installation', description: 'Install Rider UI using npm or yarn' },
      { title: 'Quick Start', description: 'Create your first component' },
      { title: 'TypeScript', description: 'Full TypeScript support out of the box' },
    ],
  },
  {
    title: 'Theming',
    description: 'Customize the look and feel of your application.',
    items: [
      { title: 'Dark Mode', description: 'Built-in dark mode support' },
      { title: 'Colors', description: 'Customize the color palette' },
      { title: 'Typography', description: 'Font and text customization' },
    ],
  },
  {
    title: 'Components',
    description: 'Explore 48+ pre-built components.',
    items: [
      { title: 'Primitives', description: 'Button, Input, Card, and more' },
      { title: 'Layout', description: 'Container, Stack, Grid' },
      { title: 'Feedback', description: 'Alert, Toast, Progress' },
    ],
  },
];

export default function DocumentationPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="secondary" className="mb-4">Documentation</Badge>
        <h1 className="text-3xl font-bold mb-4">Rider UI Documentation</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Learn how to build beautiful applications with Rider UI. Our comprehensive documentation covers everything from installation to advanced customization.
        </p>
      </motion.div>

      {/* Quick Install */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Quick Install</h2>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-4 font-mono text-sm">
              <code>npm install @rider-ui/rider-ui</code>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Or use yarn: <code className="bg-muted px-2 py-1 rounded">yarn add @rider-ui/rider-ui</code>
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className="h-full">
              <CardHeader>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-sm text-muted-foreground">{section.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                      <div>
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Usage Example */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Basic Usage</h2>
            <p className="text-sm text-muted-foreground">Import and use components in your React application</p>
          </CardHeader>
          <CardContent>
            <div className="bg-muted rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import { Button, Card, Input } from '@rider-ui/rider-ui';

export default function MyApp() {
  return (
    <Card>
      <Input placeholder="Enter your email" />
      <Button>Subscribe</Button>
    </Card>
  );
}`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Resources */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Additional Resources</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="#" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <h4 className="font-medium mb-1">GitHub</h4>
                <p className="text-sm text-muted-foreground">View source code and contribute</p>
              </a>
              <a href="#" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <h4 className="font-medium mb-1">Discord</h4>
                <p className="text-sm text-muted-foreground">Join our community</p>
              </a>
              <a href="#" className="p-4 rounded-lg bg-muted hover:bg-muted/80 transition-colors">
                <h4 className="font-medium mb-1">Examples</h4>
                <p className="text-sm text-muted-foreground">Browse example projects</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
