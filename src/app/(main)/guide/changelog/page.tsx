'use client';

import { Card, CardContent, CardHeader, Badge } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

const releases: Array<{
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  changes: Array<{ type: string; description: string }>;
}> = [
  {
    version: '1.0.0',
    date: 'March 2024',
    type: 'major',
    changes: [
      { type: 'feature', description: 'Initial stable release with 48+ components' },
      { type: 'feature', description: 'Full TypeScript support' },
      { type: 'feature', description: 'Dark mode out of the box' },
      { type: 'feature', description: 'Tailwind CSS integration' },
      { type: 'docs', description: 'Complete documentation with examples' },
    ],
  },
  {
    version: '0.9.0',
    date: 'February 2024',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added Dashboard layouts and blocks' },
      { type: 'feature', description: 'New Calendar and Chat components' },
      { type: 'improvement', description: 'Improved accessibility across all components' },
      { type: 'fix', description: 'Fixed Dialog focus trap issues' },
    ],
  },
  {
    version: '0.8.0',
    date: 'January 2024',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added Table component with sorting' },
      { type: 'feature', description: 'New Form components (FormItem, FormControl)' },
      { type: 'improvement', description: 'Better mobile responsiveness' },
      { type: 'fix', description: 'Fixed Toast stacking behavior' },
      { type: 'fix', description: 'Resolved SSR hydration warnings' },
    ],
  },
  {
    version: '0.7.0',
    date: 'December 2023',
    type: 'minor',
    changes: [
      { type: 'feature', description: 'Added Progress and Skeleton components' },
      { type: 'feature', description: 'New Popover and Tooltip components' },
      { type: 'improvement', description: 'Reduced bundle size by 20%' },
      { type: 'breaking', description: 'Button prop "type" renamed to "variant"' },
    ],
  },
];

const changeTypeColors = {
  feature: 'bg-green-500/10 text-green-500',
  improvement: 'bg-blue-500/10 text-blue-500',
  fix: 'bg-orange-500/10 text-orange-500',
  breaking: 'bg-red-500/10 text-red-500',
  docs: 'bg-purple-500/10 text-purple-500',
};

const versionTypeColors = {
  major: 'error',
  minor: 'secondary',
  patch: 'outline',
} as const;

export default function ChangelogPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="secondary" className="mb-4">Changelog</Badge>
        <h1 className="text-3xl font-bold mb-4">Changelog</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Track all changes, improvements, and bug fixes across Rider UI versions.
        </p>
      </motion.div>

      {/* Legend */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex flex-wrap gap-4">
          {Object.entries(changeTypeColors).map(([type, className]) => (
            <div key={type} className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${className}`}>
                {type}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Releases */}
      <div className="space-y-6">
        {releases.map((release, index) => (
          <motion.div
            key={release.version}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <h3 className="text-xl font-bold">v{release.version}</h3>
                  <Badge variant={versionTypeColors[release.type]}>
                    {release.type}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{release.date}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {release.changes.map((change, changeIndex) => (
                    <li key={changeIndex} className="flex items-start gap-3">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize flex-shrink-0 ${changeTypeColors[change.type as keyof typeof changeTypeColors]}`}>
                        {change.type}
                      </span>
                      <span className="text-sm">{change.description}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Subscribe */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
        <Card className="bg-primary/5">
          <CardContent className="p-6 text-center">
            <h3 className="font-semibold mb-2">Stay Updated</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to our newsletter to get notified about new releases and updates.
            </p>
            <div className="flex gap-2 max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
