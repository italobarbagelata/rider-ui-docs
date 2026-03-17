'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Segment, SegmentItem } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const [value, setValue] = useState<string[]>(['list']);

  const handleChange = (newValue: string | string[]) => {
    setValue(Array.isArray(newValue) ? newValue : [newValue]);
  };

  return (
    <Segment value={value} onChange={handleChange}>
      <SegmentItem value="list">List</SegmentItem>
      <SegmentItem value="grid">Grid</SegmentItem>
      <SegmentItem value="board">Board</SegmentItem>
    </Segment>
  );
}

// Demo: Sizes
function SizesDemo() {
  const [value1, setValue1] = useState<string[]>(['a']);
  const [value2, setValue2] = useState<string[]>(['a']);
  const [value3, setValue3] = useState<string[]>(['a']);

  const handleChange = (setter: React.Dispatch<React.SetStateAction<string[]>>) => (newValue: string | string[]) => {
    setter(Array.isArray(newValue) ? newValue : [newValue]);
  };

  return (
    <div className="space-y-4">
      <Segment value={value1} onChange={handleChange(setValue1)} size="sm">
        <SegmentItem value="a">Small A</SegmentItem>
        <SegmentItem value="b">Small B</SegmentItem>
      </Segment>
      <Segment value={value2} onChange={handleChange(setValue2)} size="md">
        <SegmentItem value="a">Medium A</SegmentItem>
        <SegmentItem value="b">Medium B</SegmentItem>
      </Segment>
      <Segment value={value3} onChange={handleChange(setValue3)} size="lg">
        <SegmentItem value="a">Large A</SegmentItem>
        <SegmentItem value="b">Large B</SegmentItem>
      </Segment>
    </div>
  );
}

// Demo: Full Width
function FullWidthDemo() {
  const [value, setValue] = useState<string[]>(['tab1']);

  const handleChange = (newValue: string | string[]) => {
    setValue(Array.isArray(newValue) ? newValue : [newValue]);
  };

  return (
    <Segment value={value} onChange={handleChange} fullWidth>
      <SegmentItem value="tab1">Tab 1</SegmentItem>
      <SegmentItem value="tab2">Tab 2</SegmentItem>
      <SegmentItem value="tab3">Tab 3</SegmentItem>
    </Segment>
  );
}

// Demo: Disabled
function DisabledDemo() {
  const [value, setValue] = useState<string[]>(['enabled']);

  const handleChange = (newValue: string | string[]) => {
    setValue(Array.isArray(newValue) ? newValue : [newValue]);
  };

  return (
    <Segment value={value} onChange={handleChange}>
      <SegmentItem value="enabled">Enabled</SegmentItem>
      <SegmentItem value="disabled" disabled>Disabled</SegmentItem>
      <SegmentItem value="also-enabled">Also Enabled</SegmentItem>
    </Segment>
  );
}

const demoHeader = {
  title: 'Segment',
  desc: 'A segmented control for switching between views or options.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic segment control.', component: <BasicDemo /> },
  { mdName: 'Sizes', title: 'Sizes', desc: 'Segment in different sizes.', component: <SizesDemo /> },
  { mdName: 'FullWidth', title: 'Full Width', desc: 'Segment that fills its container.', component: <FullWidthDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Disable individual segment items.', component: <DisabledDemo /> },
];

const demoApi = [
  {
    component: 'Segment',
    api: [
      { propName: 'value', type: '<code>string[]</code>', default: '<code>[]</code>', desc: 'Currently selected values' },
      { propName: 'defaultValue', type: '<code>string[]</code>', default: '<code>[]</code>', desc: 'Default selected values (uncontrolled)' },
      { propName: 'onChange', type: '<code>(value: string | string[]) => void</code>', default: '-', desc: 'Change callback' },
      { propName: 'selectionType', type: `<code>'single'</code> | <code>'multiple'</code>`, default: `<code>'single'</code>`, desc: 'Selection mode' },
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Segment size' },
      { propName: 'fullWidth', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Fill container width' },
    ],
  },
  {
    component: 'SegmentItem',
    api: [
      { propName: 'value', type: '<code>string</code>', default: '-', desc: 'Item value (required)' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disable this item' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Item content' },
    ],
  },
];

export default function SegmentPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
