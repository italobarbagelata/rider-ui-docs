'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Select } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="max-w-xs">
      <Select placeholder="Select a color" defaultValue="">
        <option value="ocean">Ocean</option>
        <option value="blue">Blue</option>
        <option value="purple">Purple</option>
        <option value="red">Red</option>
        <option value="orange">Orange</option>
        <option value="green">Green</option>
      </Select>
    </div>
  );
}

// Demo: Size
function SizeDemo() {
  return (
    <div className="space-y-4 max-w-xs">
      <Select selectSize="sm" placeholder="Small" defaultValue="">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
      <Select selectSize="md" placeholder="Medium (default)" defaultValue="">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
      <Select selectSize="lg" placeholder="Large" defaultValue="">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="space-y-4 max-w-xs">
      <Select disabled defaultValue="blue">
        <option value="blue">Blue (disabled)</option>
        <option value="red">Red</option>
      </Select>
      <Select defaultValue="">
        <option value="" disabled>Select an option</option>
        <option value="apple">Apple</option>
        <option value="banana" disabled>Banana (disabled)</option>
        <option value="cherry">Cherry</option>
        <option value="grape" disabled>Grape (disabled)</option>
      </Select>
    </div>
  );
}

// Demo: With Icon
function WithIconDemo() {
  const GlobeIcon = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  );

  return (
    <div className="max-w-xs">
      <Select startIcon={<GlobeIcon />} placeholder="Select language" defaultValue="">
        <option value="en">English</option>
        <option value="es">Spanish</option>
        <option value="fr">French</option>
        <option value="de">German</option>
      </Select>
    </div>
  );
}

// Demo: Error State
function ErrorDemo() {
  return (
    <div className="space-y-2 max-w-xs">
      <Select error defaultValue="">
        <option value="" disabled>Select an option</option>
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
      </Select>
      <p className="text-sm text-destructive">This field is required</p>
    </div>
  );
}

// Demo: Full Width
function FullWidthDemo() {
  return (
    <div className="max-w-md">
      <Select fullWidth placeholder="Full width select" defaultValue="">
        <option value="1">Option 1</option>
        <option value="2">Option 2</option>
        <option value="3">Option 3</option>
      </Select>
    </div>
  );
}

// Demo: Grouped Options
function GroupDemo() {
  return (
    <div className="max-w-xs">
      <Select defaultValue="">
        <option value="" disabled>Select an option</option>
        <optgroup label="Colours">
          <option value="ocean">Ocean</option>
          <option value="blue">Blue</option>
          <option value="purple">Purple</option>
        </optgroup>
        <optgroup label="Flavours">
          <option value="vanilla">Vanilla</option>
          <option value="chocolate">Chocolate</option>
          <option value="strawberry">Strawberry</option>
        </optgroup>
      </Select>
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [value, setValue] = useState('');

  return (
    <div className="space-y-4 max-w-xs">
      <Select value={value} onChange={(e) => setValue(e.target.value)}>
        <option value="" disabled>Select a color</option>
        <option value="ocean">Ocean</option>
        <option value="blue">Blue</option>
        <option value="purple">Purple</option>
        <option value="red">Red</option>
      </Select>
      <p className="text-sm text-muted-foreground">
        Selected: <code className="bg-muted px-2 py-0.5 rounded">{value || '(none)'}</code>
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => setValue('ocean')}
          className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg"
        >
          Set Ocean
        </button>
        <button
          onClick={() => setValue('')}
          className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-lg"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Select',
  desc: 'Select allows a user to pick an option from a list.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Basic usage of Select.',
    component: <BasicDemo />,
  },
  {
    mdName: 'Size',
    title: 'Size',
    desc: "There are three sizes available: <code>sm</code>, <code>md</code>, and <code>lg</code>.",
    component: <SizeDemo />,
  },
  {
    mdName: 'Disabled',
    title: 'Disabled',
    desc: 'Example of disabled select and disabled options.',
    component: <DisabledDemo />,
  },
  {
    mdName: 'WithIcon',
    title: 'With Icon',
    desc: 'Select with a start icon.',
    component: <WithIconDemo />,
  },
  {
    mdName: 'Error',
    title: 'Error State',
    desc: 'Select with error styling.',
    component: <ErrorDemo />,
  },
  {
    mdName: 'FullWidth',
    title: 'Full Width',
    desc: 'Select that takes full container width.',
    component: <FullWidthDemo />,
  },
  {
    mdName: 'Group',
    title: 'Grouped Options',
    desc: 'Options can be grouped using <code>optgroup</code>.',
    component: <GroupDemo />,
  },
  {
    mdName: 'Controlled',
    title: 'Controlled',
    desc: 'Controlled select example.',
    component: <ControlledDemo />,
  },
];

const demoApi = [
  {
    component: 'Select',
    api: [
      { propName: 'selectSize', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Size of the select' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'error'</code> | <code>'success'</code>`, default: `<code>'default'</code>`, desc: 'Visual variant' },
      { propName: 'error', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Sets error state' },
      { propName: 'placeholder', type: `<code>string</code>`, default: `-`, desc: 'Placeholder text (adds disabled option)' },
      { propName: 'startIcon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon at the start of select' },
      { propName: 'fullWidth', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the select takes full width' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the select is disabled' },
      { propName: 'onChange', type: `<code>(e: ChangeEvent) => void</code>`, default: `-`, desc: 'Callback when value changes' },
    ],
  },
];

export default function SelectPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
