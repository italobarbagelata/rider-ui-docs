'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Input, Textarea } from '@rider-ui/rider-ui';

// Icons
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const MailIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const EyeIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const EyeOffIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
  </svg>
);

// Demo: Basic
function BasicDemo() {
  return (
    <div className="max-w-sm">
      <Input placeholder="Enter text..." />
    </div>
  );
}

// Demo: Sizes
function SizesDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <Input inputSize="sm" placeholder="Small input" />
      <Input inputSize="md" placeholder="Medium input (default)" />
      <Input inputSize="lg" placeholder="Large input" />
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <Input disabled placeholder="Disabled input" />
      <Input disabled value="Disabled with value" />
    </div>
  );
}

// Demo: With Icons
function WithIconsDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <Input startIcon={<SearchIcon />} placeholder="Search..." />
      <Input endIcon={<MailIcon />} placeholder="Email" />
      <Input
        startIcon={<span className="text-sm">$</span>}
        endIcon={<span className="text-sm">USD</span>}
        placeholder="Amount"
      />
    </div>
  );
}

// Demo: Password Visible
function PasswordVisibleDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="max-w-sm">
      <Input
        type={visible ? 'text' : 'password'}
        placeholder="Enter password"
        endIcon={
          <button onClick={() => setVisible(!visible)} className="hover:text-primary">
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        }
      />
    </div>
  );
}

// Demo: Textarea
function TextareaDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Textarea placeholder="Enter your message..." rows={3} />
      <Textarea placeholder="Larger textarea..." rows={5} />
    </div>
  );
}

// Demo: Error State
function ErrorDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <div>
        <Input error placeholder="Invalid input" />
        <p className="mt-1 text-sm text-destructive">This field is required</p>
      </div>
      <div>
        <Input error value="invalid@" />
        <p className="mt-1 text-sm text-destructive">Please enter a valid email</p>
      </div>
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [value, setValue] = useState('');

  return (
    <div className="space-y-4 max-w-sm">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something..."
      />
      <p className="text-sm text-muted-foreground">
        Value: <code className="bg-muted px-2 py-0.5 rounded">{value || '(empty)'}</code>
      </p>
      <div className="flex gap-2">
        <button onClick={() => setValue('Hello World')} className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg">
          Set Value
        </button>
        <button onClick={() => setValue('')} className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-lg">
          Clear
        </button>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Input',
  desc: 'Input component specifies a field where the user can enter data.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'The most basic usage of Input.', component: <BasicDemo /> },
  { mdName: 'Sizes', title: 'Sizes', desc: "There are three sizes available: <code>sm</code>, <code>md</code>, and <code>lg</code>.", component: <SizesDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Disabled Input.', component: <DisabledDemo /> },
  { mdName: 'WithIcons', title: 'With Icons', desc: 'Input can have <code>startIcon</code> or <code>endIcon</code> content.', component: <WithIconsDemo /> },
  { mdName: 'PasswordVisible', title: 'Password Visible', desc: 'Example of controlling the Input type via an icon button.', component: <PasswordVisibleDemo /> },
  { mdName: 'Textarea', title: 'Textarea', desc: 'Use the <code>Textarea</code> component for multi-line input.', component: <TextareaDemo /> },
  { mdName: 'Error', title: 'Error State', desc: 'Display Input as error state when <code>error</code> prop is set to true.', component: <ErrorDemo /> },
  { mdName: 'ControlledInput', title: 'Controlled Input', desc: 'Controlled Input example.', component: <ControlledDemo /> },
];

const demoApi = [
  {
    component: 'Input',
    api: [
      { propName: 'inputSize', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Size of the input' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'error'</code> | <code>'success'</code>`, default: `<code>'default'</code>`, desc: 'Visual variant' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Input is disabled' },
      { propName: 'error', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Sets error state' },
      { propName: 'startIcon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon or element at the start' },
      { propName: 'endIcon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon or element at the end' },
      { propName: 'fullWidth', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the input takes full width' },
      { propName: 'type', type: `<code>string</code>`, default: `<code>'text'</code>`, desc: 'Input type' },
      { propName: 'onChange', type: `<code>(e: ChangeEvent) => void</code>`, default: `-`, desc: 'Callback when value changes' },
    ],
  },
  {
    component: 'Textarea',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'error'</code> | <code>'success'</code>`, default: `<code>'default'</code>`, desc: 'Visual variant' },
      { propName: 'error', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Sets error state' },
      { propName: 'noResize', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Disable resizing' },
      { propName: 'rows', type: `<code>number</code>`, default: `-`, desc: 'Number of visible text rows' },
    ],
  },
];

export default function InputPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
