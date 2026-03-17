'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Spinner, DotsSpinner } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return <Spinner />;
}

// Demo: Size
function SizeDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  );
}

// Demo: Color
function ColorDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="lg" className="text-primary" />
      <Spinner size="lg" className="text-emerald-500" />
      <Spinner size="lg" className="text-amber-500" />
      <Spinner size="lg" className="text-rose-500" />
      <Spinner size="lg" className="text-cyan-500" />
      <Spinner size="lg" className="text-purple-500" />
    </div>
  );
}

// Demo: Dots Spinner
function DotsDemo() {
  return (
    <div className="flex items-center gap-8">
      <div className="text-center">
        <DotsSpinner size="sm" />
        <p className="text-xs text-gray-500 mt-2">Small</p>
      </div>
      <div className="text-center">
        <DotsSpinner size="md" />
        <p className="text-xs text-gray-500 mt-2">Medium</p>
      </div>
      <div className="text-center">
        <DotsSpinner size="lg" />
        <p className="text-xs text-gray-500 mt-2">Large</p>
      </div>
      <div className="text-center">
        <DotsSpinner size="xl" />
        <p className="text-xs text-gray-500 mt-2">Extra Large</p>
      </div>
    </div>
  );
}

// Demo: With Text
function WithTextDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Spinner size="sm" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Loading...</span>
      </div>
      <div className="flex items-center gap-3">
        <Spinner size="md" className="text-emerald-500" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Processing your request...</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" />
        <span className="text-sm text-gray-600 dark:text-gray-400">Please wait</span>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Spinner',
  desc: 'Spinner indicates the loading state of a component or page.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage.', component: <BasicDemo /> },
  { mdName: 'Size', title: 'Size', desc: 'Different spinner sizes using the <code>size</code> prop.', component: <SizeDemo /> },
  { mdName: 'Color', title: 'Color', desc: 'Custom colors using Tailwind CSS text color classes.', component: <ColorDemo /> },
  { mdName: 'Dots', title: 'Dots Spinner', desc: 'Alternative spinner style using dots animation.', component: <DotsDemo /> },
  { mdName: 'WithText', title: 'With Text', desc: 'Spinner combined with loading text.', component: <WithTextDemo /> },
];

const demoApi = [
  {
    component: 'Spinner',
    api: [
      { propName: 'size', type: `<code>'xs' | 'sm' | 'md' | 'lg' | 'xl'</code>`, default: `<code>'md'</code>`, desc: 'Size of Spinner' },
      { propName: 'label', type: `<code>string</code>`, default: `<code>'Loading'</code>`, desc: 'Screen reader label' },
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional CSS classes' },
    ],
  },
  {
    component: 'DotsSpinner',
    api: [
      { propName: 'size', type: `<code>'xs' | 'sm' | 'md' | 'lg' | 'xl'</code>`, default: `<code>'md'</code>`, desc: 'Size of dots' },
      { propName: 'label', type: `<code>string</code>`, default: `<code>'Loading'</code>`, desc: 'Screen reader label' },
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional CSS classes' },
    ],
  },
];

export default function SpinnerPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
