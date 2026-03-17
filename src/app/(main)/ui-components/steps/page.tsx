'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Stepper } from '@/components/blocks';
import { Button } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const steps = [
    { id: 'step1', label: 'Step 1' },
    { id: 'step2', label: 'Step 2' },
    { id: 'step3', label: 'Step 3' },
    { id: 'step4', label: 'Step 4' },
  ];

  return <Stepper steps={steps} currentStep={2} />;
}

// Demo: With Description
function DescriptionDemo() {
  const steps = [
    { id: 'account', label: 'Account', description: 'Create your account' },
    { id: 'profile', label: 'Profile', description: 'Set up your profile' },
    { id: 'preferences', label: 'Preferences', description: 'Choose your preferences' },
    { id: 'complete', label: 'Complete', description: 'Review and finish' },
  ];

  return <Stepper steps={steps} currentStep={2} />;
}

// Demo: Vertical
function VerticalDemo() {
  const steps = [
    { id: 'login', label: 'Login', description: 'Sign in to your account' },
    { id: 'verification', label: 'Verification', description: 'Verify your identity' },
    { id: 'payment', label: 'Payment', description: 'Add payment method' },
    { id: 'done', label: 'Done', description: 'Complete setup' },
  ];

  return <Stepper steps={steps} currentStep={2} orientation="vertical" />;
}

// Demo: With Icons
function IconsDemo() {
  const steps = [
    {
      id: 'user',
      label: 'Account',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      id: 'verify',
      label: 'Verify',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'payment',
      label: 'Payment',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      id: 'complete',
      label: 'Complete',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ];

  return <Stepper steps={steps} currentStep={2} />;
}

// Demo: Controlled
function ControlledDemo() {
  const [current, setCurrent] = useState(1);

  const steps = [
    { id: 'step1', label: 'Step 1', description: 'First step' },
    { id: 'step2', label: 'Step 2', description: 'Second step' },
    { id: 'step3', label: 'Step 3', description: 'Third step' },
    { id: 'step4', label: 'Step 4', description: 'Final step' },
  ];

  return (
    <div className="space-y-6">
      <Stepper steps={steps} currentStep={current} />
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={() => setCurrent(Math.max(0, current - 1))}
          disabled={current === 0}
        >
          Previous
        </Button>
        <Button
          onClick={() => setCurrent(Math.min(3, current + 1))}
          disabled={current === 3}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

// Demo: Clickable
function ClickableDemo() {
  const [current, setCurrent] = useState(0);

  const steps = [
    { id: 'account', label: 'Account' },
    { id: 'details', label: 'Details' },
    { id: 'payment', label: 'Payment' },
    { id: 'confirm', label: 'Confirm' },
  ];

  return (
    <div className="space-y-4">
      <Stepper
        steps={steps}
        currentStep={current}
        onStepClick={setCurrent}
        clickableCompleted
      />
      <p className="text-sm text-muted-foreground">
        Click on completed steps to navigate. Current: {steps[current].label}
      </p>
    </div>
  );
}

// Demo: Complete All
function CompleteAllDemo() {
  const steps = [
    { id: 'step1', label: 'Login' },
    { id: 'step2', label: 'Verification' },
    { id: 'step3', label: 'Pay' },
    { id: 'step4', label: 'Done' },
  ];

  return <Stepper steps={steps} currentStep={4} />;
}

const demoHeader = {
  title: 'Stepper',
  desc: 'Stepper component displays progress through a sequence of steps.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic stepper with numbered steps.', component: <BasicDemo /> },
  { mdName: 'Description', title: 'With Description', desc: 'Steps with descriptions.', component: <DescriptionDemo /> },
  { mdName: 'Vertical', title: 'Vertical', desc: 'Vertical orientation using <code>orientation="vertical"</code>.', component: <VerticalDemo /> },
  { mdName: 'Icons', title: 'With Icons', desc: 'Custom icons for each step.', component: <IconsDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Control the current step programmatically.', component: <ControlledDemo /> },
  { mdName: 'Clickable', title: 'Clickable', desc: 'Click on completed steps to navigate back.', component: <ClickableDemo /> },
  { mdName: 'CompleteAll', title: 'All Complete', desc: 'All steps completed.', component: <CompleteAllDemo /> },
];

const demoApi = [
  {
    component: 'Stepper',
    api: [
      { propName: 'steps', type: `<code>StepperStep[]</code>`, default: `-`, desc: 'Array of step configurations' },
      { propName: 'currentStep', type: `<code>number</code>`, default: `-`, desc: 'Current step index (0-indexed)' },
      { propName: 'orientation', type: `<code>'horizontal'</code> | <code>'vertical'</code>`, default: `<code>'horizontal'</code>`, desc: 'Stepper orientation' },
      { propName: 'onStepClick', type: `<code>(stepIndex: number) => void</code>`, default: `-`, desc: 'Callback when a step is clicked' },
      { propName: 'clickableCompleted', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Allow clicking on completed steps' },
    ],
  },
  {
    component: 'StepperStep',
    api: [
      { propName: 'id', type: `<code>string</code>`, default: `-`, desc: 'Unique identifier' },
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Step label' },
      { propName: 'description', type: `<code>string</code>`, default: `-`, desc: 'Step description (optional)' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Custom icon (optional)' },
    ],
  },
];

export default function StepsPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
