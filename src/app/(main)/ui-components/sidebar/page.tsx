'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Sidebar, SidebarGroup, SidebarItem } from '@/components/blocks';
import { Button } from '@rider-ui/rider-ui';

// Icons for demos
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const FolderIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);

const UsersIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const SettingsIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const ChartIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

// Demo: Basic
function BasicDemo() {
  const [active, setActive] = useState('home');

  const sections = [
    {
      items: [
        { id: 'home', label: 'Home', icon: <HomeIcon />, onClick: () => setActive('home') },
        { id: 'projects', label: 'Projects', icon: <FolderIcon />, onClick: () => setActive('projects') },
        { id: 'team', label: 'Team', icon: <UsersIcon />, onClick: () => setActive('team') },
        { id: 'analytics', label: 'Analytics', icon: <ChartIcon />, onClick: () => setActive('analytics') },
      ],
    },
    {
      title: 'Settings',
      items: [
        { id: 'settings', label: 'Settings', icon: <SettingsIcon />, onClick: () => setActive('settings') },
      ],
    },
  ];

  return (
    <div className="h-80 border rounded-lg overflow-hidden">
      <Sidebar sections={sections} activeItem={active} />
    </div>
  );
}

// Demo: Collapsed
function CollapsedDemo() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState('home');

  const sections = [
    {
      items: [
        { id: 'home', label: 'Home', icon: <HomeIcon />, onClick: () => setActive('home') },
        { id: 'projects', label: 'Projects', icon: <FolderIcon />, onClick: () => setActive('projects') },
        { id: 'team', label: 'Team', icon: <UsersIcon />, onClick: () => setActive('team') },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <Button variant="outline" size="sm" onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? 'Expand' : 'Collapse'}
      </Button>
      <div className="h-64 border rounded-lg overflow-hidden">
        <Sidebar sections={sections} activeItem={active} collapsed={collapsed} />
      </div>
    </div>
  );
}

// Demo: With Header and Footer
function WithHeaderDemo() {
  const [active, setActive] = useState('home');

  const sections = [
    {
      items: [
        { id: 'home', label: 'Home', icon: <HomeIcon />, onClick: () => setActive('home') },
        { id: 'projects', label: 'Projects', icon: <FolderIcon />, onClick: () => setActive('projects') },
        { id: 'team', label: 'Team', icon: <UsersIcon />, onClick: () => setActive('team') },
      ],
    },
  ];

  return (
    <div className="h-80 border rounded-lg overflow-hidden">
      <Sidebar
        sections={sections}
        activeItem={active}
        header={
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              R
            </div>
            <span className="font-semibold">Rider UI</span>
          </div>
        }
        footer={
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-muted rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@example.com</p>
            </div>
          </div>
        }
      />
    </div>
  );
}

// Demo: Manual Composition
function ManualDemo() {
  const [active, setActive] = useState('dashboard');

  return (
    <div className="h-80 border rounded-lg overflow-hidden">
      <Sidebar activeItem={active}>
        <SidebarGroup>
          <SidebarItem
            id="dashboard"
            label="Dashboard"
            icon={<HomeIcon />}
            onClick={() => setActive('dashboard')}
          />
          <SidebarItem
            id="projects"
            label="Projects"
            icon={<FolderIcon />}
            onClick={() => setActive('projects')}
            badge={<span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">5</span>}
          />
        </SidebarGroup>
        <SidebarGroup title="Administration">
          <SidebarItem
            id="users"
            label="Users"
            icon={<UsersIcon />}
            onClick={() => setActive('users')}
          />
          <SidebarItem
            id="settings"
            label="Settings"
            icon={<SettingsIcon />}
            onClick={() => setActive('settings')}
          />
          <SidebarItem
            id="disabled"
            label="Disabled Item"
            icon={<ChartIcon />}
            disabled
          />
        </SidebarGroup>
      </Sidebar>
    </div>
  );
}

const demoHeader = {
  title: 'Sidebar',
  desc: 'A vertical navigation sidebar for application layouts.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic sidebar with sections.', component: <BasicDemo /> },
  { mdName: 'Collapsed', title: 'Collapsed', desc: 'Toggle between expanded and collapsed states.', component: <CollapsedDemo /> },
  { mdName: 'WithHeader', title: 'With Header & Footer', desc: 'Sidebar with header and footer slots.', component: <WithHeaderDemo /> },
  { mdName: 'Manual', title: 'Manual Composition', desc: 'Build sidebar manually with <code>SidebarGroup</code> and <code>SidebarItem</code>.', component: <ManualDemo /> },
];

const demoApi = [
  {
    component: 'Sidebar',
    api: [
      { propName: 'collapsed', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Collapse to icon-only mode' },
      { propName: 'sections', type: '<code>SidebarSection[]</code>', default: '-', desc: 'Sections with items' },
      { propName: 'activeItem', type: '<code>string</code>', default: '-', desc: 'Active item ID' },
      { propName: 'header', type: '<code>ReactNode</code>', default: '-', desc: 'Header content' },
      { propName: 'footer', type: '<code>ReactNode</code>', default: '-', desc: 'Footer content' },
    ],
  },
  {
    component: 'SidebarGroup',
    api: [
      { propName: 'title', type: '<code>string</code>', default: '-', desc: 'Group title (hidden when collapsed)' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'SidebarItem elements' },
    ],
  },
  {
    component: 'SidebarItem',
    api: [
      { propName: 'id', type: '<code>string</code>', default: '-', desc: 'Unique item ID (required)' },
      { propName: 'label', type: '<code>string</code>', default: '-', desc: 'Item label (required)' },
      { propName: 'icon', type: '<code>ReactNode</code>', default: '-', desc: 'Item icon' },
      { propName: 'href', type: '<code>string</code>', default: '-', desc: 'Link href (renders as anchor)' },
      { propName: 'onClick', type: '<code>() => void</code>', default: '-', desc: 'Click handler (renders as button)' },
      { propName: 'badge', type: '<code>ReactNode</code>', default: '-', desc: 'Badge element' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disable the item' },
    ],
  },
  {
    component: 'SidebarSection',
    api: [
      { propName: 'title', type: '<code>string</code>', default: '-', desc: 'Section title (optional)' },
      { propName: 'items', type: '<code>SidebarItemConfig[]</code>', default: '-', desc: 'Array of item configurations' },
    ],
  },
];

export default function SidebarPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
