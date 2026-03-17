'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Radio, RadioGroup } from '@rider-ui/rider-ui';

// Demo: Simple
function SimpleDemo() {
  return (
    <RadioGroup name="simpleRadioExample" orientation="horizontal">
      <Radio value="radio1" label="Radio" />
      <Radio value="radio2" label="Radio 2" />
    </RadioGroup>
  );
}

// Demo: Group (Controlled)
function GroupDemo() {
  const [value, setValue] = useState('Apple');

  return (
    <div className="space-y-4">
      <RadioGroup name="radioGroup" value={value} onChange={setValue} orientation="horizontal">
        <Radio value="Apple" label="Apple" />
        <Radio value="Banana" label="Banana" />
        <Radio value="Cherry" label="Cherry" />
      </RadioGroup>
      <p className="text-sm text-muted-foreground">
        Selected: <code className="bg-muted px-2 py-0.5 rounded">{value}</code>
      </p>
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="space-y-4">
      <RadioGroup name="disabledRadio1" orientation="horizontal">
        <Radio value="disabled1" label="Disabled Radio" disabled />
        <Radio value="disabled2" label="Disabled Radio 2" disabled />
      </RadioGroup>
      <RadioGroup name="disabledGroup" orientation="horizontal" disabled defaultValue="C">
        <Radio value="A" label="Option A" />
        <Radio value="B" label="Option B" />
        <Radio value="C" label="Option C" />
      </RadioGroup>
    </div>
  );
}

// Demo: Vertical
function VerticalDemo() {
  const [value, setValue] = useState('small');

  return (
    <RadioGroup name="verticalRadio" value={value} onChange={setValue} orientation="vertical">
      <Radio
        value="small"
        label="Small"
        description="Best for personal projects"
      />
      <Radio
        value="medium"
        label="Medium"
        description="Best for small teams"
      />
      <Radio
        value="large"
        label="Large"
        description="Best for enterprise"
      />
    </RadioGroup>
  );
}

// Demo: With Description
function DescriptionDemo() {
  const [value, setValue] = useState('free');

  return (
    <RadioGroup name="planRadio" value={value} onChange={setValue} orientation="vertical">
      <Radio
        value="free"
        label="Free Plan"
        description="Limited to 10 projects"
      />
      <Radio
        value="pro"
        label="Pro Plan"
        description="Unlimited projects with priority support"
      />
      <Radio
        value="enterprise"
        label="Enterprise Plan"
        description="Custom solutions for your organization"
      />
    </RadioGroup>
  );
}

// Demo: Error State
function ErrorDemo() {
  return (
    <div className="space-y-2">
      <RadioGroup name="errorRadio" orientation="horizontal">
        <Radio value="opt1" label="Option 1" error />
        <Radio value="opt2" label="Option 2" error />
      </RadioGroup>
      <p className="text-sm text-destructive">Please select an option</p>
    </div>
  );
}

const demoHeader = {
  title: 'Radio',
  desc: 'Radios let users choose a single option in a series of options.',
};

const demos = [
  {
    mdName: 'Simple',
    title: 'Simple',
    desc: 'Simple Radio example.',
    component: <SimpleDemo />,
  },
  {
    mdName: 'Group',
    title: 'Group',
    desc: 'Controlled radio group example.',
    component: <GroupDemo />,
  },
  {
    mdName: 'Disabled',
    title: 'Disabled',
    desc: '<code>Radio</code> & <code>RadioGroup</code> allow <code>disabled</code> to prevent user interaction.',
    component: <DisabledDemo />,
  },
  {
    mdName: 'Vertical',
    title: 'Vertical',
    desc: 'Radio list displayed vertically with descriptions.',
    component: <VerticalDemo />,
  },
  {
    mdName: 'Description',
    title: 'With Description',
    desc: 'Radio with label and description text.',
    component: <DescriptionDemo />,
  },
  {
    mdName: 'Error',
    title: 'Error State',
    desc: 'Radio with error styling.',
    component: <ErrorDemo />,
  },
];

const demoApi = [
  {
    component: 'Radio',
    api: [
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Value of the radio (required)' },
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Label text' },
      { propName: 'description', type: `<code>string</code>`, default: `-`, desc: 'Description text below label' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the radio is disabled' },
      { propName: 'error', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Error state styling' },
      { propName: 'onChange', type: `<code>(e: ChangeEvent) => void</code>`, default: `-`, desc: 'Callback when checked state changes' },
    ],
  },
  {
    component: 'RadioGroup',
    api: [
      { propName: 'name', type: `<code>string</code>`, default: `-`, desc: 'Name attribute for all radios (required)' },
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Currently selected value' },
      { propName: 'defaultValue', type: `<code>string</code>`, default: `-`, desc: 'Default selected value (uncontrolled)' },
      { propName: 'orientation', type: `<code>'horizontal'</code> | <code>'vertical'</code>`, default: `<code>'vertical'</code>`, desc: 'Layout direction' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Disable all radios in the group' },
      { propName: 'onChange', type: `<code>(value: string) => void</code>`, default: `-`, desc: 'Callback when selection changes' },
    ],
  },
];

export default function RadioPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
