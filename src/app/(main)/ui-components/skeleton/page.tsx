'use client';

import { Skeleton, SkeletonText, SkeletonAvatar, SkeletonCard } from '@rider-ui/rider-ui';
import DemoLayout from '@/components/docs/DemoLayout';

const demoHeader = {
  title: 'Skeleton',
  desc: 'Skeleton screens provide a placeholder while content is loading.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Skeleton',
    desc: 'Simple loading placeholders.',
    component: (
      <div className="space-y-3 max-w-md">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    ),
  },
  {
    mdName: 'SkeletonText',
    title: 'Skeleton Text',
    desc: 'Multi-line text skeleton.',
    component: (
      <div className="max-w-md">
        <SkeletonText lines={4} />
      </div>
    ),
  },
  {
    mdName: 'Avatar',
    title: 'Avatar Skeleton',
    desc: 'Skeleton for avatars in different sizes.',
    component: (
      <div className="flex items-center gap-4">
        <SkeletonAvatar size="sm" />
        <SkeletonAvatar size="md" />
        <SkeletonAvatar size="lg" />
        <SkeletonAvatar size="xl" />
      </div>
    ),
  },
  {
    mdName: 'Card',
    title: 'Card Skeleton',
    desc: 'Pre-built skeleton for card content.',
    component: (
      <div className="max-w-sm">
        <SkeletonCard />
      </div>
    ),
  },
  {
    mdName: 'Custom',
    title: 'Custom Compositions',
    desc: 'Combine skeletons for custom layouts.',
    component: (
      <div className="space-y-4 max-w-md">
        {/* User profile skeleton */}
        <div className="flex items-center gap-4">
          <SkeletonAvatar size="lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        {/* List items skeleton */}
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    mdName: 'Circle',
    title: 'Circle Skeleton',
    desc: 'Use <code>circle</code> prop for circular shapes.',
    component: (
      <div className="flex items-center gap-4">
        <Skeleton className="h-12 w-12" circle />
        <Skeleton className="h-16 w-16" circle />
        <Skeleton className="h-20 w-20" circle />
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Skeleton',
    api: [
      { propName: 'circle', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Make skeleton circular' },
      { propName: 'animate', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Enable pulse animation' },
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional CSS classes for sizing' },
    ],
  },
  {
    component: 'SkeletonText',
    api: [
      { propName: 'lines', type: `<code>number</code>`, default: `<code>3</code>`, desc: 'Number of text lines' },
      { propName: 'gap', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Gap between lines' },
    ],
  },
  {
    component: 'SkeletonAvatar',
    api: [
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code>`, default: `<code>'md'</code>`, desc: 'Avatar size' },
    ],
  },
];

export default function SkeletonPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
