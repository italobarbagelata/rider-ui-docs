'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { FormItem, Input, Select } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="max-w-md space-y-4">
      <FormItem label="Name">
        <Input id="name" placeholder="Enter your name" />
      </FormItem>
      <FormItem label="Email">
        <Input id="email" type="email" placeholder="Enter your email" />
      </FormItem>
    </div>
  );
}

// Demo: With Description
function WithDescriptionDemo() {
  return (
    <div className="max-w-md">
      <FormItem label="Email" extra="We'll never share your email with anyone else.">
        <Input id="email2" type="email" placeholder="Enter your email" />
      </FormItem>
    </div>
  );
}

// Demo: Error State
function ErrorStateDemo() {
  const [email, setEmail] = useState('invalid-email');
  const isInvalid = !email.includes('@');

  return (
    <div className="max-w-md">
      <FormItem
        label="Email"
        error={isInvalid ? 'Please enter a valid email address' : undefined}
      >
        <Input
          id="email3"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </FormItem>
    </div>
  );
}

// Demo: Required
function RequiredDemo() {
  return (
    <div className="max-w-md">
      <FormItem label="Required Field" required>
        <Input id="required" placeholder="This field is required" />
      </FormItem>
    </div>
  );
}

// Demo: With Select
function WithSelectDemo() {
  return (
    <div className="max-w-md">
      <FormItem label="Country" extra="Select your preferred option.">
        <Select id="select" placeholder="Select a country">
          <option value="us">United States</option>
          <option value="uk">United Kingdom</option>
          <option value="ca">Canada</option>
          <option value="au">Australia</option>
        </Select>
      </FormItem>
    </div>
  );
}

const demoHeader = {
  title: 'Form Control',
  desc: 'Form control wrapper for consistent form field layout.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic form control with label and input.', component: <BasicDemo /> },
  { mdName: 'WithDescription', title: 'With Description', desc: 'Form control with helper text.', component: <WithDescriptionDemo /> },
  { mdName: 'ErrorState', title: 'Error State', desc: 'Form control with validation error.', component: <ErrorStateDemo /> },
  { mdName: 'Required', title: 'Required', desc: 'Form control marked as required.', component: <RequiredDemo /> },
  { mdName: 'WithSelect', title: 'With Select', desc: 'Form control with select input.', component: <WithSelectDemo /> },
];

const demoApi = [
  {
    component: 'FormItem',
    api: [
      { propName: 'label', type: '<code>ReactNode</code>', default: '-', desc: 'Form item label' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Input elements' },
      { propName: 'required', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Mark field as required' },
      { propName: 'error', type: '<code>string</code>', default: '-', desc: 'Error message to display' },
      { propName: 'extra', type: '<code>ReactNode</code>', default: '-', desc: 'Extra content next to the label' },
      { propName: 'layout', type: `<code>'vertical'</code> | <code>'horizontal'</code> | <code>'inline'</code>`, default: `<code>'vertical'</code>`, desc: 'Layout direction' },
      { propName: 'labelWidth', type: '<code>number | string</code>', default: '<code>100</code>', desc: 'Label width (horizontal layout)' },
    ],
  },
];

export default function FormControlPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
