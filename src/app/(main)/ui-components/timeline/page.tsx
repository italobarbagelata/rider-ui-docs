'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Timeline, TimelineItem } from '@/components/blocks';

const demoHeader = {
  title: 'Timeline',
  desc: 'A timeline component for displaying chronological events.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Basic timeline with simple items.',
    component: (
      <Timeline>
        <TimelineItem label="Jan 15">
          <div className="font-medium">Order Placed</div>
          <div className="text-sm text-muted-foreground">Your order has been placed.</div>
        </TimelineItem>
        <TimelineItem label="Jan 16">
          <div className="font-medium">Processing</div>
          <div className="text-sm text-muted-foreground">We are processing your order.</div>
        </TimelineItem>
        <TimelineItem label="Jan 17">
          <div className="font-medium">Shipped</div>
          <div className="text-sm text-muted-foreground">Your order has been shipped.</div>
        </TimelineItem>
        <TimelineItem label="Jan 18" isLast>
          <div className="font-medium">Delivered</div>
          <div className="text-sm text-muted-foreground">Your order has been delivered.</div>
        </TimelineItem>
      </Timeline>
    ),
  },
  {
    mdName: 'WithMedia',
    title: 'With Custom Media',
    desc: 'Timeline items with custom media elements.',
    component: (
      <Timeline>
        <TimelineItem
          label="10:30 AM"
          media={
            <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center text-white">
              ✓
            </div>
          }
        >
          <div className="font-medium">Order Confirmed</div>
          <div className="text-sm text-muted-foreground">Jan 15, 2024</div>
        </TimelineItem>
        <TimelineItem
          label="2:00 PM"
          media={
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
              📦
            </div>
          }
        >
          <div className="font-medium">Packed</div>
          <div className="text-sm text-muted-foreground">Jan 15, 2024</div>
        </TimelineItem>
        <TimelineItem
          label="9:00 AM"
          media={
            <div className="w-8 h-8 rounded-full bg-info flex items-center justify-center text-white">
              🚚
            </div>
          }
          isLast
        >
          <div className="font-medium">In Transit</div>
          <div className="text-sm text-muted-foreground">Jan 16, 2024</div>
        </TimelineItem>
      </Timeline>
    ),
  },
  {
    mdName: 'Colored',
    title: 'Colored',
    desc: 'Timeline items with different colors.',
    component: (
      <Timeline>
        <TimelineItem color="success">
          <div className="font-medium">Completed</div>
          <div className="text-sm text-muted-foreground">Task completed successfully</div>
        </TimelineItem>
        <TimelineItem color="primary">
          <div className="font-medium">In Progress</div>
          <div className="text-sm text-muted-foreground">Currently working on this</div>
        </TimelineItem>
        <TimelineItem color="warning">
          <div className="font-medium">Pending Review</div>
          <div className="text-sm text-muted-foreground">Waiting for review</div>
        </TimelineItem>
        <TimelineItem color="error" isLast>
          <div className="font-medium">Failed</div>
          <div className="text-sm text-muted-foreground">Task failed</div>
        </TimelineItem>
      </Timeline>
    ),
  },
  {
    mdName: 'Sizes',
    title: 'Sizes',
    desc: 'Timeline with different dot sizes.',
    component: (
      <div className="space-y-8">
        <Timeline>
          <TimelineItem size="sm">
            <div className="font-medium">Small dot</div>
          </TimelineItem>
          <TimelineItem size="md">
            <div className="font-medium">Medium dot (default)</div>
          </TimelineItem>
          <TimelineItem size="lg" isLast>
            <div className="font-medium">Large dot</div>
          </TimelineItem>
        </Timeline>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Timeline',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'TimelineItem elements' },
      { propName: 'mode', type: `<code>'left'</code> | <code>'right'</code> | <code>'alternate'</code>`, default: `<code>'left'</code>`, desc: 'Timeline mode' },
    ],
  },
  {
    component: 'TimelineItem',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Item content' },
      { propName: 'label', type: '<code>ReactNode</code>', default: '-', desc: 'Label displayed above content' },
      { propName: 'media', type: '<code>ReactNode</code>', default: '-', desc: 'Custom media element (replaces dot)' },
      { propName: 'color', type: `<code>'default'</code> | <code>'primary'</code> | <code>'success'</code> | <code>'warning'</code> | <code>'error'</code> | <code>'info'</code>`, default: `<code>'default'</code>`, desc: 'Dot color' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Dot size' },
      { propName: 'isLast', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Hides connecting line' },
    ],
  },
];

export default function TimelinePage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
