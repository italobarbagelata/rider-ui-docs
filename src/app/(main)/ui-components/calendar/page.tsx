'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Calendar } from '@/components/blocks';

// Demo: Basic
function BasicDemo() {
  const [value, setValue] = useState<Date | null>(new Date());

  return (
    <Calendar
      value={value}
      onChange={(date) => setValue(date as Date)}
    />
  );
}

// Demo: Multiple Selection
function MultipleSelectionDemo() {
  const [values, setValues] = useState<Date[]>([new Date()]);

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Selected dates: {values.map(d => d.toLocaleDateString()).join(', ')}
      </p>
      <Calendar
        value={values}
        onChange={(dates) => setValues(dates as Date[])}
        multipleSelection
      />
    </div>
  );
}

// Demo: Two Month View
function TwoMonthViewDemo() {
  const [value, setValue] = useState<Date | null>(new Date());

  return (
    <Calendar
      value={value}
      onChange={(date) => setValue(date as Date)}
      dateViewCount={2}
    />
  );
}

// Demo: Disabled Dates
function DisabledDatesDemo() {
  const [value, setValue] = useState<Date | null>(new Date());

  // Disable weekends
  const disabledDate = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Weekends are disabled.
      </p>
      <Calendar
        value={value}
        onChange={(date) => setValue(date as Date)}
        disabledDate={disabledDate}
      />
    </div>
  );
}

// Demo: Min/Max Date
function MinMaxDemo() {
  const [value, setValue] = useState<Date | null>(new Date());
  const today = new Date();
  const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const maxDate = new Date(today.getFullYear(), today.getMonth() + 2, today.getDate());

  return (
    <div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Only dates from today to 2 months ahead are selectable.
      </p>
      <Calendar
        value={value}
        onChange={(date) => setValue(date as Date)}
        minDate={minDate}
        maxDate={maxDate}
      />
    </div>
  );
}

const demoHeader = {
  title: 'Calendar',
  desc: 'A calendar component for displaying and selecting dates.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic calendar usage.', component: <BasicDemo /> },
  { mdName: 'MultipleSelection', title: 'Multiple Selection', desc: 'Select multiple dates.', component: <MultipleSelectionDemo /> },
  { mdName: 'TwoMonthView', title: 'Two Month View', desc: 'Display two months side by side.', component: <TwoMonthViewDemo /> },
  { mdName: 'DisabledDates', title: 'Disabled Dates', desc: 'Disable specific dates using a function.', component: <DisabledDatesDemo /> },
  { mdName: 'MinMax', title: 'Min/Max Date', desc: 'Restrict selectable dates to a range.', component: <MinMaxDemo /> },
];

const demoApi = [
  {
    component: 'Calendar',
    api: [
      { propName: 'value', type: '<code>Date | Date[] | null</code>', default: '-', desc: 'Selected date(s)' },
      { propName: 'onChange', type: '<code>(date: Date | Date[]) => void</code>', default: '-', desc: 'Callback when date is selected' },
      { propName: 'dateViewCount', type: '<code>1 | 2</code>', default: '<code>1</code>', desc: 'Number of months to display' },
      { propName: 'multipleSelection', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Allow selecting multiple dates' },
      { propName: 'disabledDate', type: '<code>(date: Date) => boolean</code>', default: '-', desc: 'Function to determine if a date is disabled' },
      { propName: 'minDate', type: '<code>Date</code>', default: '-', desc: 'Minimum selectable date' },
      { propName: 'maxDate', type: '<code>Date</code>', default: '-', desc: 'Maximum selectable date' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Calendar size' },
    ],
  },
];

export default function CalendarPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
