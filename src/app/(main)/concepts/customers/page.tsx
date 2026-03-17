'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Dialog, FormItem } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  status: 'active' | 'inactive' | 'pending';
  totalOrders: number;
  totalSpent: string;
  avatar: string;
  joinDate: string;
}

const initialCustomers: Customer[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@company.com', phone: '+1 234 567 890', company: 'Tech Corp', status: 'active', totalOrders: 24, totalSpent: '$12,450', avatar: 'AJ', joinDate: 'Jan 15, 2024' },
  { id: '2', name: 'Bob Smith', email: 'bob@startup.io', phone: '+1 345 678 901', company: 'Startup Inc', status: 'active', totalOrders: 18, totalSpent: '$8,320', avatar: 'BS', joinDate: 'Feb 20, 2024' },
  { id: '3', name: 'Carol Williams', email: 'carol@design.co', phone: '+1 456 789 012', company: 'Design Co', status: 'inactive', totalOrders: 5, totalSpent: '$2,100', avatar: 'CW', joinDate: 'Mar 10, 2024' },
  { id: '4', name: 'David Brown', email: 'david@agency.com', phone: '+1 567 890 123', company: 'Agency Ltd', status: 'active', totalOrders: 32, totalSpent: '$18,750', avatar: 'DB', joinDate: 'Jan 5, 2024' },
  { id: '5', name: 'Eva Martinez', email: 'eva@creative.io', phone: '+1 678 901 234', company: 'Creative Studio', status: 'pending', totalOrders: 0, totalSpent: '$0', avatar: 'EM', joinDate: 'Mar 25, 2024' },
];

const statusColors = {
  active: 'success',
  inactive: 'secondary',
  pending: 'outline',
} as const;

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: customers.length,
    active: customers.filter((c) => c.status === 'active').length,
    totalRevenue: customers.reduce((acc, c) => acc + parseFloat(c.totalSpent.replace(/[$,]/g, '')), 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Customers</h1>
          <p className="text-muted-foreground">Manage your customer relationships</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Customer
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Customers</p>
              <p className="text-2xl font-bold mt-1">{stats.total}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Active Customers</p>
              <p className="text-2xl font-bold mt-1">{stats.active}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold mt-1">${stats.totalRevenue.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <Input
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total Spent</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map((customer) => (
                  <TableRow key={customer.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar fallback={customer.avatar} className="w-10 h-10" />
                        <div>
                          <p className="font-medium">{customer.name}</p>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{customer.company}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[customer.status]}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{customer.totalOrders}</TableCell>
                    <TableCell className="font-medium">{customer.totalSpent}</TableCell>
                    <TableCell>{customer.joinDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon-sm" onClick={() => setSelectedCustomer(customer)}>
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </Button>
                        <Button variant="ghost" size="icon-sm">
                          <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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

      {/* Create Customer Dialog */}
      <Dialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Add New Customer"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsCreateOpen(false)}>Create Customer</Button>
          </>
        }
      >
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <FormItem label="First Name">
              <Input placeholder="John" />
            </FormItem>
            <FormItem label="Last Name">
              <Input placeholder="Doe" />
            </FormItem>
          </div>
          <FormItem label="Email">
            <Input type="email" placeholder="john@example.com" />
          </FormItem>
          <FormItem label="Phone">
            <Input type="tel" placeholder="+1 234 567 890" />
          </FormItem>
          <FormItem label="Company">
            <Input placeholder="Company name" />
          </FormItem>
        </div>
      </Dialog>

      {/* View Customer Dialog */}
      <Dialog
        isOpen={!!selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
        title="Customer Details"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedCustomer(null)}>Close</Button>
            <Button>Edit Customer</Button>
          </>
        }
      >
        {selectedCustomer && (
          <div className="py-4">
            <div className="flex items-center gap-4 mb-6">
              <Avatar fallback={selectedCustomer.avatar} className="w-16 h-16" />
              <div>
                <p className="text-xl font-semibold">{selectedCustomer.name}</p>
                <p className="text-muted-foreground">{selectedCustomer.company}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Email</span>
                <span>{selectedCustomer.email}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Phone</span>
                <span>{selectedCustomer.phone}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Status</span>
                <Badge variant={statusColors[selectedCustomer.status]}>{selectedCustomer.status}</Badge>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Total Orders</span>
                <span>{selectedCustomer.totalOrders}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Total Spent</span>
                <span className="font-semibold">{selectedCustomer.totalSpent}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Member Since</span>
                <span>{selectedCustomer.joinDate}</span>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
