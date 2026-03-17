'use client';

import { Tag } from '@rider-ui/rider-ui';
import DemoLayout from '@/components/docs/DemoLayout';

const demoHeader = {
  title: 'Tag',
  desc: 'Tags are used for labeling, categorization, or keywords.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Tag',
    desc: 'Tags with different colors.',
    component: (
      <div className="flex flex-wrap gap-2">
        <Tag>Default</Tag>
        <Tag color="primary">Primary</Tag>
        <Tag color="success">Success</Tag>
        <Tag color="warning">Warning</Tag>
        <Tag color="error">Error</Tag>
        <Tag color="info">Info</Tag>
      </div>
    ),
  },
  {
    mdName: 'Sizes',
    title: 'Tag Sizes',
    desc: 'Tags come in different sizes.',
    component: (
      <div className="flex flex-wrap items-center gap-2">
        <Tag size="sm" color="primary">Small</Tag>
        <Tag size="md" color="primary">Medium</Tag>
        <Tag size="lg" color="primary">Large</Tag>
      </div>
    ),
  },
  {
    mdName: 'Outline',
    title: 'Outline Tags',
    desc: 'Tags with outline variant.',
    component: (
      <div className="flex flex-wrap gap-2">
        <Tag variant="outline">Default</Tag>
        <Tag variant="outline" color="primary">Primary</Tag>
        <Tag variant="outline" color="success">Success</Tag>
        <Tag variant="outline" color="error">Error</Tag>
      </div>
    ),
  },
  {
    mdName: 'Closable',
    title: 'Closable Tag',
    desc: 'Tags with close button.',
    component: (
      <div className="flex flex-wrap gap-2">
        <Tag closable onClose={() => alert('Closed!')}>Closable</Tag>
        <Tag color="primary" closable onClose={() => {}}>Primary</Tag>
        <Tag color="success" closable onClose={() => {}}>Success</Tag>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Tag',
    api: [
      { propName: 'color', type: `<code>'default'</code> | <code>'primary'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code> | <code>'info'</code>`, default: `<code>'default'</code>`, desc: 'Tag color' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Tag size' },
      { propName: 'variant', type: `<code>'solid'</code> | <code>'outline'</code>`, default: `<code>'solid'</code>`, desc: 'Tag variant' },
      { propName: 'closable', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Show close button' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Close callback' },
    ],
  },
];

export default function TagPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
