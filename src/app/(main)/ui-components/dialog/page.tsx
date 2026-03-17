'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Dialog } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">
        Open Dialog
      </button>
      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Dialog Title"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700">
              Cancel
            </button>
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">
              Confirm
            </button>
          </div>
        }
      >
        <p className="text-gray-600 dark:text-gray-400">Some contents... Some contents... Some contents...</p>
      </Dialog>
    </>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex gap-2">
        <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Open</button>
        <button onClick={() => setIsOpen(false)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700" disabled={!isOpen}>
          Close Programmatically
        </button>
      </div>
      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)} title="Controlled Dialog">
        <p className="text-gray-600 dark:text-gray-400">This dialog is controlled externally.</p>
      </Dialog>
    </>
  );
}

// Demo: Size
function SizeDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [size, setSize] = useState<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');

  const openWithSize = (s: typeof size) => {
    setSize(s);
    setIsOpen(true);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((s) => (
          <button key={s} onClick={() => openWithSize(s)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">
            {s.toUpperCase()}
          </button>
        ))}
      </div>
      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`${size.toUpperCase()} Dialog`}
        size={size}
        footer={<button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Close</button>}
      >
        <p className="text-gray-600 dark:text-gray-400">This dialog has size &quot;{size}&quot;.</p>
      </Dialog>
    </>
  );
}

// Demo: With Form
function DialogWithFormDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Open Form Dialog</button>
      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create New User"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700">Cancel</button>
            <button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Create User</button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input type="text" placeholder="Enter full name" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" placeholder="Enter email" className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800" />
          </div>
        </div>
      </Dialog>
    </>
  );
}

// Demo: Closable
function ClosableDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCloseButton, setShowCloseButton] = useState(true);

  return (
    <>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={showCloseButton} onChange={(e) => setShowCloseButton(e.target.checked)} className="w-4 h-4" />
          <span className="text-sm">Show close button</span>
        </label>
        <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Open Dialog</button>
      </div>
      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Closable Option"
        showCloseButton={showCloseButton}
        footer={<button onClick={() => setIsOpen(false)} className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90">Close</button>}
      >
        <p className="text-gray-600 dark:text-gray-400">Toggle the checkbox to show/hide the close button.</p>
      </Dialog>
    </>
  );
}

// Demo: Confirmation
function ConfirmationDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-rose-500 text-white rounded-xl hover:opacity-90">Delete Item</button>
      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)} size="sm" showCloseButton={false}>
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Delete this item?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">This action cannot be undone.</p>
          <div className="flex gap-2 justify-center">
            <button onClick={() => setIsOpen(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-xl">Cancel</button>
            <button onClick={() => setIsOpen(false)} className="px-6 py-2 bg-rose-500 text-white rounded-xl">Delete</button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

const demoHeader = {
  title: 'Dialog',
  desc: 'A modal dialog interrupts the user with urgent information, details, or actions.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of Dialog.', component: <BasicDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Dialog can be controlled programmatically.', component: <ControlledDemo /> },
  { mdName: 'Size', title: 'Size', desc: 'Set dialog size using the <code>size</code> prop.', component: <SizeDemo /> },
  { mdName: 'WithForm', title: 'With Form', desc: 'A common use case is placing a form inside the Dialog.', component: <DialogWithFormDemo /> },
  { mdName: 'Closable', title: 'Closable', desc: 'Control whether the close button is shown.', component: <ClosableDemo /> },
  { mdName: 'Confirmation', title: 'Confirmation', desc: 'A confirmation dialog for destructive actions.', component: <ConfirmationDemo /> },
];

const demoApi = [
  {
    component: 'Dialog',
    api: [
      { propName: 'isOpen', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Dialog is visible' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Callback when closed' },
      { propName: 'title', type: `<code>ReactNode</code>`, default: `-`, desc: 'Dialog title' },
      { propName: 'footer', type: `<code>ReactNode</code>`, default: `-`, desc: 'Footer content' },
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'full'</code>`, default: `<code>'md'</code>`, desc: 'Dialog size' },
      { propName: 'showCloseButton', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Show close button' },
      { propName: 'closeOnOverlayClick', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Close when clicking overlay' },
      { propName: 'closeOnEscape', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Close on Escape key' },
      { propName: 'centered', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Center dialog vertically' },
      { propName: 'overlayClassName', type: `<code>string</code>`, default: `-`, desc: 'Custom CSS class for overlay' },
      { propName: 'contentClassName', type: `<code>string</code>`, default: `-`, desc: 'Custom CSS class for content container' },
      { propName: 'preventBodyScroll', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Prevent body scroll when open' },
    ],
  },
];

export default function DialogPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
