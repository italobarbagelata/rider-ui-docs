'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState, useRef, useEffect } from 'react';
import { Checkbox } from '@rider-ui/rider-ui';

// Demo: Default
function DefaultDemo() {
  return (
    <div className="flex gap-4">
      <Checkbox label="Checkbox" />
      <Checkbox label="Checked Checkbox" defaultChecked />
    </div>
  );
}

// Demo: With Description
function DescriptionDemo() {
  return (
    <div className="space-y-4">
      <Checkbox
        label="Email notifications"
        description="Receive updates via email"
        defaultChecked
      />
      <Checkbox
        label="SMS notifications"
        description="Receive updates via SMS"
      />
    </div>
  );
}

// Demo: Group
function GroupDemo() {
  const [values, setValues] = useState<string[]>(['apple']);

  const handleChange = (value: string, checked: boolean) => {
    if (checked) {
      setValues([...values, value]);
    } else {
      setValues(values.filter(v => v !== value));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <Checkbox
          value="apple"
          checked={values.includes('apple')}
          onChange={(e) => handleChange('apple', e.target.checked)}
          label="Apple"
        />
        <Checkbox
          value="banana"
          checked={values.includes('banana')}
          onChange={(e) => handleChange('banana', e.target.checked)}
          label="Banana"
        />
        <Checkbox
          value="cherry"
          checked={values.includes('cherry')}
          onChange={(e) => handleChange('cherry', e.target.checked)}
          label="Cherry"
        />
      </div>
      <p className="text-sm text-muted-foreground">
        Selected: <code className="bg-muted px-2 py-0.5 rounded">{values.join(', ') || 'none'}</code>
      </p>
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="flex gap-4">
      <Checkbox disabled label="Disabled" />
      <Checkbox disabled defaultChecked label="Disabled Checked" />
    </div>
  );
}

// Demo: Vertical
function VerticalDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox defaultChecked label="Email notifications" />
      <Checkbox defaultChecked label="SMS notifications" />
      <Checkbox label="Push notifications" />
      <Checkbox label="Weekly digest" />
    </div>
  );
}

// Demo: Error State
function ErrorDemo() {
  return (
    <div className="space-y-4">
      <Checkbox error label="Accept terms and conditions" />
      <p className="text-sm text-destructive ml-7">You must accept the terms</p>
    </div>
  );
}

// Demo: Indeterminate
function IndeterminateDemo() {
  const options = ['Selection A', 'Selection B', 'Selection C'];
  const [checkboxList, setCheckboxList] = useState<string[]>(['Selection A']);

  const handleIndeterminate = () => {
    if (checkboxList.length === 0) {
      setCheckboxList([...options]);
    } else {
      setCheckboxList([]);
    }
  };

  const handleChange = (option: string, checked: boolean) => {
    if (checked) {
      setCheckboxList([...checkboxList, option]);
    } else {
      setCheckboxList(checkboxList.filter(item => item !== option));
    }
  };

  const isIndeterminate = checkboxList.length > 0 && checkboxList.length < options.length;
  const isAllChecked = checkboxList.length === options.length;

  return (
    <div className="space-y-4">
      <Checkbox
        indeterminate={isIndeterminate}
        checked={isAllChecked}
        onChange={handleIndeterminate}
        label="Check all"
      />
      <div className="flex gap-4 ml-6">
        {options.map((option) => (
          <Checkbox
            key={option}
            value={option}
            checked={checkboxList.includes(option)}
            onChange={(e) => handleChange(option, e.target.checked)}
            label={option}
          />
        ))}
      </div>
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-4">
      <Checkbox
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        label="Controlled Checkbox"
      />
      <div className="flex gap-2">
        <button
          onClick={() => setChecked(true)}
          className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm hover:opacity-90"
        >
          Check
        </button>
        <button
          onClick={() => setChecked(false)}
          className="px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg text-sm hover:opacity-90"
        >
          Uncheck
        </button>
        <button
          onClick={() => setChecked(!checked)}
          className="px-3 py-1.5 border border-input rounded-lg text-sm hover:opacity-90"
        >
          Toggle
        </button>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Checkbox',
  desc: 'Checkboxes let users select one or more options from a choice of list.',
};

const demos = [
  {
    mdName: 'Default',
    title: 'Default',
    desc: 'A simple checkbox example.',
    component: <DefaultDemo />,
  },
  {
    mdName: 'Description',
    title: 'With Description',
    desc: 'Checkbox with label and description text.',
    component: <DescriptionDemo />,
  },
  {
    mdName: 'Group',
    title: 'Group',
    desc: 'Managing multiple checkboxes together.',
    component: <GroupDemo />,
  },
  {
    mdName: 'Disabled',
    title: 'Disabled',
    desc: 'Checkbox allows <code>disabled</code> to prevent user interaction.',
    component: <DisabledDemo />,
  },
  {
    mdName: 'Vertical',
    title: 'Vertical',
    desc: 'Checkbox list displayed vertically.',
    component: <VerticalDemo />,
  },
  {
    mdName: 'Error',
    title: 'Error State',
    desc: 'Checkbox with error styling.',
    component: <ErrorDemo />,
  },
  {
    mdName: 'Indeterminate',
    title: 'Indeterminate',
    desc: 'Checkbox with <code>indeterminate</code> state for partial selection.',
    component: <IndeterminateDemo />,
  },
  {
    mdName: 'Controlled',
    title: 'Controlled',
    desc: 'Controlled checkbox example.',
    component: <ControlledDemo />,
  },
];

const demoApi = [
  {
    component: 'Checkbox',
    api: [
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Label text for the checkbox' },
      { propName: 'description', type: `<code>string</code>`, default: `-`, desc: 'Description text below label' },
      { propName: 'checked', type: `<code>boolean</code>`, default: `-`, desc: 'Whether the Checkbox is checked' },
      { propName: 'defaultChecked', type: `<code>boolean</code>`, default: `-`, desc: 'Initial checked state' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Checkbox is disabled' },
      { propName: 'indeterminate', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Indeterminate state' },
      { propName: 'error', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Error state styling' },
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Value for form submission' },
      { propName: 'onChange', type: `<code>(e: ChangeEvent) => void</code>`, default: `-`, desc: 'Callback when checked state changes' },
    ],
  },
];

export default function CheckboxPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
