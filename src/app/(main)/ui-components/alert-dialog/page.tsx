'use client';

import { useState } from 'react';
import DemoLayout from '@/components/docs/DemoLayout';
import { AlertDialog, Button } from '@rider-ui/rider-ui';

// Demo: Basic AlertDialog
function BasicDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Dialog</Button>
      <AlertDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm Action"
        description="Are you sure you want to proceed? This action will update your settings."
        onConfirm={() => {
          console.log('Confirmed!');
          setIsOpen(false);
        }}
      />
    </>
  );
}

const basicCode = `const [isOpen, setIsOpen] = useState(false);

<Button onClick={() => setIsOpen(true)}>Open Dialog</Button>
<AlertDialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  description="Are you sure you want to proceed? This action will update your settings."
  onConfirm={() => {
    console.log('Confirmed!');
    setIsOpen(false);
  }}
/>`;

// Demo: Destructive Variant
function DestructiveDemo() {
  const [isOpen, setIsOpen] = useState(false);

  const TrashIcon = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );

  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)}>
        Delete Item
      </Button>
      <AlertDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Delete this item?"
        description="This action cannot be undone. This will permanently delete the item and all associated data."
        variant="destructive"
        icon={<TrashIcon />}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={() => {
          console.log('Item deleted!');
          setIsOpen(false);
        }}
      />
    </>
  );
}

const destructiveCode = `const [isOpen, setIsOpen] = useState(false);

const TrashIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

<Button variant="destructive" onClick={() => setIsOpen(true)}>
  Delete Item
</Button>
<AlertDialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Delete this item?"
  description="This action cannot be undone."
  variant="destructive"
  icon={<TrashIcon />}
  confirmText="Delete"
  cancelText="Cancel"
  onConfirm={() => {
    console.log('Item deleted!');
    setIsOpen(false);
  }}
/>`;

// Demo: With Icon
function WithIconDemo() {
  const [isOpen, setIsOpen] = useState(false);

  const InfoIcon = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Show Info Dialog
      </Button>
      <AlertDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Update Available"
        description="A new version of the application is available. Would you like to update now?"
        icon={<InfoIcon />}
        confirmText="Update Now"
        cancelText="Later"
        onConfirm={() => {
          console.log('Updating...');
          setIsOpen(false);
        }}
      />
    </>
  );
}

const withIconCode = `const InfoIcon = () => (
  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

<AlertDialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Update Available"
  description="A new version is available. Would you like to update now?"
  icon={<InfoIcon />}
  confirmText="Update Now"
  cancelText="Later"
  onConfirm={() => {
    console.log('Updating...');
    setIsOpen(false);
  }}
/>`;

// Demo: Loading State
function LoadingDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleConfirm = async () => {
    setIsLoading(true);
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setIsOpen(false);
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Save Changes</Button>
      <AlertDialog
        isOpen={isOpen}
        onClose={() => !isLoading && setIsOpen(false)}
        title="Save Changes?"
        description="Your changes will be saved to the server. This may take a moment."
        confirmText="Save"
        isLoading={isLoading}
        onConfirm={handleConfirm}
      />
    </>
  );
}

const loadingCode = `const [isOpen, setIsOpen] = useState(false);
const [isLoading, setIsLoading] = useState(false);

const handleConfirm = async () => {
  setIsLoading(true);
  // Simulate async operation
  await new Promise(resolve => setTimeout(resolve, 2000));
  setIsLoading(false);
  setIsOpen(false);
};

<AlertDialog
  isOpen={isOpen}
  onClose={() => !isLoading && setIsOpen(false)}
  title="Save Changes?"
  description="Your changes will be saved to the server."
  confirmText="Save"
  isLoading={isLoading}
  onConfirm={handleConfirm}
/>`;

const demoHeader = {
  title: 'AlertDialog',
  desc: 'A modal dialog for confirming important actions. Provides a focused interface for decisions that require user confirmation.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'A simple confirmation dialog with title, description, and action buttons.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'Destructive',
    title: 'Destructive Variant',
    desc: 'Use <code>variant="destructive"</code> for dangerous actions like deletions.',
    component: <DestructiveDemo />,
    code: destructiveCode,
  },
  {
    mdName: 'WithIcon',
    title: 'With Icon',
    desc: 'Add an icon to provide visual context for the dialog.',
    component: <WithIconDemo />,
    code: withIconCode,
  },
  {
    mdName: 'Loading',
    title: 'Loading State',
    desc: 'Use <code>isLoading</code> to show a loading spinner during async operations.',
    component: <LoadingDemo />,
    code: loadingCode,
  },
];

const demoApi = [
  {
    component: 'AlertDialog',
    api: [
      {
        propName: 'isOpen',
        type: `<code>boolean</code>`,
        default: `-`,
        desc: 'Controls visibility of the dialog',
      },
      {
        propName: 'onClose',
        type: `<code>() => void</code>`,
        default: `-`,
        desc: 'Callback when dialog should close',
      },
      {
        propName: 'title',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Dialog title text',
      },
      {
        propName: 'description',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Dialog description or content',
      },
      {
        propName: 'icon',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Icon to display above the title',
      },
      {
        propName: 'variant',
        type: `<code>'default'</code> | <code>'destructive'</code>`,
        default: `<code>'default'</code>`,
        desc: 'Visual style variant',
      },
      {
        propName: 'cancelText',
        type: `<code>string</code>`,
        default: `<code>'Cancel'</code>`,
        desc: 'Text for the cancel button',
      },
      {
        propName: 'confirmText',
        type: `<code>string</code>`,
        default: `<code>'Confirm'</code>`,
        desc: 'Text for the confirm button',
      },
      {
        propName: 'onCancel',
        type: `<code>() => void</code>`,
        default: `-`,
        desc: 'Callback when cancel button is clicked',
      },
      {
        propName: 'onConfirm',
        type: `<code>() => void</code>`,
        default: `-`,
        desc: 'Callback when confirm button is clicked',
      },
      {
        propName: 'isLoading',
        type: `<code>boolean</code>`,
        default: `<code>false</code>`,
        desc: 'Show loading state on confirm button',
      },
    ],
  },
];

export default function AlertDialogPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
