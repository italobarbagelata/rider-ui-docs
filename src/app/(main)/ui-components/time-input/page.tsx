'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { TimeInput, TimeInputRange } from '@/components/blocks';

const demoHeader = {
  title: 'Time Input',
  desc: 'Time input component for selecting times.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Simple time input.',
    component: (
      <div className="max-w-xs">
        <TimeInput defaultValue="09:30" />
      </div>
    ),
  },
  {
    mdName: 'Sizes',
    title: 'Sizes',
    desc: 'Time input in different sizes.',
    component: (
      <div className="space-y-4 max-w-xs">
        <TimeInput size="sm" defaultValue="09:00" placeholder="Small" />
        <TimeInput size="md" defaultValue="12:00" placeholder="Medium" />
        <TimeInput size="lg" defaultValue="18:00" placeholder="Large" />
      </div>
    ),
  },
  {
    mdName: 'Range',
    title: 'Time Range',
    desc: 'Select a start and end time.',
    component: (
      <div className="max-w-md">
        <TimeInputRange
          startValue="09:00"
          endValue="17:00"
        />
      </div>
    ),
  },
  {
    mdName: 'Invalid',
    title: 'Invalid State',
    desc: 'Time input with invalid state.',
    component: (
      <div className="max-w-xs">
        <TimeInput invalid defaultValue="25:00" />
        <p className="text-sm text-destructive mt-1">Invalid time format</p>
      </div>
    ),
  },
  {
    mdName: 'Disabled',
    title: 'Disabled',
    desc: 'Disabled time input.',
    component: (
      <div className="max-w-xs">
        <TimeInput disabled defaultValue="09:30" />
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'TimeInput',
    api: [
      { propName: 'value', type: '<code>string</code>', default: '-', desc: 'Time value (HH:mm format)' },
      { propName: 'onChange', type: '<code>(e: ChangeEvent) => void</code>', default: '-', desc: 'Change callback' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Input size' },
      { propName: 'format', type: `<code>'12h'</code> | <code>'24h'</code>`, default: `<code>'24h'</code>`, desc: 'Time format' },
      { propName: 'minuteStep', type: '<code>number</code>', default: '<code>1</code>', desc: 'Minute step increment' },
      { propName: 'invalid', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Invalid state' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disabled state' },
    ],
  },
  {
    component: 'TimeInputRange',
    api: [
      { propName: 'startValue', type: '<code>string</code>', default: '-', desc: 'Start time value' },
      { propName: 'endValue', type: '<code>string</code>', default: '-', desc: 'End time value' },
      { propName: 'onStartChange', type: '<code>(e: ChangeEvent) => void</code>', default: '-', desc: 'Start time change callback' },
      { propName: 'onEndChange', type: '<code>(e: ChangeEvent) => void</code>', default: '-', desc: 'End time change callback' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Input size' },
    ],
  },
];

export default function TimeInputPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
