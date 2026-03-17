'use client';

import { motion } from 'framer-motion';
import { Button, Card, CardContent, Badge, Progress } from '@rider-ui/rider-ui';

export default function ComponentShowcase() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Component Preview</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A glimpse of the components available in Rider UI
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Buttons showcase */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-2">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </CardContent>
          </Card>

          {/* Badges showcase */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Badges</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="error">Error</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Progress showcase */}
          <Card>
            <CardContent className="p-6 space-y-4">
              <h3 className="font-semibold mb-4">Progress</h3>
              <div className="space-y-3">
                <Progress value={25} />
                <Progress value={50} />
                <Progress value={75} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
