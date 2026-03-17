'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
} from '@rider-ui/rider-ui';

const invoices = [
  { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
  { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
  { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
  { invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
  { invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: '$550.00' },
];

// Demo: Basic
function BasicDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

// Demo: With Footer
function WithFooterDemo() {
  const total = '$1,750.00';

  return (
    <Table>
      <TableCaption>A list of your recent invoices.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.invoice}>
            <TableCell className="font-medium">{invoice.invoice}</TableCell>
            <TableCell>{invoice.status}</TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">{total}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

// Demo: Striped
function StripedDemo() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
          { name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
          { name: 'Bob Wilson', email: 'bob@example.com', role: 'Editor' },
          { name: 'Alice Brown', email: 'alice@example.com', role: 'User' },
        ].map((user, i) => (
          <TableRow key={user.email} className={i % 2 === 0 ? 'bg-muted/50' : ''}>
            <TableCell className="font-medium">{user.name}</TableCell>
            <TableCell>{user.email}</TableCell>
            <TableCell>{user.role}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

const demoHeader = {
  title: 'Table',
  desc: 'A responsive table component for displaying tabular data.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic table with header and body.', component: <BasicDemo /> },
  { mdName: 'WithFooter', title: 'With Footer & Caption', desc: 'Table with footer and caption.', component: <WithFooterDemo /> },
  { mdName: 'Striped', title: 'Striped Rows', desc: 'Alternate row colors for better readability.', component: <StripedDemo /> },
];

const demoApi = [
  {
    component: 'Table',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Table content (TableHeader, TableBody, etc.)' },
      { propName: 'className', type: '<code>string</code>', default: '-', desc: 'Additional CSS classes' },
    ],
  },
  {
    component: 'TableHeader / TableBody / TableFooter',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Row elements' },
    ],
  },
  {
    component: 'TableRow',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Cell elements' },
      { propName: 'data-state', type: '<code>string</code>', default: '-', desc: 'Row state (e.g., "selected")' },
    ],
  },
  {
    component: 'TableHead / TableCell',
    api: [
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Cell content' },
      { propName: 'colSpan', type: '<code>number</code>', default: '-', desc: 'Column span' },
    ],
  },
];

export default function TablePage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
