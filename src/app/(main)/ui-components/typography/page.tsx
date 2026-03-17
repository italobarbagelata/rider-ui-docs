'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Text, Heading, Paragraph, Code } from '@rider-ui/rider-ui';

const demoHeader = {
  title: 'Typography',
  desc: 'Typography components for consistent text styling.',
};

const demos = [
  {
    mdName: 'Headings',
    title: 'Headings',
    desc: 'Heading component with different levels.',
    component: (
      <div className="space-y-4">
        <Heading level={1}>Heading 1</Heading>
        <Heading level={2}>Heading 2</Heading>
        <Heading level={3}>Heading 3</Heading>
        <Heading level={4}>Heading 4</Heading>
        <Heading level={5}>Heading 5</Heading>
        <Heading level={6}>Heading 6</Heading>
      </div>
    ),
  },
  {
    mdName: 'Text',
    title: 'Text',
    desc: 'Text component with different sizes.',
    component: (
      <div className="space-y-2">
        <Text size="xs">Extra small text</Text>
        <Text size="sm">Small text</Text>
        <Text size="base">Base text (default)</Text>
        <Text size="lg">Large text</Text>
        <Text size="xl">Extra large text</Text>
      </div>
    ),
  },
  {
    mdName: 'TextVariants',
    title: 'Text Variants',
    desc: 'Text with different weights and styles.',
    component: (
      <div className="space-y-2">
        <Text weight="light">Light weight</Text>
        <Text weight="normal">Normal weight</Text>
        <Text weight="medium">Medium weight</Text>
        <Text weight="semibold">Semibold weight</Text>
        <Text weight="bold">Bold weight</Text>
        <Text className="italic">Italic text</Text>
        <Text decoration="underline">Underlined text</Text>
        <Text decoration="line-through">Strikethrough text</Text>
      </div>
    ),
  },
  {
    mdName: 'Paragraph',
    title: 'Paragraph',
    desc: 'Paragraph component for body text.',
    component: (
      <div className="max-w-lg space-y-4">
        <Paragraph>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam, quis nostrud exercitation ullamco laboris.
        </Paragraph>
        <Paragraph color="muted">
          This is a muted paragraph with secondary text color. Perfect for
          helper text or less important information.
        </Paragraph>
      </div>
    ),
  },
  {
    mdName: 'Code',
    title: 'Code',
    desc: 'Code component for inline code snippets.',
    component: (
      <div className="space-y-4">
        <Text>
          Run <Code>npm install @rider-ui/rider-ui</Code> to get started.
        </Text>
        <Text>
          Use the <Code>useState</Code> hook for state management.
        </Text>
      </div>
    ),
  },
  {
    mdName: 'Colors',
    title: 'Text Colors',
    desc: 'Text with different semantic colors.',
    component: (
      <div className="space-y-2">
        <Text color="default">Default color</Text>
        <Text color="primary">Primary color</Text>
        <Text color="secondary">Secondary color</Text>
        <Text color="success">Success color</Text>
        <Text color="warning">Warning color</Text>
        <Text color="error">Error color</Text>
        <Text color="muted">Muted color</Text>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Heading',
    api: [
      { propName: 'level', type: '<code>1 | 2 | 3 | 4 | 5 | 6</code>', default: '<code>1</code>', desc: 'Heading level (h1-h6)' },
      { propName: 'as', type: '<code>string</code>', default: '-', desc: 'Override the HTML element' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Heading content' },
    ],
  },
  {
    component: 'Text',
    api: [
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'base'</code> | <code>'lg'</code> | <code>'xl'</code>`, default: `<code>'base'</code>`, desc: 'Text size' },
      { propName: 'weight', type: `<code>'light'</code> | <code>'normal'</code> | <code>'medium'</code> | <code>'semibold'</code> | <code>'bold'</code>`, default: `<code>'normal'</code>`, desc: 'Font weight' },
      { propName: 'color', type: `<code>'default'</code> | <code>'secondary'</code> | <code>'muted'</code> | <code>'primary'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code> | <code>'info'</code>`, default: `<code>'default'</code>`, desc: 'Text color' },
      { propName: 'decoration', type: `<code>'none'</code> | <code>'underline'</code> | <code>'line-through'</code>`, default: `<code>'none'</code>`, desc: 'Text decoration' },
      { propName: 'align', type: `<code>'left'</code> | <code>'center'</code> | <code>'right'</code> | <code>'justify'</code>`, default: `<code>'left'</code>`, desc: 'Text alignment' },
      { propName: 'truncate', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Truncate text with ellipsis' },
      { propName: 'lineClamp', type: '<code>number</code>', default: '-', desc: 'Number of lines before truncating' },
    ],
  },
  {
    component: 'Paragraph',
    api: [
      { propName: '...props', type: '-', default: '-', desc: 'All Text props are supported (renders as <p>)' },
    ],
  },
  {
    component: 'Code',
    api: [
      { propName: 'variant', type: `<code>'inline'</code> | <code>'block'</code>`, default: `<code>'inline'</code>`, desc: 'Code display style' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Code content' },
    ],
  },
];

export default function TypographyPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
