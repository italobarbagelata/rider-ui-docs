'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Dialog } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

interface Invoice {
  id: string;
  number: string;
  client: { name: string; email: string; avatar: string; company: string };
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'draft' | 'pending' | 'paid' | 'overdue' | 'cancelled';
  issueDate: string;
  dueDate: string;
}

const initialInvoices: Invoice[] = [
  {
    id: '1',
    number: 'INV-2024-001',
    client: { name: 'Alice Johnson', email: 'alice@techcorp.com', avatar: 'AJ', company: 'Tech Corp' },
    items: [
      { description: 'Web Development Services', quantity: 40, unitPrice: 150 },
      { description: 'UI/UX Design', quantity: 20, unitPrice: 120 },
    ],
    subtotal: 8400,
    tax: 840,
    total: 9240,
    status: 'paid',
    issueDate: 'Mar 1, 2024',
    dueDate: 'Mar 15, 2024',
  },
  {
    id: '2',
    number: 'INV-2024-002',
    client: { name: 'Bob Smith', email: 'bob@startup.io', avatar: 'BS', company: 'Startup Inc' },
    items: [
      { description: 'Mobile App Development', quantity: 80, unitPrice: 175 },
    ],
    subtotal: 14000,
    tax: 1400,
    total: 15400,
    status: 'pending',
    issueDate: 'Mar 5, 2024',
    dueDate: 'Mar 20, 2024',
  },
  {
    id: '3',
    number: 'INV-2024-003',
    client: { name: 'Carol Williams', email: 'carol@design.co', avatar: 'CW', company: 'Design Co' },
    items: [
      { description: 'Brand Identity Design', quantity: 1, unitPrice: 2500 },
      { description: 'Marketing Materials', quantity: 1, unitPrice: 1200 },
    ],
    subtotal: 3700,
    tax: 370,
    total: 4070,
    status: 'overdue',
    issueDate: 'Feb 15, 2024',
    dueDate: 'Mar 1, 2024',
  },
  {
    id: '4',
    number: 'INV-2024-004',
    client: { name: 'David Brown', email: 'david@agency.com', avatar: 'DB', company: 'Agency Ltd' },
    items: [
      { description: 'SEO Optimization', quantity: 10, unitPrice: 200 },
    ],
    subtotal: 2000,
    tax: 200,
    total: 2200,
    status: 'draft',
    issueDate: 'Mar 18, 2024',
    dueDate: 'Apr 1, 2024',
  },
  {
    id: '5',
    number: 'INV-2024-005',
    client: { name: 'Eva Martinez', email: 'eva@creative.io', avatar: 'EM', company: 'Creative Studio' },
    items: [
      { description: 'Video Production', quantity: 3, unitPrice: 1500 },
      { description: 'Video Editing', quantity: 5, unitPrice: 300 },
    ],
    subtotal: 6000,
    tax: 600,
    total: 6600,
    status: 'paid',
    issueDate: 'Feb 20, 2024',
    dueDate: 'Mar 5, 2024',
  },
];

const statusColors = {
  draft: 'secondary',
  pending: 'warning',
  paid: 'success',
  overdue: 'error',
  cancelled: 'outline',
} as const;

export default function InvoicesPage() {
  const [invoices] = useState<Invoice[]>(initialInvoices);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredInvoices = invoices.filter((inv) => {
    const matchesSearch =
      inv.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.client.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || inv.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: invoices.reduce((acc, inv) => acc + inv.total, 0),
    paid: invoices.filter((i) => i.status === 'paid').reduce((acc, inv) => acc + inv.total, 0),
    pending: invoices.filter((i) => i.status === 'pending').reduce((acc, inv) => acc + inv.total, 0),
    overdue: invoices.filter((i) => i.status === 'overdue').reduce((acc, inv) => acc + inv.total, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Invoices</h1>
          <p className="text-muted-foreground">Manage and track your invoices</p>
        </div>
        <Button>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Total Invoiced</p>
              <p className="text-xl font-bold mt-1">${stats.total.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Paid</p>
              <p className="text-xl font-bold mt-1 text-green-500">${stats.paid.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Pending</p>
              <p className="text-xl font-bold mt-1 text-yellow-500">${stats.pending.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Overdue</p>
              <p className="text-xl font-bold mt-1 text-red-500">${stats.overdue.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Invoices Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <Input
              placeholder="Search invoices..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />
            <div className="flex gap-2">
              {['all', 'draft', 'pending', 'paid', 'overdue'].map((status) => (
                <Button
                  key={status}
                  variant={filterStatus === status ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => setFilterStatus(status)}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{invoice.number}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar fallback={invoice.client.avatar} className="w-8 h-8" />
                        <div>
                          <p className="font-medium text-sm">{invoice.client.name}</p>
                          <p className="text-xs text-muted-foreground">{invoice.client.company}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold">${invoice.total.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[invoice.status]}>{invoice.status}</Badge>
                    </TableCell>
                    <TableCell>{invoice.issueDate}</TableCell>
                    <TableCell>{invoice.dueDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon-sm" onClick={() => setSelectedInvoice(invoice)}>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Invoice Detail Dialog */}
      <Dialog
        isOpen={!!selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        title={selectedInvoice?.number || 'Invoice Details'}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedInvoice(null)}>Close</Button>
            <Button variant="outline">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Download PDF
            </Button>
            {selectedInvoice?.status === 'pending' && <Button>Mark as Paid</Button>}
          </>
        }
      >
        {selectedInvoice && (
          <div className="py-4 space-y-6">
            {/* Invoice Header */}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold">INVOICE</h3>
                <p className="text-muted-foreground">{selectedInvoice.number}</p>
              </div>
              <Badge variant={statusColors[selectedInvoice.status]} className="text-sm">
                {selectedInvoice.status.toUpperCase()}
              </Badge>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
              <div>
                <p className="text-xs text-muted-foreground">Issue Date</p>
                <p className="font-medium">{selectedInvoice.issueDate}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Due Date</p>
                <p className="font-medium">{selectedInvoice.dueDate}</p>
              </div>
            </div>

            {/* Client Info */}
            <div className="flex items-center gap-4 p-4 border border-border rounded-lg">
              <Avatar fallback={selectedInvoice.client.avatar} className="w-12 h-12" />
              <div>
                <p className="font-semibold">{selectedInvoice.client.name}</p>
                <p className="text-sm text-muted-foreground">{selectedInvoice.client.company}</p>
                <p className="text-sm text-muted-foreground">{selectedInvoice.client.email}</p>
              </div>
            </div>

            {/* Items */}
            <div>
              <h4 className="font-semibold mb-3">Items</h4>
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-3 text-sm font-medium">Description</th>
                      <th className="text-center p-3 text-sm font-medium">Qty</th>
                      <th className="text-right p-3 text-sm font-medium">Price</th>
                      <th className="text-right p-3 text-sm font-medium">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedInvoice.items.map((item, index) => (
                      <tr key={index} className="border-t border-border">
                        <td className="p-3">{item.description}</td>
                        <td className="p-3 text-center">{item.quantity}</td>
                        <td className="p-3 text-right">${item.unitPrice.toLocaleString()}</td>
                        <td className="p-3 text-right font-medium">${(item.quantity * item.unitPrice).toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 pt-4 border-t border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${selectedInvoice.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (10%)</span>
                <span>${selectedInvoice.tax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span>Total</span>
                <span>${selectedInvoice.total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
