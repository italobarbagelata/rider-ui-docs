'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { useState } from 'react';
import { Pagination, Select } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  const [page, setPage] = useState(1);

  return (
    <Pagination page={page} totalPages={5} onPageChange={setPage} />
  );
}

// Demo: More (with ellipsis)
function MoreDemo() {
  const [page, setPage] = useState(1);

  return (
    <Pagination page={page} totalPages={50} onPageChange={setPage} />
  );
}

// Demo: Sibling Count
function SiblingCountDemo() {
  const [page, setPage] = useState(10);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">siblingCount=1 (default)</p>
        <Pagination page={page} totalPages={20} onPageChange={setPage} siblingCount={1} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">siblingCount=2</p>
        <Pagination page={page} totalPages={20} onPageChange={setPage} siblingCount={2} />
      </div>
    </div>
  );
}

// Demo: Sizes
function SizesDemo() {
  const [page, setPage] = useState(3);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Small</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} size="sm" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Medium (default)</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} size="md" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Large</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} size="lg" />
      </div>
    </div>
  );
}

// Demo: Hide Buttons
function HideButtonsDemo() {
  const [page, setPage] = useState(3);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Without first/last buttons</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} showFirstLast={false} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Without prev/next buttons</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} showPrevNext={false} />
      </div>
      <div>
        <p className="text-sm text-muted-foreground mb-2">Page numbers only</p>
        <Pagination page={page} totalPages={10} onPageChange={setPage} showFirstLast={false} showPrevNext={false} />
      </div>
    </div>
  );
}

// Demo: Page Size
function PageSizeDemo() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const total = 100;
  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Items per page:</span>
        <Select
          value={String(pageSize)}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          className="w-24"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </Select>
        <span className="text-sm text-muted-foreground">
          Total: {total} items, {totalPages} pages
        </span>
      </div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

// Demo: Controlled
function ControlledDemo() {
  const [page, setPage] = useState(3);
  const totalPages = 10;

  return (
    <div className="space-y-4">
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Current page: {page}</span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(1)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            First
          </button>
          <button
            onClick={() => setPage(5)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Page 5
          </button>
          <button
            onClick={() => setPage(totalPages)}
            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
}

// Demo: Disabled
function DisabledDemo() {
  const [page, setPage] = useState(3);

  return (
    <Pagination page={page} totalPages={10} onPageChange={setPage} disabled />
  );
}

const demoHeader = {
  title: 'Pagination',
  desc: 'Pagination divides content into several pages and allows users to navigate between them.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of Pagination.', component: <BasicDemo /> },
  { mdName: 'More', title: 'More', desc: 'Pagination will display ellipsis when the page count overflows.', component: <MoreDemo /> },
  { mdName: 'SiblingCount', title: 'Sibling Count', desc: 'Control the number of visible page buttons around the current page.', component: <SiblingCountDemo /> },
  { mdName: 'Sizes', title: 'Sizes', desc: 'Pagination comes in <code>sm</code>, <code>md</code>, and <code>lg</code> sizes.', component: <SizesDemo /> },
  { mdName: 'HideButtons', title: 'Hide Buttons', desc: 'Show/hide first, last, previous, and next buttons.', component: <HideButtonsDemo /> },
  { mdName: 'PageSize', title: 'Page Sizes', desc: 'Example with dynamic page size calculation.', component: <PageSizeDemo /> },
  { mdName: 'Controlled', title: 'Controlled', desc: 'Example of controlled pagination.', component: <ControlledDemo /> },
  { mdName: 'Disabled', title: 'Disabled', desc: 'Pagination can be disabled.', component: <DisabledDemo /> },
];

const demoApi = [
  {
    component: 'Pagination',
    api: [
      { propName: 'page', type: `<code>number</code>`, default: `-`, desc: 'Current page number (1-indexed)' },
      { propName: 'totalPages', type: `<code>number</code>`, default: `-`, desc: 'Total number of pages' },
      { propName: 'onPageChange', type: `<code>(page: number) => void</code>`, default: `-`, desc: 'Callback when page changes' },
      { propName: 'siblingCount', type: `<code>number</code>`, default: `<code>1</code>`, desc: 'Number of page buttons around current page' },
      { propName: 'showFirstLast', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Show first/last page buttons' },
      { propName: 'showPrevNext', type: `<code>boolean</code>`, default: `<code>true</code>`, desc: 'Show previous/next buttons' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Size variant' },
      { propName: 'disabled', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Disable the pagination' },
    ],
  },
];

export default function PaginationPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
