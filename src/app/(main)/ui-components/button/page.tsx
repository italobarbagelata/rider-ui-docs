'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Button } from '@rider-ui/rider-ui';

// Icons
const PlusIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
);

const HeartIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const SettingsIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

const UploadIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const DownloadIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

// Demo: Variant
function VariantDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}

// Demo: Size
function SizeDemo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button size="xs">Extra Small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra Large</Button>
    </div>
  );
}

// Demo: Shape
function ShapeDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button shape="square">Square</Button>
      <Button shape="default">Default</Button>
      <Button shape="round">Round</Button>
      <Button shape="pill">Pill</Button>
      <Button shape="circle" size="icon" icon={<PlusIcon />} />
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button disabled>Disabled Primary</Button>
      <Button disabled variant="secondary">Disabled Secondary</Button>
      <Button disabled variant="outline">Disabled Outline</Button>
      <Button disabled variant="ghost">Disabled Ghost</Button>
    </div>
  );
}

// Demo: Icon Only
function IconDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button size="icon" icon={<HeartIcon />} />
      <Button size="icon" icon={<SettingsIcon />} />
      <Button size="icon" variant="outline" icon={<SearchIcon />} />
      <Button size="icon-sm" icon={<HeartIcon />} />
      <Button size="icon-lg" icon={<HeartIcon />} />
    </div>
  );
}

// Demo: Button With Icon
function ButtonWithIconDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button icon={<PlusIcon />}>Add Item</Button>
      <Button iconRight={<ChevronRightIcon />}>Next</Button>
      <Button variant="outline" icon={<UploadIcon />}>Upload</Button>
      <Button variant="secondary" icon={<DownloadIcon />}>Download</Button>
    </div>
  );
}

// Demo: Loading
function LoadingDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button isLoading>Loading...</Button>
      <Button isLoading loadingText="Saving...">Save</Button>
      <Button isLoading variant="secondary">Processing</Button>
      <Button isLoading size="icon" />
    </div>
  );
}

// Demo: Full Width
function FullWidthDemo() {
  return (
    <div className="space-y-4 max-w-md">
      <Button fullWidth>Full Width Primary</Button>
      <Button fullWidth variant="secondary">Full Width Secondary</Button>
      <Button fullWidth variant="outline">Full Width Outline</Button>
    </div>
  );
}

const demoHeader = {
  title: 'Button',
  desc: 'Buttons are used to trigger actions or events. They can contain text, icons, or both.',
};

const demos = [
  { mdName: 'Variant', title: 'Variant', desc: 'Available variants: <code>primary</code>, <code>secondary</code>, <code>outline</code>, <code>ghost</code>, <code>link</code>, <code>destructive</code>.', component: <VariantDemo /> },
  { mdName: 'Size', title: 'Size', desc: 'Buttons come in sizes: <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>. Default is <code>md</code>.', component: <SizeDemo /> },
  { mdName: 'Shape', title: 'Shape', desc: 'Button shapes: <code>default</code>, <code>square</code>, <code>round</code>, <code>pill</code>, <code>circle</code>.', component: <ShapeDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Set <code>disabled</code> to prevent user interaction.', component: <DisabledDemo /> },
  { mdName: 'Icon', title: 'Icon Only', desc: 'Icon-only buttons for compact actions.', component: <IconDemo /> },
  { mdName: 'ButtonWithIcon', title: 'Button With Icon', desc: 'Combine icons with text using <code>icon</code> or <code>iconRight</code> props.', component: <ButtonWithIconDemo /> },
  { mdName: 'Loading', title: 'Loading', desc: 'Set <code>isLoading</code> to show a spinner and disable the button.', component: <LoadingDemo /> },
  { mdName: 'FullWidth', title: 'Full Width', desc: 'Use <code>fullWidth</code> to make the button fill its container.', component: <FullWidthDemo /> },
];

const demoApi = [
  {
    component: 'Button',
    api: [
      { propName: 'variant', type: `<code>'primary'</code> | <code>'secondary'</code> | <code>'outline'</code> | <code>'ghost'</code> | <code>'link'</code> | <code>'destructive'</code>`, default: `<code>'primary'</code>`, desc: 'Visual style of the button' },
      { propName: 'size', type: `<code>'xs'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'icon'</code> | <code>'icon-sm'</code> | <code>'icon-lg'</code>`, default: `<code>'md'</code>`, desc: 'Size of the button' },
      { propName: 'shape', type: `<code>'default'</code> | <code>'square'</code> | <code>'round'</code> | <code>'pill'</code> | <code>'circle'</code>`, default: `<code>'default'</code>`, desc: 'Border radius style' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Prevents user interaction' },
      { propName: 'isLoading', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Shows loading spinner and disables button' },
      { propName: 'loadingText', type: `<code>string</code>`, default: `-`, desc: 'Text to display while loading' },
      { propName: 'fullWidth', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Makes button fill container width' },
      { propName: 'icon', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon to display before children' },
      { propName: 'iconRight', type: `<code>ReactNode</code>`, default: `-`, desc: 'Icon to display after children' },
    ],
  },
];

export default function ButtonPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
