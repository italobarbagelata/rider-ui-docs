'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Divider } from '@rider-ui/rider-ui';

// Demo: Basic Divider
function BasicDemo() {
  return (
    <div className="space-y-4">
      <p>Content above the divider</p>
      <Divider />
      <p>Content below the divider</p>
    </div>
  );
}

const basicCode = `<div className="space-y-4">
  <p>Content above the divider</p>
  <Divider />
  <p>Content below the divider</p>
</div>`;

// Demo: With Label
function WithLabelDemo() {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <p>Section 1</p>
        <Divider label="OR" />
        <p>Section 2</p>
      </div>

      <div className="space-y-4 mt-8">
        <p>Another section</p>
        <Divider label="Continue reading" />
        <p>More content here</p>
      </div>
    </div>
  );
}

const withLabelCode = `<Divider label="OR" />

<Divider label="Continue reading" />`;

// Demo: Orientation
function OrientationDemo() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Horizontal (default):</p>
        <Divider orientation="horizontal" />
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">Vertical:</p>
        <div className="flex items-center h-12 gap-4">
          <span>Item 1</span>
          <Divider orientation="vertical" />
          <span>Item 2</span>
          <Divider orientation="vertical" />
          <span>Item 3</span>
        </div>
      </div>
    </div>
  );
}

const orientationCode = `{/* Horizontal divider (default) */}
<Divider orientation="horizontal" />

{/* Vertical divider */}
<div className="flex items-center h-12 gap-4">
  <span>Item 1</span>
  <Divider orientation="vertical" />
  <span>Item 2</span>
  <Divider orientation="vertical" />
  <span>Item 3</span>
</div>`;

// Demo: Decorative vs Semantic
function SemanticDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Decorative (default, no semantic meaning):</p>
        <Divider decorative={true} />
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">Semantic separator (with role="separator"):</p>
        <Divider decorative={false} />
      </div>
    </div>
  );
}

const semanticCode = `{/* Decorative divider - purely visual, no semantic meaning */}
<Divider decorative={true} />

{/* Semantic separator - has role="separator" for accessibility */}
<Divider decorative={false} />`;

const demoHeader = {
  title: 'Divider',
  desc: 'A visual separator used to divide content into sections. Supports horizontal and vertical orientations with optional labels.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'A simple horizontal divider to separate content.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'WithLabel',
    title: 'With Label',
    desc: 'Add a text label in the middle of the divider for contextual separation.',
    component: <WithLabelDemo />,
    code: withLabelCode,
  },
  {
    mdName: 'Orientation',
    title: 'Orientation',
    desc: 'Use <code>orientation="vertical"</code> for vertical dividers, useful for separating inline elements.',
    component: <OrientationDemo />,
    code: orientationCode,
  },
  {
    mdName: 'Semantic',
    title: 'Decorative vs Semantic',
    desc: 'Set <code>decorative={false}</code> to add <code>role="separator"</code> for screen readers.',
    component: <SemanticDemo />,
    code: semanticCode,
  },
];

const demoApi = [
  {
    component: 'Divider',
    api: [
      {
        propName: 'orientation',
        type: `<code>'horizontal'</code> | <code>'vertical'</code>`,
        default: `<code>'horizontal'</code>`,
        desc: 'The orientation of the divider',
      },
      {
        propName: 'decorative',
        type: `<code>boolean</code>`,
        default: `<code>true</code>`,
        desc: 'When true, the divider has no semantic meaning (role="none")',
      },
      {
        propName: 'label',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Text label to display in the middle (horizontal only)',
      },
      {
        propName: 'className',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Additional CSS classes',
      },
    ],
  },
];

export default function DividerPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
