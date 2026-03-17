'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Drawer } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
      >
        Open Drawer
      </button>
      <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} title="Basic Drawer">
        <p className="text-gray-600 dark:text-gray-400">
          Some contents... Some contents... Some contents...
        </p>
      </Drawer>
    </>
  );
}

// Demo: Placement
function PlacementDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [placement, setPlacement] = useState<'left' | 'right' | 'top' | 'bottom'>('right');

  const openDrawer = (p: typeof placement) => {
    setPlacement(p);
    setIsOpen(true);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => openDrawer('left')}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Left
        </button>
        <button
          onClick={() => openDrawer('right')}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Right
        </button>
        <button
          onClick={() => openDrawer('top')}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Top
        </button>
        <button
          onClick={() => openDrawer('bottom')}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Bottom
        </button>
      </div>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        placement={placement}
        title={`${placement.charAt(0).toUpperCase() + placement.slice(1)} Drawer`}
      >
        <p className="text-gray-600 dark:text-gray-400">
          This drawer slides in from the {placement}.
        </p>
      </Drawer>
    </>
  );
}

// Demo: Custom Width
function CustomWidthDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
      >
        Open Wide Drawer (500px)
      </button>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Custom Width Drawer"
        width={500}
      >
        <p className="text-gray-600 dark:text-gray-400">
          This drawer has a custom width of 500px.
        </p>
      </Drawer>
    </>
  );
}

// Demo: With Form
function WithFormDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
      >
        Create New Account
      </button>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create Account"
        width={400}
        footer={
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
            >
              Submit
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <select className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800">
              <option>Admin</option>
              <option>User</option>
              <option>Guest</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Bio</label>
            <textarea
              rows={3}
              placeholder="Tell us about yourself"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
            />
          </div>
        </div>
      </Drawer>
    </>
  );
}

// Demo: With Footer
function WithFooterDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
      >
        Open Drawer with Footer
      </button>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Drawer with Footer"
        footer={
          <div className="flex justify-between w-full">
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-800"
            >
              Learn more
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
              >
                Confirm
              </button>
            </div>
          </div>
        }
      >
        <p className="text-gray-600 dark:text-gray-400">
          This drawer has a custom footer with action buttons.
        </p>
      </Drawer>
    </>
  );
}

// Demo: Close Button
function CloseButtonDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCloseButton, setShowCloseButton] = useState(true);

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showCloseButton}
            onChange={(e) => setShowCloseButton(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm">Show close button</span>
        </label>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Open Drawer
        </button>
      </div>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Close Button Demo"
        showCloseButton={showCloseButton}
        footer={
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
          >
            Close
          </button>
        }
      >
        <p className="text-gray-600 dark:text-gray-400">
          Toggle the checkbox to show/hide the close button.
        </p>
      </Drawer>
    </>
  );
}

// Demo: Overlay Click
function OverlayClickDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [closeOnOverlayClick, setCloseOnOverlayClick] = useState(true);

  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={closeOnOverlayClick}
            onChange={(e) => setCloseOnOverlayClick(e.target.checked)}
            className="w-4 h-4"
          />
          <span className="text-sm">Close on overlay click</span>
        </label>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
        >
          Open Drawer
        </button>
      </div>
      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Overlay Click Demo"
        closeOnOverlayClick={closeOnOverlayClick}
        footer={
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 bg-primary text-white rounded-xl hover:opacity-90"
          >
            Close
          </button>
        }
      >
        <p className="text-gray-600 dark:text-gray-400">
          {closeOnOverlayClick
            ? 'Click outside the drawer to close it.'
            : 'Clicking outside will NOT close the drawer.'}
        </p>
      </Drawer>
    </>
  );
}

const demoHeader = {
  title: 'Drawer',
  desc: 'A panel which slides in from the edge of the screen.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of Drawer.', component: <BasicDemo /> },
  { mdName: 'Placement', title: 'Placement', desc: 'The Drawer can appear from any edge of the screen via the <code>placement</code> prop.', component: <PlacementDemo /> },
  { mdName: 'CustomWidth', title: 'Custom Size', desc: 'The Drawer width (or height for top/bottom) can be set with the <code>width</code> or <code>height</code> props.', component: <CustomWidthDemo /> },
  { mdName: 'WithForm', title: 'With Form', desc: 'A common use case is placing a form inside the Drawer.', component: <WithFormDemo /> },
  { mdName: 'WithFooter', title: 'With Footer', desc: 'Drawer with a custom footer containing action buttons.', component: <WithFooterDemo /> },
  { mdName: 'CloseButton', title: 'Close Button', desc: 'Control the close button visibility with <code>showCloseButton</code>.', component: <CloseButtonDemo /> },
  { mdName: 'OverlayClick', title: 'Overlay Click', desc: 'Control whether clicking the overlay closes the Drawer with <code>closeOnOverlayClick</code>.', component: <OverlayClickDemo /> },
];

const demoApi = [
  {
    component: 'Drawer',
    api: [
      { propName: 'isOpen', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Drawer is visible' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Callback when the Drawer is closed' },
      { propName: 'placement', type: `<code>'left' | 'right' | 'top' | 'bottom'</code>`, default: `<code>'right'</code>`, desc: 'The placement of the Drawer' },
      { propName: 'width', type: `<code>number | string</code>`, default: `<code>320</code>`, desc: 'Width of the Drawer (for left/right placement)' },
      { propName: 'height', type: `<code>number | string</code>`, default: `<code>320</code>`, desc: 'Height of the Drawer (for top/bottom placement)' },
      { propName: 'title', type: `<code>ReactNode</code>`, default: `-`, desc: 'The title of the Drawer' },
      { propName: 'footer', type: `<code>ReactNode</code>`, default: `-`, desc: 'The footer content of the Drawer' },
      { propName: 'showCloseButton', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Whether to show the close button' },
      { propName: 'closeOnOverlayClick', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Whether to close when clicking the overlay' },
      { propName: 'closeOnEscape', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Whether to close when pressing Escape' },
      { propName: 'preventBodyScroll', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Prevent body scroll when open' },
    ],
  },
];

export default function DrawerPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
