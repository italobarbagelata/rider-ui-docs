'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { DatePicker } from '@/components/blocks';

// Note: DatePickerRange is not available in blocks, use two DatePickers
const DatePickerRange = ({ value, onChange, startPlaceholder, endPlaceholder }: {
  value: [Date | null, Date | null];
  onChange: (dates: [Date | null, Date | null]) => void;
  startPlaceholder?: string;
  endPlaceholder?: string;
}) => (
  <div className="flex items-center gap-2">
    <DatePicker
      value={value[0]}
      onChange={(date) => onChange([date, value[1]])}
      placeholder={startPlaceholder}
    />
    <span className="text-muted-foreground">~</span>
    <DatePicker
      value={value[1]}
      onChange={(date) => onChange([value[0], date])}
      placeholder={endPlaceholder}
    />
  </div>
);

// Demo: Basic
function BasicDemo() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <div className="max-w-xs">
      <DatePicker
        value={date}
        onChange={setDate}
        placeholder="Select a date"
      />
    </div>
  );
}

// Demo: With Clear Button
function WithClearDemo() {
  const [date, setDate] = useState<Date | null>(new Date());

  return (
    <div className="max-w-xs">
      <DatePicker
        value={date}
        onChange={setDate}
        placeholder="Select a date"
        clearable
      />
    </div>
  );
}

// Demo: Date Range
function DateRangeDemo() {
  const [value, setValue] = useState<[Date | null, Date | null]>([null, null]);

  return (
    <div className="max-w-md">
      <DatePickerRange
        value={value}
        onChange={setValue}
        startPlaceholder="Start date"
        endPlaceholder="End date"
      />
    </div>
  );
}

// Demo: Min/Max Date
function MinMaxDemo() {
  const [date, setDate] = useState<Date | null>(null);
  const today = new Date();
  const minDate = new Date(today.getFullYear(), today.getMonth(), 1);
  const maxDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  return (
    <div className="max-w-xs">
      <p className="text-sm text-muted-foreground mb-2">
        Only dates within current month are selectable.
      </p>
      <DatePicker
        value={date}
        onChange={setDate}
        placeholder="Select a date"
        minDate={minDate}
        maxDate={maxDate}
      />
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="max-w-xs">
      <DatePicker
        value={new Date()}
        onChange={() => {}}
        disabled
      />
    </div>
  );
}

const demoHeader = {
  title: 'Date Picker',
  desc: 'A date picker component for selecting dates.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic date picker.', component: <BasicDemo /> },
  { mdName: 'WithClear', title: 'With Clear Button', desc: 'Date picker with clear functionality.', component: <WithClearDemo /> },
  { mdName: 'DateRange', title: 'Date Range', desc: 'Select a date range.', component: <DateRangeDemo /> },
  { mdName: 'MinMax', title: 'Min/Max Date', desc: 'Restrict selectable dates.', component: <MinMaxDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Disabled date picker.', component: <DisabledDemo /> },
];

const demoApi = [
  {
    component: 'DatePicker',
    api: [
      { propName: 'value', type: '<code>Date | null</code>', default: '-', desc: 'Selected date' },
      { propName: 'onChange', type: '<code>(date: Date | null) => void</code>', default: '-', desc: 'Change callback' },
      { propName: 'placeholder', type: '<code>string</code>', default: '-', desc: 'Placeholder text' },
      { propName: 'minDate', type: '<code>Date</code>', default: '-', desc: 'Minimum selectable date' },
      { propName: 'maxDate', type: '<code>Date</code>', default: '-', desc: 'Maximum selectable date' },
      { propName: 'clearable', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Show clear button' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disabled state' },
    ],
  },
  {
    component: 'DatePickerRange',
    api: [
      { propName: 'value', type: '<code>[Date | null, Date | null]</code>', default: '<code>[null, null]</code>', desc: 'Selected date range as tuple' },
      { propName: 'onChange', type: '<code>(dates: [Date | null, Date | null]) => void</code>', default: '-', desc: 'Change callback' },
      { propName: 'startPlaceholder', type: '<code>string</code>', default: `<code>'Start date'</code>`, desc: 'Placeholder for start input' },
      { propName: 'endPlaceholder', type: '<code>string</code>', default: `<code>'End date'</code>`, desc: 'Placeholder for end input' },
      { propName: 'separator', type: '<code>ReactNode</code>', default: `<code>'~'</code>`, desc: 'Separator between inputs' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Input size' },
      { propName: 'clearable', type: '<code>boolean</code>', default: '<code>true</code>', desc: 'Show clear button' },
      { propName: 'disabled', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Disabled state' },
    ],
  },
];

export default function DatePickerPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
