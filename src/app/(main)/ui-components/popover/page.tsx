'use client';

import { useState } from 'react';
import DemoLayout from '@/components/docs/DemoLayout';
import { Popover, Button } from '@rider-ui/rider-ui';

// Demo: Basic Popover
function BasicDemo() {
  return (
    <Popover
      content={
        <div>
          <h4 className="font-semibold mb-2">Popover Title</h4>
          <p className="text-sm text-muted-foreground">
            This is the popover content. You can put any content here.
          </p>
        </div>
      }
    >
      <Button>Click me</Button>
    </Popover>
  );
}

const basicCode = `<Popover
  content={
    <div>
      <h4 className="font-semibold mb-2">Popover Title</h4>
      <p className="text-sm text-muted-foreground">
        This is the popover content. You can put any content here.
      </p>
    </div>
  }
>
  <Button>Click me</Button>
</Popover>`;

// Demo: Placement
function PlacementDemo() {
  const content = <p className="text-sm">Popover content</p>;

  return (
    <div className="flex flex-wrap gap-4 justify-center items-center py-8">
      <Popover content={content} placement="top">
        <Button variant="outline">Top</Button>
      </Popover>
      <Popover content={content} placement="bottom">
        <Button variant="outline">Bottom</Button>
      </Popover>
      <Popover content={content} placement="left">
        <Button variant="outline">Left</Button>
      </Popover>
      <Popover content={content} placement="right">
        <Button variant="outline">Right</Button>
      </Popover>
    </div>
  );
}

const placementCode = `<Popover content={content} placement="top">
  <Button variant="outline">Top</Button>
</Popover>

<Popover content={content} placement="bottom">
  <Button variant="outline">Bottom</Button>
</Popover>

<Popover content={content} placement="left">
  <Button variant="outline">Left</Button>
</Popover>

<Popover content={content} placement="right">
  <Button variant="outline">Right</Button>
</Popover>`;

// Demo: Trigger Modes
function TriggerDemo() {
  return (
    <div className="flex gap-4">
      <Popover
        content={<p className="text-sm">Click to toggle this popover</p>}
        trigger="click"
      >
        <Button>Click Trigger</Button>
      </Popover>

      <Popover
        content={<p className="text-sm">Hover to show this popover</p>}
        trigger="hover"
      >
        <Button variant="outline">Hover Trigger</Button>
      </Popover>
    </div>
  );
}

const triggerCode = `{/* Click trigger (default) */}
<Popover
  content={<p>Click to toggle this popover</p>}
  trigger="click"
>
  <Button>Click Trigger</Button>
</Popover>

{/* Hover trigger */}
<Popover
  content={<p>Hover to show this popover</p>}
  trigger="hover"
>
  <Button variant="outline">Hover Trigger</Button>
</Popover>`;

// Demo: Controlled State
function ControlledDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Close' : 'Open'} Popover
      </Button>

      <Popover
        content={
          <div>
            <p className="text-sm mb-3">This popover is controlled externally.</p>
            <Button size="sm" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </div>
        }
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <Button>Controlled Popover</Button>
      </Popover>
    </div>
  );
}

const controlledCode = `const [isOpen, setIsOpen] = useState(false);

<Button variant="outline" onClick={() => setIsOpen(!isOpen)}>
  {isOpen ? 'Close' : 'Open'} Popover
</Button>

<Popover
  content={
    <div>
      <p className="text-sm mb-3">This popover is controlled externally.</p>
      <Button size="sm" onClick={() => setIsOpen(false)}>
        Close
      </Button>
    </div>
  }
  open={isOpen}
  onOpenChange={setIsOpen}
>
  <Button>Controlled Popover</Button>
</Popover>`;

const demoHeader = {
  title: 'Popover',
  desc: 'A floating panel that appears relative to a trigger element. Useful for displaying additional content, menus, or forms.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'A simple popover that appears when clicking the trigger element.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'Placement',
    title: 'Placement',
    desc: 'Control where the popover appears relative to the trigger using the <code>placement</code> prop.',
    component: <PlacementDemo />,
    code: placementCode,
  },
  {
    mdName: 'Trigger',
    title: 'Trigger Modes',
    desc: 'The popover can be triggered by <code>click</code> (default) or <code>hover</code>.',
    component: <TriggerDemo />,
    code: triggerCode,
  },
  {
    mdName: 'Controlled',
    title: 'Controlled State',
    desc: 'Use <code>open</code> and <code>onOpenChange</code> to control the popover state externally.',
    component: <ControlledDemo />,
    code: controlledCode,
  },
];

const demoApi = [
  {
    component: 'Popover',
    api: [
      {
        propName: 'content',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Content to display inside the popover',
      },
      {
        propName: 'children',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Trigger element that opens the popover',
      },
      {
        propName: 'placement',
        type: `<code>'top'</code> | <code>'right'</code> | <code>'bottom'</code> | <code>'left'</code>`,
        default: `<code>'bottom'</code>`,
        desc: 'Position of the popover relative to the trigger',
      },
      {
        propName: 'trigger',
        type: `<code>'click'</code> | <code>'hover'</code>`,
        default: `<code>'click'</code>`,
        desc: 'How the popover is triggered',
      },
      {
        propName: 'open',
        type: `<code>boolean</code>`,
        default: `-`,
        desc: 'Controlled open state',
      },
      {
        propName: 'onOpenChange',
        type: `<code>(open: boolean) => void</code>`,
        default: `-`,
        desc: 'Callback when open state changes',
      },
      {
        propName: 'defaultOpen',
        type: `<code>boolean</code>`,
        default: `<code>false</code>`,
        desc: 'Initial open state for uncontrolled mode',
      },
      {
        propName: 'offset',
        type: `<code>number</code>`,
        default: `<code>8</code>`,
        desc: 'Distance in pixels from the trigger element',
      },
      {
        propName: 'className',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Additional CSS classes for the popover container',
      },
    ],
  },
];

export default function PopoverPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
