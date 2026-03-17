'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>

      <Modal isOpen={open} onClose={() => setOpen(false)}>
        <ModalHeader showClose onClose={() => setOpen(false)}>
          Modal Title
        </ModalHeader>
        <ModalBody>
          <p className="text-muted-foreground">
            This is the modal content. You can put any content here.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Confirm</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

// Demo: Sizes
function SizesDemo() {
  const [openSize, setOpenSize] = useState<'sm' | 'md' | 'lg' | 'xl' | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Button key={size} variant="outline" onClick={() => setOpenSize(size)}>
          {size.toUpperCase()}
        </Button>
      ))}

      {openSize && (
        <Modal isOpen onClose={() => setOpenSize(null)} size={openSize}>
          <ModalHeader showClose onClose={() => setOpenSize(null)}>
            {openSize.toUpperCase()} Modal
          </ModalHeader>
          <ModalBody>
            <p className="text-muted-foreground">
              This is a {openSize} sized modal. The width adjusts based on the size prop.
            </p>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setOpenSize(null)}>Close</Button>
          </ModalFooter>
        </Modal>
      )}
    </div>
  );
}

// Demo: Position
function PositionDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Top Positioned</Button>

      <Modal isOpen={open} onClose={() => setOpen(false)} position="top">
        <ModalHeader showClose onClose={() => setOpen(false)}>
          Top Position
        </ModalHeader>
        <ModalBody>
          <p className="text-muted-foreground">
            This modal appears at the top of the viewport instead of center.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

// Demo: Form
function FormDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Form Modal</Button>

      <Modal isOpen={open} onClose={() => setOpen(false)} size="lg">
        <ModalHeader showClose onClose={() => setOpen(false)}>
          Create New Item
        </ModalHeader>
        <ModalBody>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
                placeholder="Enter description"
              />
            </div>
          </form>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>Create</Button>
        </ModalFooter>
      </Modal>
    </>
  );
}

const demoHeader = {
  title: 'Modal',
  desc: 'Modals display content that requires user attention or input.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Modal',
    desc: 'Simple modal dialog with header, body, and footer.',
    component: <BasicDemo />,
  },
  {
    mdName: 'Sizes',
    title: 'Sizes',
    desc: 'Modal supports <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, <code>2xl</code>, <code>3xl</code>, and <code>full</code> sizes.',
    component: <SizesDemo />,
  },
  {
    mdName: 'Position',
    title: 'Position',
    desc: 'Modal can be positioned at <code>center</code> (default) or <code>top</code> of the viewport.',
    component: <PositionDemo />,
  },
  {
    mdName: 'Form',
    title: 'Form Modal',
    desc: 'Modal with form content.',
    component: <FormDemo />,
  },
];

const demoApi = [
  {
    component: 'Modal',
    api: [
      { propName: 'isOpen', type: `<code>boolean</code>`, default: `-`, desc: 'Control modal visibility' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Close callback' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'2xl'</code> | <code>'3xl'</code> | <code>'full'</code>`, default: `<code>'md'</code>`, desc: 'Modal width' },
      { propName: 'position', type: `<code>'center'</code> | <code>'top'</code>`, default: `<code>'center'</code>`, desc: 'Modal position' },
      { propName: 'closeOnOverlayClick', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Close when clicking overlay' },
      { propName: 'closeOnEscape', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Close on Escape key' },
      { propName: 'preventScroll', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Prevent body scroll when open' },
      { propName: 'initialFocusRef', type: `<code>React.RefObject&lt;HTMLElement&gt;</code>`, default: `-`, desc: 'Element to receive initial focus when modal opens' },
    ],
  },
  {
    component: 'ModalHeader',
    api: [
      { propName: 'showClose', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Show close button' },
      { propName: 'onClose', type: `<code>() => void</code>`, default: `-`, desc: 'Close handler for the button' },
    ],
  },
  {
    component: 'ModalBody',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'ModalFooter',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
];

export default function ModalPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
