'use client';

import { Badge } from '@rider-ui/rider-ui';
import DemoLayout from '@/components/docs/DemoLayout';

const demoHeader = {
  title: 'Badge',
  desc: 'Badges are used to highlight status, counts, or labels.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Badge',
    desc: 'Simple badges with different variants.',
    component: (
      <div className="flex flex-wrap gap-3">
        <Badge>Default</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="info">Info</Badge>
      </div>
    ),
  },
  {
    mdName: 'Secondary',
    title: 'Secondary & Outline',
    desc: 'Alternative badge styles.',
    component: (
      <div className="flex flex-wrap gap-3">
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="outline">Outline</Badge>
      </div>
    ),
  },
  {
    mdName: 'Sizes',
    title: 'Badge Sizes',
    desc: 'Badges come in different sizes.',
    component: (
      <div className="flex flex-wrap items-center gap-3">
        <Badge size="sm">Small</Badge>
        <Badge size="md">Medium</Badge>
        <Badge size="lg">Large</Badge>
      </div>
    ),
  },
  {
    mdName: 'WithDot',
    title: 'Badge with Dot',
    desc: 'Badges can include a dot indicator.',
    component: (
      <div className="flex flex-wrap gap-3">
        <Badge dot>Default</Badge>
        <Badge variant="success" dot>Online</Badge>
        <Badge variant="error" dot>Offline</Badge>
        <Badge variant="warning" dot>Away</Badge>
      </div>
    ),
  },
  {
    mdName: 'Removable',
    title: 'Removable Badge',
    desc: 'Badges with a remove button.',
    component: (
      <div className="flex flex-wrap gap-3">
        <Badge onRemove={() => alert('Removed!')}>Removable</Badge>
        <Badge variant="success" onRemove={() => {}}>Tag 1</Badge>
        <Badge variant="info" onRemove={() => {}}>Tag 2</Badge>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Badge',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'secondary'</code> | <code>'outline'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code> | <code>'info'</code>`, default: `<code>'default'</code>`, desc: 'Badge variant' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Badge size' },
      { propName: 'dot', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Show dot indicator' },
      { propName: 'onRemove', type: `<code>() => void</code>`, default: '-', desc: 'Remove button handler' },
    ],
  },
];

export default function BadgePage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
