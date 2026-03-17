'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent, Button } from '@rider-ui/rider-ui';

// Icons
const HomeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const SettingsIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Demo: Default
function DefaultDemo() {
  return (
    <Tabs defaultValue="home">
      <TabsList>
        <TabsTrigger value="home">Home</TabsTrigger>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="home">
        <p>Welcome to the home tab. This is the main content area.</p>
      </TabsContent>
      <TabsContent value="profile">
        <p>Your profile information will be displayed here.</p>
      </TabsContent>
      <TabsContent value="settings">
        <p>Adjust your settings and preferences here.</p>
      </TabsContent>
    </Tabs>
  );
}

// Demo: Underline Variant
function UnderlineDemo() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList variant="underline">
        <TabsTrigger value="tab1" variant="underline">First</TabsTrigger>
        <TabsTrigger value="tab2" variant="underline">Second</TabsTrigger>
        <TabsTrigger value="tab3" variant="underline">Third</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <p>Content of the first tab.</p>
      </TabsContent>
      <TabsContent value="tab2">
        <p>Content of the second tab.</p>
      </TabsContent>
      <TabsContent value="tab3">
        <p>Content of the third tab.</p>
      </TabsContent>
    </Tabs>
  );
}

// Demo: Pills Variant
function PillsDemo() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList variant="pills">
        <TabsTrigger value="tab1" variant="pills">First</TabsTrigger>
        <TabsTrigger value="tab2" variant="pills">Second</TabsTrigger>
        <TabsTrigger value="tab3" variant="pills">Third</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">
        <p>Content of the first tab.</p>
      </TabsContent>
      <TabsContent value="tab2">
        <p>Content of the second tab.</p>
      </TabsContent>
      <TabsContent value="tab3">
        <p>Content of the third tab.</p>
      </TabsContent>
    </Tabs>
  );
}

// Demo: Icons
function IconsDemo() {
  return (
    <Tabs defaultValue="home">
      <TabsList>
        <TabsTrigger value="home" icon={<HomeIcon />}>Home</TabsTrigger>
        <TabsTrigger value="user" icon={<UserIcon />}>Profile</TabsTrigger>
        <TabsTrigger value="settings" icon={<SettingsIcon />}>Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="home">Home content with icon.</TabsContent>
      <TabsContent value="user">Profile content with icon.</TabsContent>
      <TabsContent value="settings">Settings content with icon.</TabsContent>
    </Tabs>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Enabled</TabsTrigger>
        <TabsTrigger value="tab2" disabled>Disabled</TabsTrigger>
        <TabsTrigger value="tab3">Enabled</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">First tab content.</TabsContent>
      <TabsContent value="tab2">Second tab content (disabled).</TabsContent>
      <TabsContent value="tab3">Third tab content.</TabsContent>
    </Tabs>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview content.</TabsContent>
        <TabsContent value="analytics">Analytics content.</TabsContent>
        <TabsContent value="reports">Reports content.</TabsContent>
      </Tabs>

      <div className="flex gap-2">
        <Button onClick={() => setActiveTab('overview')}>Overview</Button>
        <Button variant="secondary" onClick={() => setActiveTab('analytics')}>Analytics</Button>
        <Button variant="outline" onClick={() => setActiveTab('reports')}>Reports</Button>
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Tabs',
  desc: 'Tabs help to organize related content in a single view which user can easily explore and switch between different views.',
};

const demos = [
  { mdName: 'Default', title: 'Default', desc: 'Default Tabs usage.', component: <DefaultDemo /> },
  { mdName: 'Underline', title: 'Underline', desc: 'Underline style tabs.', component: <UnderlineDemo /> },
  { mdName: 'Pills', title: 'Pills', desc: 'Pills style tabs.', component: <PillsDemo /> },
  { mdName: 'Icons', title: 'Icons', desc: 'TabsTrigger <code>icon</code> prop allows inserting icons.', component: <IconsDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Set <code>disabled</code> to TabsTrigger to prevent interaction.', component: <DisabledDemo /> },
  { mdName: 'ControlledTabs', title: 'Controlled Tabs', desc: 'Example of controlled Tabs.', component: <ControlledDemo /> },
];

const demoApi = [
  {
    component: 'Tabs',
    api: [
      { propName: 'defaultValue', type: `<code>string</code>`, default: `-`, desc: 'Initial value for uncontrolled Tabs' },
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Controlled value of the tab to activate' },
      { propName: 'onValueChange', type: `<code>(value: string) => void</code>`, default: `-`, desc: 'Callback when Tab value changes' },
    ],
  },
  {
    component: 'TabsList',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'underline'</code> | <code>'pills'</code>`, default: `<code>'default'</code>`, desc: 'List style' },
    ],
  },
  {
    component: 'TabsTrigger',
    api: [
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Unique value matched with TabsContent' },
      { propName: 'variant', type: `<code>'default'</code> | <code>'underline'</code> | <code>'pills'</code>`, default: `<code>'default'</code>`, desc: 'Trigger style' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether to disable the tab' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon before text' },
    ],
  },
  {
    component: 'TabsContent',
    api: [
      { propName: 'value', type: `<code>string</code>`, default: `-`, desc: 'Unique value matched with TabsTrigger' },
      { propName: 'forceMount', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Keep content mounted when inactive' },
    ],
  },
];

export default function TabsPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
