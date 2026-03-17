'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Tooltip, Button } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <Tooltip content="Prompt text">
      <span className="cursor-pointer text-primary hover:underline">
        Tooltip will show on mouse enter.
      </span>
    </Tooltip>
  );
}

// Demo: Variants
function VariantsDemo() {
  return (
    <div className="flex gap-4">
      <Tooltip content="Default tooltip (dark)">
        <Button variant="outline">Default</Button>
      </Tooltip>
      <Tooltip content="Light tooltip with border" variant="light">
        <Button variant="outline">Light</Button>
      </Tooltip>
    </div>
  );
}

// Demo: Placement
function PlacementDemo() {
  const buttonClass = 'w-20';

  return (
    <div className="w-96 mx-auto">
      {/* Top row */}
      <div className="flex justify-center gap-2 mb-2">
        <Tooltip content="Top" placement="top">
          <Button variant="outline" className={buttonClass}>Top</Button>
        </Tooltip>
      </div>

      {/* Middle rows */}
      <div className="flex justify-between mb-2">
        <Tooltip content="Left" placement="left">
          <Button variant="outline" className={buttonClass}>Left</Button>
        </Tooltip>
        <Tooltip content="Right" placement="right">
          <Button variant="outline" className={buttonClass}>Right</Button>
        </Tooltip>
      </div>

      {/* Bottom row */}
      <div className="flex justify-center gap-2">
        <Tooltip content="Bottom" placement="bottom">
          <Button variant="outline" className={buttonClass}>Bottom</Button>
        </Tooltip>
      </div>
    </div>
  );
}

// Demo: Delay
function DelayDemo() {
  return (
    <div className="flex gap-4">
      <Tooltip content="No delay" delay={0}>
        <Button variant="outline">Instant</Button>
      </Tooltip>
      <Tooltip content="200ms delay (default)" delay={200}>
        <Button variant="outline">Default</Button>
      </Tooltip>
      <Tooltip content="500ms delay" delay={500}>
        <Button variant="outline">Slow</Button>
      </Tooltip>
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="flex gap-4">
      <Tooltip content="This tooltip is enabled">
        <Button variant="outline">Enabled</Button>
      </Tooltip>
      <Tooltip content="This tooltip is disabled" disabled>
        <Button variant="outline">Disabled</Button>
      </Tooltip>
    </div>
  );
}

// Demo: Rich Content
function RichContentDemo() {
  return (
    <Tooltip
      content={
        <div className="space-y-1">
          <p className="font-semibold">Keyboard Shortcut</p>
          <p className="text-xs opacity-80">Press Ctrl+S to save</p>
        </div>
      }
    >
      <Button>Save Document</Button>
    </Tooltip>
  );
}

const demoHeader = {
  title: 'Tooltip',
  desc: 'A simple text popup tip that appears on hover.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'The simplest usage.', component: <BasicDemo /> },
  { mdName: 'Variants', title: 'Variants', desc: 'Tooltip comes in <code>default</code> (dark) and <code>light</code> variants.', component: <VariantsDemo /> },
  { mdName: 'Placement', title: 'Placement', desc: 'Four placement options: <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code>.', component: <PlacementDemo /> },
  { mdName: 'Delay', title: 'Delay', desc: 'Control the delay before showing the tooltip.', component: <DelayDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Tooltip can be disabled.', component: <DisabledDemo /> },
  { mdName: 'RichContent', title: 'Rich Content', desc: 'Tooltip content can be any ReactNode.', component: <RichContentDemo /> },
];

const demoApi = [
  {
    component: 'Tooltip',
    api: [
      { propName: 'content', type: `<code>ReactNode</code>`, default: `-`, desc: 'Tooltip content' },
      { propName: 'placement', type: `<code>'top'</code> | <code>'right'</code> | <code>'bottom'</code> | <code>'left'</code>`, default: `<code>'top'</code>`, desc: 'Tooltip placement' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'light'</code>`, default: `<code>'default'</code>`, desc: 'Visual style' },
      { propName: 'delay', type: `<code>number</code>`, default: `<code>200</code>`, desc: 'Delay before showing (ms)' },
      { propName: 'open', type: `<code>boolean</code>`, default: `-`, desc: 'Controlled open state' },
      { propName: 'defaultOpen', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Default open state' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Disable the tooltip' },
    ],
  },
];

export default function TooltipPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
