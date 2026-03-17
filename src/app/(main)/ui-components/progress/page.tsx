'use client';

import { useState } from 'react';
import { Progress } from '@rider-ui/rider-ui';
import DemoLayout from '@/components/docs/DemoLayout';

// Demo: Progress Bar
function ProgressBarDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Progress value={30} />
      <Progress value={60} />
      <Progress value={100} />
    </div>
  );
}

// Demo: Variants
function VariantsDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Progress value={40} variant="default" />
      <Progress value={60} variant="success" />
      <Progress value={80} variant="warning" />
      <Progress value={100} variant="error" />
      <Progress value={50} variant="info" />
    </div>
  );
}

// Demo: Size
function SizeDemo() {
  return (
    <div className="space-y-6 max-w-md">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Small</p>
        <Progress value={60} size="sm" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Medium (default)</p>
        <Progress value={60} size="md" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Large</p>
        <Progress value={60} size="lg" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Extra Large</p>
        <Progress value={60} size="xl" />
      </div>
    </div>
  );
}

// Demo: With Label
function LabelDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Progress value={60} showValue />
      <Progress value={80} label="Uploading..." showValue />
      <Progress value={45} label="Processing" showValue variant="info" />
    </div>
  );
}

// Demo: Indeterminate
function IndeterminateDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Progress indeterminate />
      <Progress indeterminate variant="success" />
      <Progress indeterminate label="Loading..." />
    </div>
  );
}

// Demo: Dynamic
function DynamicDemo() {
  const [value, setValue] = useState(30);

  const increase = () => setValue(Math.min(value + 10, 100));
  const decrease = () => setValue(Math.max(value - 10, 0));

  return (
    <div className="space-y-4 max-w-md">
      <Progress value={value} showValue />
      <div className="flex gap-2">
        <button
          onClick={decrease}
          className="px-4 py-2 bg-muted rounded-lg hover:opacity-90"
        >
          - 10%
        </button>
        <button
          onClick={increase}
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90"
        >
          + 10%
        </button>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Progress',
  desc: 'A Progress loader shows the progression of an operation flow in visual way.',
};

const demos = [
  { mdName: 'ProgressBar', title: 'Progress Bar', desc: 'Progress bar is controlled by <code>value</code> prop.', component: <ProgressBarDemo /> },
  { mdName: 'Variants', title: 'Variants', desc: 'Progress bars with different color variants.', component: <VariantsDemo /> },
  { mdName: 'Size', title: 'Size', desc: 'Adjust progress size via <code>size</code> prop.', component: <SizeDemo /> },
  { mdName: 'Label', title: 'With Label', desc: 'Display label and percentage with <code>label</code> and <code>showValue</code>.', component: <LabelDemo /> },
  { mdName: 'Indeterminate', title: 'Indeterminate', desc: 'For unknown progress use <code>indeterminate</code> state.', component: <IndeterminateDemo /> },
  { mdName: 'Dynamic', title: 'Dynamic', desc: 'Example of dynamic progress.', component: <DynamicDemo /> },
];

const demoApi = [
  {
    component: 'Progress',
    api: [
      { propName: 'value', type: `<code>number</code>`, default: `<code>0</code>`, desc: 'Current value (0-100)' },
      { propName: 'max', type: `<code>number</code>`, default: `<code>100</code>`, desc: 'Maximum value' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code> | <code>'info'</code>`, default: `<code>'default'</code>`, desc: 'Progress color variant' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code>`, default: `<code>'md'</code>`, desc: 'Size of progress bar' },
      { propName: 'showValue', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Show percentage label' },
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Label text' },
      { propName: 'indeterminate', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Indeterminate loading state' },
    ],
  },
];

export default function ProgressPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
