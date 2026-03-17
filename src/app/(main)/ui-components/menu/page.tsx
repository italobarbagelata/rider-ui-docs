'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Menu, MenuItem, MenuGroup, MenuDivider } from '@rider-ui/rider-ui';

// Icons
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const AnalyticsIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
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
  </svg>
);

// Demo: Vertical
function VerticalMenuDemo() {
  const [active, setActive] = useState('dashboard');

  return (
    <Menu defaultActiveKey="dashboard" activeKey={active} onSelect={setActive}>
      <MenuItem itemKey="dashboard" icon={<HomeIcon />}>Dashboard</MenuItem>
      <MenuItem itemKey="analytics" icon={<AnalyticsIcon />}>Analytics</MenuItem>
      <MenuItem itemKey="users" icon={<UsersIcon />}>Users</MenuItem>
      <MenuItem itemKey="settings" icon={<SettingsIcon />}>Settings</MenuItem>
    </Menu>
  );
}

// Demo: Horizontal
function HorizontalMenuDemo() {
  const [active, setActive] = useState('home');

  return (
    <Menu mode="horizontal" activeKey={active} onSelect={setActive}>
      <MenuItem itemKey="home">Home</MenuItem>
      <MenuItem itemKey="products">Products</MenuItem>
      <MenuItem itemKey="about">About</MenuItem>
      <MenuItem itemKey="contact">Contact</MenuItem>
    </Menu>
  );
}

// Demo: With Groups
function GroupsDemo() {
  const [active, setActive] = useState('dashboard');

  return (
    <Menu activeKey={active} onSelect={setActive}>
      <MenuGroup title="Main">
        <MenuItem itemKey="dashboard" icon={<HomeIcon />}>Dashboard</MenuItem>
        <MenuItem itemKey="analytics" icon={<AnalyticsIcon />}>Analytics</MenuItem>
      </MenuGroup>
      <MenuDivider />
      <MenuGroup title="Settings">
        <MenuItem itemKey="users" icon={<UsersIcon />}>Users</MenuItem>
        <MenuItem itemKey="settings" icon={<SettingsIcon />}>Settings</MenuItem>
      </MenuGroup>
    </Menu>
  );
}

// Demo: Collapsed
function CollapsedDemo() {
  const [active, setActive] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
      >
        {collapsed ? 'Expand' : 'Collapse'}
      </button>
      <Menu collapsed={collapsed} activeKey={active} onSelect={setActive}>
        <MenuItem itemKey="dashboard" icon={<HomeIcon />}>Dashboard</MenuItem>
        <MenuItem itemKey="analytics" icon={<AnalyticsIcon />}>Analytics</MenuItem>
        <MenuItem itemKey="users" icon={<UsersIcon />}>Users</MenuItem>
        <MenuItem itemKey="settings" icon={<SettingsIcon />}>Settings</MenuItem>
      </Menu>
    </div>
  );
}

// Demo: Disabled Items
function DisabledDemo() {
  const [active, setActive] = useState('dashboard');

  return (
    <Menu activeKey={active} onSelect={setActive}>
      <MenuItem itemKey="dashboard" icon={<HomeIcon />}>Dashboard</MenuItem>
      <MenuItem itemKey="analytics" icon={<AnalyticsIcon />} disabled>Analytics (disabled)</MenuItem>
      <MenuItem itemKey="users" icon={<UsersIcon />}>Users</MenuItem>
      <MenuItem itemKey="settings" icon={<SettingsIcon />} disabled>Settings (disabled)</MenuItem>
    </Menu>
  );
}

const demoHeader = {
  title: 'Menu',
  desc: 'Menu component for navigation and actions.',
};

const demos = [
  {
    mdName: 'Vertical',
    title: 'Vertical Menu',
    desc: 'Sidebar-style vertical navigation (default mode).',
    component: <VerticalMenuDemo />,
  },
  {
    mdName: 'Horizontal',
    title: 'Horizontal Menu',
    desc: 'Horizontal navigation bar with <code>mode="horizontal"</code>.',
    component: <HorizontalMenuDemo />,
  },
  {
    mdName: 'Groups',
    title: 'With Groups',
    desc: 'Menu items can be organized into groups using <code>Menu.Group</code>.',
    component: <GroupsDemo />,
  },
  {
    mdName: 'Collapsed',
    title: 'Collapsed',
    desc: 'Menu can be collapsed to show only icons.',
    component: <CollapsedDemo />,
  },
  {
    mdName: 'Disabled',
    title: 'Disabled Items',
    desc: 'Individual items can be disabled.',
    component: <DisabledDemo />,
  },
];

const demoApi = [
  {
    component: 'Menu',
    api: [
      { propName: 'mode', type: `<code>'vertical'</code> | <code>'horizontal'</code>`, default: `<code>'vertical'</code>`, desc: 'Menu orientation' },
      { propName: 'defaultActiveKey', type: `<code>string</code>`, default: `-`, desc: 'Default active item key' },
      { propName: 'activeKey', type: `<code>string</code>`, default: `-`, desc: 'Controlled active item key' },
      { propName: 'onSelect', type: `<code>(key: string) => void</code>`, default: `-`, desc: 'Selection callback' },
      { propName: 'collapsed', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Collapse menu (vertical only)' },
    ],
  },
  {
    component: 'MenuItem',
    api: [
      { propName: 'itemKey', type: `<code>string</code>`, default: `-`, desc: 'Unique key for this item' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon to display' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether item is disabled' },
      { propName: 'onClick', type: `<code>() => void</code>`, default: `-`, desc: 'Click callback' },
    ],
  },
  {
    component: 'MenuGroup',
    api: [
      { propName: 'title', type: `<code>string</code>`, default: `-`, desc: 'Group title' },
    ],
  },
];

export default function MenuPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
