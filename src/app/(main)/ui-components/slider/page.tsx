'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Slider } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="max-w-md">
      <Slider />
    </div>
  );
}

// Demo: With Label
function LabelDemo() {
  return (
    <div className="max-w-md space-y-6">
      <Slider label="Volume" />
      <Slider label="Brightness" showValue />
      <Slider
        label="Progress"
        showValue
        formatValue={(v) => `${v}%`}
      />
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="max-w-md">
      <Slider value={30} disabled label="Disabled slider" showValue />
    </div>
  );
}

// Demo: Step
function StepDemo() {
  return (
    <div className="max-w-md space-y-6">
      <Slider step={10} label="Step: 10" showValue />
      <Slider step={25} label="Step: 25" showValue />
    </div>
  );
}

// Demo: Min and Max
function MinAndMaxDemo() {
  const [value, setValue] = useState(500);

  return (
    <div className="max-w-md space-y-4">
      <Slider
        min={100}
        max={1000}
        value={value}
        onChange={setValue}
        label="Price range"
        showValue
        formatValue={(v) => `$${v}`}
      />
      <p className="text-sm text-muted-foreground">
        Range: $100 - $1000
      </p>
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [value, setValue] = useState(25);

  return (
    <div className="max-w-md space-y-4">
      <Slider
        value={value}
        onChange={setValue}
        label="Controlled"
        showValue
      />
      <div className="flex items-center gap-4">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          min={0}
          max={100}
          className="w-20 px-3 py-2 border border-input rounded-md bg-background"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setValue(0)}
            className="px-3 py-1.5 text-sm border border-input rounded-lg hover:bg-muted"
          >
            Min
          </button>
          <button
            onClick={() => setValue(50)}
            className="px-3 py-1.5 text-sm border border-input rounded-lg hover:bg-muted"
          >
            50
          </button>
          <button
            onClick={() => setValue(100)}
            className="px-3 py-1.5 text-sm border border-input rounded-lg hover:bg-muted"
          >
            Max
          </button>
        </div>
      </div>
    </div>
  );
}

// Demo: Practical Example
function PracticalDemo() {
  const [volume, setVolume] = useState(75);
  const [fontSize, setFontSize] = useState(16);

  return (
    <div className="max-w-md space-y-6 p-4 border border-border rounded-lg">
      <h3 className="font-semibold">Preferences</h3>
      <Slider
        value={volume}
        onChange={setVolume}
        label="Volume"
        showValue
        formatValue={(v) => `${v}%`}
      />
      <Slider
        value={fontSize}
        onChange={setFontSize}
        min={12}
        max={24}
        label="Font Size"
        showValue
        formatValue={(v) => `${v}px`}
      />
      <div className="p-4 bg-muted rounded-md">
        <p style={{ fontSize: `${fontSize}px` }}>
          Preview text at {fontSize}px
        </p>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Slider',
  desc: 'Slider is used to select a value within a range.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of Slider.', component: <BasicDemo /> },
  { mdName: 'Label', title: 'With Label', desc: 'Slider with label and value display.', component: <LabelDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Make Slider inactive by setting the <code>disabled</code> prop.', component: <DisabledDemo /> },
  { mdName: 'Step', title: 'Step', desc: '<code>step</code> prop controls the increment value.', component: <StepDemo /> },
  { mdName: 'MinAndMax', title: 'Min and Max', desc: 'Custom minimum and maximum values.', component: <MinAndMaxDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Controlled usage with external state.', component: <ControlledDemo /> },
  { mdName: 'Practical', title: 'Practical Example', desc: 'Real-world preferences panel example.', component: <PracticalDemo /> },
];

const demoApi = [
  {
    component: 'Slider',
    api: [
      { propName: 'value', type: `<code>number</code>`, default: `-`, desc: 'Controlled value' },
      { propName: 'defaultValue', type: `<code>number</code>`, default: `<code>0</code>`, desc: 'Initial value (uncontrolled)' },
      { propName: 'onChange', type: `<code>(value: number) => void</code>`, default: `-`, desc: 'Callback when value changes' },
      { propName: 'min', type: `<code>number</code>`, default: `<code>0</code>`, desc: 'Minimum value' },
      { propName: 'max', type: `<code>number</code>`, default: `<code>100</code>`, desc: 'Maximum value' },
      { propName: 'step', type: `<code>number</code>`, default: `<code>1</code>`, desc: 'Step increment' },
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Label text' },
      { propName: 'showValue', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Show value label' },
      { propName: 'formatValue', type: `<code>(value: number) => string</code>`, default: `-`, desc: 'Format value for display' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Slider is disabled' },
    ],
  },
];

export default function SliderPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
