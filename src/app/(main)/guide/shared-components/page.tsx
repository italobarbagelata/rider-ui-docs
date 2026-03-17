'use client';

import { Card, CardContent, CardHeader, Badge, Button } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

const patterns = [
  {
    title: 'Form Pattern',
    description: 'Reusable form components with validation',
    code: `import { FormItem, Input, Button } from '@rider-ui/rider-ui';
import { useForm, Controller } from 'react-hook-form';

export function MyForm() {
  const { control, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FormItem label="Email" required>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input type="email" {...field} />
          )}
        />
      </FormItem>
      <Button type="submit">Submit</Button>
    </form>
  );
}`,
  },
  {
    title: 'Modal Pattern',
    description: 'Controlled modal with confirmation',
    code: `import { Dialog, DialogContent, Button } from '@rider-ui/rider-ui';

export function ConfirmDialog({ open, onClose, onConfirm }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <h2>Confirm Action</h2>
        <p>Are you sure you want to proceed?</p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={onConfirm}>Confirm</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}`,
  },
  {
    title: 'Table Pattern',
    description: 'Data table with sorting and filtering',
    code: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@rider-ui/rider-ui';

export function DataTable({ data }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.email}</TableCell>
            <TableCell>{row.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}`,
  },
];

const bestPractices = [
  { title: 'Use semantic HTML', description: 'Rider UI components are built with accessibility in mind' },
  { title: 'Leverage TypeScript', description: 'Full type safety for better developer experience' },
  { title: 'Follow composition patterns', description: 'Build complex UIs from simple, reusable components' },
  { title: 'Use CSS variables', description: 'Customize themes using CSS custom properties' },
];

export default function SharedComponentsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="secondary" className="mb-4">Patterns</Badge>
        <h1 className="text-3xl font-bold mb-4">Shared Components</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Common patterns and best practices for building reusable components with Rider UI.
        </p>
      </motion.div>

      {/* Best Practices */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Best Practices</h2>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bestPractices.map((practice, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{practice.title}</p>
                    <p className="text-xs text-muted-foreground">{practice.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Patterns */}
      <div className="space-y-6">
        {patterns.map((pattern, index) => (
          <motion.div
            key={pattern.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card>
              <CardHeader>
                <h3 className="font-semibold">{pattern.title}</h3>
                <p className="text-sm text-muted-foreground">{pattern.description}</p>
              </CardHeader>
              <CardContent>
                <div className="bg-muted rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm">
                    <code>{pattern.code}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
