'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Button, ToastProvider, useToast } from '@rider-ui/rider-ui';

// Wrapper to provide toast context for demos
function ToastDemoWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider position="top-right">
      {children as any}
    </ToastProvider>
  );
}

// Demo: Basic Toast
function BasicDemo() {
  const { addToast } = useToast();

  return (
    <Button onClick={() => addToast({ title: 'Notification', description: 'This is a toast message.' })}>
      Show Toast
    </Button>
  );
}

// Demo: Toast Variants
function VariantsDemo() {
  const { addToast } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={() => addToast({ title: 'Default', description: 'Default toast message.', variant: 'default' })}>
        Default
      </Button>
      <Button variant="secondary" onClick={() => addToast({ title: 'Success', description: 'Operation completed successfully!', variant: 'success' })}>
        Success
      </Button>
      <Button variant="secondary" onClick={() => addToast({ title: 'Info', description: 'Here is some information.', variant: 'info' })}>
        Info
      </Button>
      <Button variant="secondary" onClick={() => addToast({ title: 'Warning', description: 'Please review your input.', variant: 'warning' })}>
        Warning
      </Button>
      <Button variant="destructive" onClick={() => addToast({ title: 'Error', description: 'Something went wrong!', variant: 'error' })}>
        Error
      </Button>
    </div>
  );
}

// Demo: Duration
function DurationDemo() {
  const { addToast } = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => addToast({ description: 'Dismisses in 2 seconds', duration: 2000 })}>
        2 seconds
      </Button>
      <Button variant="outline" onClick={() => addToast({ description: 'Dismisses in 5 seconds', duration: 5000 })}>
        5 seconds
      </Button>
      <Button variant="outline" onClick={() => addToast({ description: 'Dismisses in 10 seconds', duration: 10000 })}>
        10 seconds
      </Button>
    </div>
  );
}

// Demo: With Action
function WithActionDemo() {
  const { addToast, removeToast } = useToast();

  const showToastWithAction = () => {
    addToast({
      title: 'File uploaded',
      description: 'Your file has been uploaded successfully.',
      variant: 'success',
      action: (
        <Button size="sm" variant="outline" onClick={() => alert('Undo clicked!')}>
          Undo
        </Button>
      ),
    });
  };

  return (
    <Button onClick={showToastWithAction}>
      Show Toast with Action
    </Button>
  );
}

// Demo: Clear All
function ClearAllDemo() {
  const { addToast, clearToasts } = useToast();

  const addMultiple = () => {
    addToast({ title: 'Toast 1', description: 'First toast message' });
    setTimeout(() => addToast({ title: 'Toast 2', description: 'Second toast message' }), 200);
    setTimeout(() => addToast({ title: 'Toast 3', description: 'Third toast message' }), 400);
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button onClick={addMultiple}>Add Multiple Toasts</Button>
      <Button variant="destructive" onClick={clearToasts}>Clear All</Button>
    </div>
  );
}

const demoHeader = {
  title: 'Toast',
  desc: 'Toast notifications for displaying brief messages to users.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Basic toast notification.',
    component: <ToastDemoWrapper><BasicDemo /></ToastDemoWrapper>,
  },
  {
    mdName: 'Variants',
    title: 'Variants',
    desc: 'Toast supports <code>default</code>, <code>success</code>, <code>info</code>, <code>warning</code>, and <code>error</code> variants.',
    component: <ToastDemoWrapper><VariantsDemo /></ToastDemoWrapper>,
  },
  {
    mdName: 'Duration',
    title: 'Duration',
    desc: 'Control how long the toast stays visible with the <code>duration</code> prop (in milliseconds).',
    component: <ToastDemoWrapper><DurationDemo /></ToastDemoWrapper>,
  },
  {
    mdName: 'WithAction',
    title: 'With Action',
    desc: 'Add an action button to the toast using the <code>action</code> prop.',
    component: <ToastDemoWrapper><WithActionDemo /></ToastDemoWrapper>,
  },
  {
    mdName: 'ClearAll',
    title: 'Clear All',
    desc: 'Use <code>clearToasts()</code> to remove all toasts at once.',
    component: <ToastDemoWrapper><ClearAllDemo /></ToastDemoWrapper>,
  },
];

const demoApi = [
  {
    component: 'ToastProvider',
    api: [
      { propName: 'maxToasts', type: '<code>number</code>', default: '<code>5</code>', desc: 'Maximum number of visible toasts' },
      { propName: 'defaultDuration', type: '<code>number</code>', default: '<code>5000</code>', desc: 'Default duration in milliseconds' },
      { propName: 'position', type: `<code>'top-right'</code> | <code>'top-left'</code> | <code>'bottom-right'</code> | <code>'bottom-left'</code> | <code>'top-center'</code> | <code>'bottom-center'</code>`, default: `<code>'top-right'</code>`, desc: 'Position of toast container' },
    ],
  },
  {
    component: 'useToast',
    api: [
      { propName: 'addToast', type: '<code>(toast: ToastOptions) => string</code>', default: '-', desc: 'Add a toast and return its ID' },
      { propName: 'removeToast', type: '<code>(id: string) => void</code>', default: '-', desc: 'Remove a specific toast by ID' },
      { propName: 'clearToasts', type: '<code>() => void</code>', default: '-', desc: 'Remove all toasts' },
    ],
  },
  {
    component: 'Toast Options',
    api: [
      { propName: 'title', type: '<code>string</code>', default: '-', desc: 'Toast title' },
      { propName: 'description', type: '<code>string</code>', default: '-', desc: 'Toast description/message' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'success'</code> | <code>'info'</code> | <code>'warning'</code> | <code>'error'</code>`, default: `<code>'default'</code>`, desc: 'Visual variant' },
      { propName: 'duration', type: '<code>number</code>', default: '<code>5000</code>', desc: 'Duration in milliseconds' },
      { propName: 'action', type: '<code>ReactNode</code>', default: '-', desc: 'Action element (e.g., button)' },
    ],
  },
];

export default function ToastPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
