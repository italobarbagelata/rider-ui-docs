'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { DropdownMenu, Button } from '@rider-ui/rider-ui';

// Icons
const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const CopyIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const DeleteIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

// Demo: Default
function DefaultDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <Button variant="outline" onClick={() => setOpen(!open)}>
          Actions
          <svg
            className={`w-4 h-4 ml-2 transition-transform ${open ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Item>Archive</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item destructive>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

// Demo: With Icons
function WithIconsDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <Button onClick={() => setOpen(!open)}>
          With Icons
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item icon={<EditIcon />}>Edit</DropdownMenu.Item>
        <DropdownMenu.Item icon={<CopyIcon />}>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item icon={<DeleteIcon />} destructive>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

// Demo: With Shortcuts
function ShortcutsDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <Button variant="outline" onClick={() => setOpen(!open)}>
          File Menu
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item shortcut="⌘N">New File</DropdownMenu.Item>
        <DropdownMenu.Item shortcut="⌘O">Open</DropdownMenu.Item>
        <DropdownMenu.Item shortcut="⌘S">Save</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item shortcut="⌘Q">Exit</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

// Demo: With Labels
function LabelsDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <Button variant="outline" onClick={() => setOpen(!open)}>
          With Sections
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Label>Actions</DropdownMenu.Label>
        <DropdownMenu.Item>Edit</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Label>Danger Zone</DropdownMenu.Label>
        <DropdownMenu.Item destructive>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

// Demo: Disabled Items
function DisabledDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <Button variant="outline" onClick={() => setOpen(!open)}>
          Disabled Items
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Available</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Disabled Option</DropdownMenu.Item>
        <DropdownMenu.Item>Available</DropdownMenu.Item>
        <DropdownMenu.Item disabled>Another Disabled</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

// Demo: Avatar Trigger
function AvatarTriggerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger>
        <button
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer hover:opacity-90"
        >
          AB
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Label>My Account</DropdownMenu.Label>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Profile</DropdownMenu.Item>
        <DropdownMenu.Item>Settings</DropdownMenu.Item>
        <DropdownMenu.Item>Billing</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item>Logout</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}

const demoHeader = {
  title: 'Dropdown Menu',
  desc: 'A menu of actions triggered by a button.',
};

const demos = [
  { mdName: 'Default', title: 'Default', desc: 'Basic dropdown menu usage.', component: <DefaultDemo /> },
  { mdName: 'WithIcons', title: 'With Icons', desc: 'Dropdown items with icons using the <code>icon</code> prop.', component: <WithIconsDemo /> },
  { mdName: 'Shortcuts', title: 'Shortcuts', desc: 'Show keyboard shortcuts using the <code>shortcut</code> prop.', component: <ShortcutsDemo /> },
  { mdName: 'Labels', title: 'With Labels', desc: 'Group items with labels and separators.', component: <LabelsDemo /> },
  { mdName: 'Disabled', title: 'Disabled Items', desc: 'Individual items can be disabled.', component: <DisabledDemo /> },
  { mdName: 'AvatarTrigger', title: 'Avatar Trigger', desc: 'Custom trigger element like an avatar.', component: <AvatarTriggerDemo /> },
];

const demoApi = [
  {
    component: 'DropdownMenu',
    api: [
      { propName: 'open', type: `<code>boolean</code>`, default: `-`, desc: 'Controlled open state' },
      { propName: 'onOpenChange', type: `<code>(open: boolean) => void</code>`, default: `-`, desc: 'Callback when open state changes' },
      { propName: 'placement', type: `<code>'bottom-start'</code> | <code>'bottom-end'</code> | <code>'bottom'</code> | <code>'top-start'</code> | <code>'top-end'</code> | <code>'top'</code>`, default: `<code>'bottom-start'</code>`, desc: 'Menu placement' },
    ],
  },
  {
    component: 'DropdownMenu.Trigger',
    api: [
      { propName: 'asChild', type: `<code>boolean</code>`, default: `-`, desc: 'Merge trigger props with child element' },
    ],
  },
  {
    component: 'DropdownMenu.Content',
    api: [
      { propName: 'align', type: `<code>'start'</code> | <code>'center'</code> | <code>'end'</code>`, default: `<code>'start'</code>`, desc: 'Alignment relative to trigger' },
      { propName: 'sideOffset', type: `<code>number</code>`, default: `<code>4</code>`, desc: 'Distance from trigger' },
    ],
  },
  {
    component: 'DropdownMenu.Item',
    api: [
      { propName: 'disabled', type: `<code>boolean</code>`, default: `-`, desc: 'Disable the item' },
      { propName: 'destructive', type: `<code>boolean</code>`, default: `-`, desc: 'Red destructive style' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon before text' },
      { propName: 'shortcut', type: `<code>string</code>`, default: `-`, desc: 'Keyboard shortcut hint' },
    ],
  },
  {
    component: 'DropdownMenu.Separator',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'DropdownMenu.Label',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
];

export default function DropdownPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
