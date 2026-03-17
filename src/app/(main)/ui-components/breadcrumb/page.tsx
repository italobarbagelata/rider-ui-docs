'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Breadcrumb } from '@rider-ui/rider-ui';

// Demo: Basic Breadcrumb
function BasicDemo() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Products', href: '/products' },
        { label: 'Category', href: '/products/category' },
        { label: 'Current Page' },
      ]}
    />
  );
}

const basicCode = `<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Category', href: '/products/category' },
    { label: 'Current Page' },
  ]}
/>`;

// Demo: With Icons
function WithIconsDemo() {
  const HomeIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );

  const FolderIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
    </svg>
  );

  return (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/', icon: <HomeIcon /> },
        { label: 'Documents', href: '/documents', icon: <FolderIcon /> },
        { label: 'Project Files', href: '/documents/project' },
        { label: 'Report.pdf' },
      ]}
    />
  );
}

const withIconsCode = `const HomeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

<Breadcrumb
  items={[
    { label: 'Home', href: '/', icon: <HomeIcon /> },
    { label: 'Documents', href: '/documents', icon: <FolderIcon /> },
    { label: 'Project Files', href: '/documents/project' },
    { label: 'Report.pdf' },
  ]}
/>`;

// Demo: Custom Separator
function CustomSeparatorDemo() {
  return (
    <div className="space-y-4">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Details' },
        ]}
        separator="/"
      />
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Details' },
        ]}
        separator=">"
      />
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Details' },
        ]}
        separator={<span className="mx-1 text-primary">|</span>}
      />
    </div>
  );
}

const customSeparatorCode = `{/* Separator: "/" */}
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Details' },
  ]}
  separator="/"
/>

{/* Separator: ">" */}
<Breadcrumb
  items={[...]}
  separator=">"
/>

{/* Custom JSX Separator */}
<Breadcrumb
  items={[...]}
  separator={<span className="mx-1 text-primary">|</span>}
/>`;

// Demo: Max Items (Collapsed)
function MaxItemsDemo() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground mb-2">With maxItems=3 (collapses middle items):</p>
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: 'Electronics', href: '/products/electronics' },
          { label: 'Computers', href: '/products/electronics/computers' },
          { label: 'Laptops', href: '/products/electronics/computers/laptops' },
          { label: 'MacBook Pro' },
        ]}
        maxItems={3}
      />
    </div>
  );
}

const maxItemsCode = `<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Electronics', href: '/products/electronics' },
    { label: 'Computers', href: '/products/electronics/computers' },
    { label: 'Laptops', href: '/products/electronics/computers/laptops' },
    { label: 'MacBook Pro' },
  ]}
  maxItems={3}
/>`;

const demoHeader = {
  title: 'Breadcrumb',
  desc: 'Breadcrumb navigation component that helps users understand their current location within a website hierarchy.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'A simple breadcrumb with navigation items. The last item is automatically styled as the current page.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'WithIcons',
    title: 'With Icons',
    desc: 'Add icons to breadcrumb items for better visual context.',
    component: <WithIconsDemo />,
    code: withIconsCode,
  },
  {
    mdName: 'CustomSeparator',
    title: 'Custom Separator',
    desc: 'Customize the separator between breadcrumb items using text or custom JSX elements.',
    component: <CustomSeparatorDemo />,
    code: customSeparatorCode,
  },
  {
    mdName: 'MaxItems',
    title: 'Max Items (Collapsed)',
    desc: 'Use <code>maxItems</code> to collapse long breadcrumb trails, showing the first item, ellipsis, and the last items.',
    component: <MaxItemsDemo />,
    code: maxItemsCode,
  },
];

const demoApi = [
  {
    component: 'Breadcrumb',
    api: [
      {
        propName: 'items',
        type: `<code>BreadcrumbItem[]</code>`,
        default: `-`,
        desc: 'Array of breadcrumb items to display',
      },
      {
        propName: 'separator',
        type: `<code>ReactNode</code>`,
        default: `<code>ChevronRight icon</code>`,
        desc: 'Custom separator element between items',
      },
      {
        propName: 'maxItems',
        type: `<code>number</code>`,
        default: `-`,
        desc: 'Maximum items to show before collapsing with ellipsis',
      },
      {
        propName: 'className',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Additional CSS classes',
      },
    ],
  },
  {
    component: 'BreadcrumbItem',
    api: [
      {
        propName: 'label',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Text label for the breadcrumb item',
      },
      {
        propName: 'href',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Link URL. If omitted, the item is not clickable',
      },
      {
        propName: 'icon',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Icon to display before the label',
      },
    ],
  },
];

export default function BreadcrumbPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
