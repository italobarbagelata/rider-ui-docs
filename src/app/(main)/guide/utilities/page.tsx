'use client';

import { Card, CardContent, CardHeader, Badge } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

const utilities = [
  {
    category: 'Hooks',
    items: [
      { name: 'useDisclosure', description: 'Manage open/close state for modals and dropdowns', code: 'const { isOpen, onOpen, onClose, onToggle } = useDisclosure();' },
      { name: 'useMediaQuery', description: 'Responsive breakpoint detection', code: 'const isMobile = useMediaQuery("(max-width: 768px)");' },
      { name: 'useDebounce', description: 'Debounce values for search inputs', code: 'const debouncedValue = useDebounce(searchTerm, 300);' },
      { name: 'useLocalStorage', description: 'Persist state in localStorage', code: 'const [theme, setTheme] = useLocalStorage("theme", "light");' },
    ],
  },
  {
    category: 'Helpers',
    items: [
      { name: 'cn()', description: 'Merge Tailwind classes conditionally', code: 'cn("base-class", isActive && "active-class")' },
      { name: 'formatDate()', description: 'Format dates consistently', code: 'formatDate(new Date(), "MMM d, yyyy")' },
      { name: 'formatCurrency()', description: 'Format numbers as currency', code: 'formatCurrency(1234.56, "USD")' },
      { name: 'truncate()', description: 'Truncate text with ellipsis', code: 'truncate("Long text here", 20)' },
    ],
  },
  {
    category: 'Constants',
    items: [
      { name: 'BREAKPOINTS', description: 'Responsive breakpoint values', code: '{ sm: 640, md: 768, lg: 1024, xl: 1280 }' },
      { name: 'COLORS', description: 'Theme color palette', code: '{ primary: "hsl(var(--primary))", ... }' },
      { name: 'ANIMATIONS', description: 'Framer Motion presets', code: '{ fadeIn: { initial: {...}, animate: {...} } }' },
    ],
  },
];

export default function UtilitiesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Badge variant="secondary" className="mb-4">Utilities</Badge>
        <h1 className="text-3xl font-bold mb-4">Utilities</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Helper functions, hooks, and constants to speed up your development workflow.
        </p>
      </motion.div>

      {/* Utilities by Category */}
      {utilities.map((category, categoryIndex) => (
        <motion.div
          key={category.category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + categoryIndex * 0.1 }}
        >
          <Card>
            <CardHeader>
              <h2 className="font-semibold">{category.category}</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {category.items.map((item, index) => (
                  <div key={item.name} className="p-4 rounded-lg bg-muted/50">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-mono text-sm font-semibold text-primary">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    <div className="bg-muted rounded p-2 mt-2">
                      <code className="text-xs">{item.code}</code>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}

      {/* Installation */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Using Utilities</h2>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Import utilities directly from the package:
            </p>
            <div className="bg-muted rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import { cn, useDisclosure, formatDate } from '@rider-ui/rider-ui';

// Use in your components
const { isOpen, onToggle } = useDisclosure();

<button className={cn("btn", isActive && "btn-active")}>
  {formatDate(date)}
</button>`}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
