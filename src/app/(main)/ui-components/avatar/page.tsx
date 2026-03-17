'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Avatar, AvatarGroup } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar fallback="JD" />
      <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" alt="User" />
    </div>
  );
}

// Demo: Size
function SizeDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="xs" fallback="XS" />
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
      <Avatar size="xl" fallback="XL" />
      <Avatar size="2xl" fallback="2X" />
    </div>
  );
}

// Demo: With Image
function ImageDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
        alt="John Doe"
      />
      <Avatar
        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
        alt="Jane Smith"
      />
      <Avatar
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
        alt="Bob Wilson"
      />
    </div>
  );
}

// Demo: Fallback
function FallbackDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar fallback="JD" />
      <Avatar fallback="AS" />
      <Avatar alt="Michael Brown" />
      <Avatar src="invalid-url.jpg" fallback="FB" />
    </div>
  );
}

// Demo: Status
function StatusDemo() {
  return (
    <div className="flex items-center gap-6">
      <Avatar fallback="ON" status="online" />
      <Avatar fallback="AW" status="away" />
      <Avatar fallback="BU" status="busy" />
      <Avatar fallback="OF" status="offline" />
    </div>
  );
}

// Demo: Avatar Group
function GroupDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Standard group:</p>
        <AvatarGroup>
          <Avatar
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
            alt="User 1"
            className="ring-2 ring-background"
          />
          <Avatar
            src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
            alt="User 2"
            className="ring-2 ring-background"
          />
          <Avatar
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
            alt="User 3"
            className="ring-2 ring-background"
          />
          <Avatar fallback="JD" className="ring-2 ring-background" />
        </AvatarGroup>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">With max count (3):</p>
        <AvatarGroup max={3}>
          <Avatar fallback="A" className="ring-2 ring-background" />
          <Avatar fallback="B" className="ring-2 ring-background" />
          <Avatar fallback="C" className="ring-2 ring-background" />
          <Avatar fallback="D" className="ring-2 ring-background" />
          <Avatar fallback="E" className="ring-2 ring-background" />
          <Avatar fallback="F" className="ring-2 ring-background" />
        </AvatarGroup>
      </div>
    </div>
  );
}

// Demo: Sizes in Group
function GroupSizesDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Small:</p>
        <AvatarGroup size="sm">
          <Avatar fallback="A" className="ring-2 ring-background" />
          <Avatar fallback="B" className="ring-2 ring-background" />
          <Avatar fallback="C" className="ring-2 ring-background" />
        </AvatarGroup>
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Large:</p>
        <AvatarGroup size="lg">
          <Avatar fallback="A" className="ring-2 ring-background" />
          <Avatar fallback="B" className="ring-2 ring-background" />
          <Avatar fallback="C" className="ring-2 ring-background" />
        </AvatarGroup>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Avatar',
  desc: 'Avatar component is used to represent a user or product brand, it can display text, icons, or images.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic avatar with fallback text or image.', component: <BasicDemo /> },
  { mdName: 'Size', title: 'Size', desc: 'Avatar comes in sizes: <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, <code>2xl</code>.', component: <SizeDemo /> },
  { mdName: 'Image', title: 'With Image', desc: 'Avatar with profile images.', component: <ImageDemo /> },
  { mdName: 'Fallback', title: 'Fallback', desc: 'Fallback text when image is not available or fails to load.', component: <FallbackDemo /> },
  { mdName: 'Status', title: 'Status', desc: 'Avatar can have status indicators: <code>online</code>, <code>away</code>, <code>busy</code>, <code>offline</code>.', component: <StatusDemo /> },
  { mdName: 'Group', title: 'Avatar Group', desc: 'Group multiple avatars with overflow indicator.', component: <GroupDemo /> },
  { mdName: 'GroupSizes', title: 'Group Sizes', desc: 'Avatar groups can have different sizes.', component: <GroupSizesDemo /> },
];

const demoApi = [
  {
    component: 'Avatar',
    api: [
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'2xl'</code>`, default: `<code>'md'</code>`, desc: 'Size of avatar' },
      { propName: 'src', type: `<code>string</code>`, default: `-`, desc: 'Image URL' },
      { propName: 'alt', type: `<code>string</code>`, default: `-`, desc: 'Alt text for image' },
      { propName: 'fallback', type: `<code>string</code>`, default: `-`, desc: 'Fallback text (initials)' },
      { propName: 'status', type: `<code>'online'</code> | <code>'offline'</code> | <code>'busy'</code> | <code>'away'</code>`, default: `-`, desc: 'Status indicator' },
    ],
  },
  {
    component: 'AvatarGroup',
    api: [
      { propName: 'max', type: `<code>number</code>`, default: `-`, desc: 'Maximum avatars to display' },
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'2xl'</code>`, default: `<code>'md'</code>`, desc: 'Size of avatars in group' },
    ],
  },
];

export default function AvatarPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
