'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Switch } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="flex items-center gap-4">
      <Switch />
      <Switch defaultChecked />
    </div>
  );
}

// Demo: With Label
function LabelDemo() {
  return (
    <div className="space-y-4">
      <Switch label="Enable notifications" />
      <Switch label="Dark mode" defaultChecked />
      <Switch
        label="Feature flag"
        description="Enable experimental features"
      />
    </div>
  );
}

// Demo: Label Position
function LabelPositionDemo() {
  return (
    <div className="space-y-4">
      <Switch label="Label on the right (default)" />
      <Switch label="Label on the left" labelPosition="left" />
    </div>
  );
}

// Demo: Sizes
function SizesDemo() {
  return (
    <div className="flex items-center gap-6">
      <Switch size="sm" label="Small" />
      <Switch size="md" label="Medium" />
      <Switch size="lg" label="Large" />
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="flex items-center gap-4">
      <Switch disabled label="Disabled off" />
      <Switch disabled defaultChecked label="Disabled on" />
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-4">
      <Switch
        checked={checked}
        onCheckedChange={setChecked}
        label="Controlled Switch"
      />
      <p className="text-sm text-muted-foreground">
        Status: <code className="bg-muted px-2 py-0.5 rounded">{checked ? 'enabled' : 'disabled'}</code>
      </p>
      <div className="flex gap-2">
        <button
          onClick={() => setChecked(true)}
          className="px-3 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90"
        >
          Enable
        </button>
        <button
          onClick={() => setChecked(false)}
          className="px-3 py-1.5 text-sm bg-secondary text-secondary-foreground rounded-lg hover:opacity-90"
        >
          Disable
        </button>
        <button
          onClick={() => setChecked(!checked)}
          className="px-3 py-1.5 text-sm border border-input rounded-lg hover:opacity-90"
        >
          Toggle
        </button>
      </div>
    </div>
  );
}

// Demo: Settings Example
function SettingsDemo() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSave: true,
    publicProfile: false,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-md space-y-4 p-4 border border-border rounded-lg">
      <h3 className="font-semibold">Settings</h3>
      <div className="space-y-3">
        <Switch
          checked={settings.notifications}
          onCheckedChange={() => toggle('notifications')}
          label="Push notifications"
          description="Receive push notifications on your device"
        />
        <Switch
          checked={settings.darkMode}
          onCheckedChange={() => toggle('darkMode')}
          label="Dark mode"
          description="Use dark theme"
        />
        <Switch
          checked={settings.autoSave}
          onCheckedChange={() => toggle('autoSave')}
          label="Auto-save"
          description="Automatically save your work"
        />
        <Switch
          checked={settings.publicProfile}
          onCheckedChange={() => toggle('publicProfile')}
          label="Public profile"
          description="Make your profile visible to others"
        />
      </div>
    </div>
  );
}

const demoHeader = {
  title: 'Switch',
  desc: 'Switch component used as an alternative to Checkbox for toggling between enabled or disabled states.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic example for Switch.', component: <BasicDemo /> },
  { mdName: 'Label', title: 'With Label', desc: 'Switch with label and optional description.', component: <LabelDemo /> },
  { mdName: 'LabelPosition', title: 'Label Position', desc: 'Label can be positioned left or right.', component: <LabelPositionDemo /> },
  { mdName: 'Sizes', title: 'Sizes', desc: 'Three sizes available: <code>sm</code>, <code>md</code>, and <code>lg</code>.', component: <SizesDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Set <code>disabled</code> to true to disable the Switch.', component: <DisabledDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Controlled example with external state management.', component: <ControlledDemo /> },
  { mdName: 'Settings', title: 'Settings Example', desc: 'Real-world settings panel example.', component: <SettingsDemo /> },
];

const demoApi = [
  {
    component: 'Switch',
    api: [
      { propName: 'checked', type: `<code>boolean</code>`, default: `-`, desc: 'Controlled checked state' },
      { propName: 'defaultChecked', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Initial checked state (uncontrolled)' },
      { propName: 'onCheckedChange', type: `<code>(checked: boolean) => void</code>`, default: `-`, desc: 'Callback when checked changes' },
      { propName: 'label', type: `<code>string</code>`, default: `-`, desc: 'Label text' },
      { propName: 'description', type: `<code>string</code>`, default: `-`, desc: 'Description text below label' },
      { propName: 'labelPosition', type: `<code>'left'</code> | <code>'right'</code>`, default: `<code>'right'</code>`, desc: 'Position of the label' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Size of the Switch' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Whether the Switch is disabled' },
    ],
  },
];

export default function SwitchPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
