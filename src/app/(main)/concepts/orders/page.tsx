'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Dialog, Progress } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customer: { name: string; email: string; avatar: string };
  items: OrderItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  paymentMethod: string;
  shippingAddress: string;
}

const initialOrders: Order[] = [
  {
    id: 'ORD-001',
    customer: { name: 'Alice Johnson', email: 'alice@example.com', avatar: 'AJ' },
    items: [
      { name: 'Wireless Headphones Pro', quantity: 1, price: 129.99 },
      { name: 'USB-C Hub 7-in-1', quantity: 2, price: 49.99 },
    ],
    total: 229.97,
    status: 'delivered',
    date: 'Mar 15, 2024',
    paymentMethod: 'Credit Card',
    shippingAddress: '123 Main St, New York, NY 10001',
  },
  {
    id: 'ORD-002',
    customer: { name: 'Bob Smith', email: 'bob@example.com', avatar: 'BS' },
    items: [{ name: 'Smart Watch Series 5', quantity: 1, price: 299.99 }],
    total: 299.99,
    status: 'shipped',
    date: 'Mar 16, 2024',
    paymentMethod: 'PayPal',
    shippingAddress: '456 Oak Ave, Los Angeles, CA 90001',
  },
  {
    id: 'ORD-003',
    customer: { name: 'Carol Williams', email: 'carol@example.com', avatar: 'CW' },
    items: [
      { name: 'Premium Laptop Stand', quantity: 1, price: 79.99 },
      { name: 'Mechanical Keyboard RGB', quantity: 1, price: 149.99 },
    ],
    total: 229.98,
    status: 'processing',
    date: 'Mar 17, 2024',
    paymentMethod: 'Credit Card',
    shippingAddress: '789 Pine Rd, Chicago, IL 60601',
  },
  {
    id: 'ORD-004',
    customer: { name: 'David Brown', email: 'david@example.com', avatar: 'DB' },
    items: [{ name: 'Wireless Mouse Ergonomic', quantity: 3, price: 59.99 }],
    total: 179.97,
    status: 'pending',
    date: 'Mar 18, 2024',
    paymentMethod: 'Bank Transfer',
    shippingAddress: '321 Elm St, Houston, TX 77001',
  },
  {
    id: 'ORD-005',
    customer: { name: 'Eva Martinez', email: 'eva@example.com', avatar: 'EM' },
    items: [{ name: 'USB-C Hub 7-in-1', quantity: 1, price: 49.99 }],
    total: 49.99,
    status: 'cancelled',
    date: 'Mar 14, 2024',
    paymentMethod: 'Credit Card',
    shippingAddress: '654 Maple Dr, Phoenix, AZ 85001',
  },
];

const statusColors = {
  pending: 'outline',
  processing: 'secondary',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'error',
} as const;

const statusSteps = ['pending', 'processing', 'shipped', 'delivered'] as const;

export default function OrdersPage() {
  const [orders] = useState<Order[]>(initialOrders);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    revenue: orders.filter((o) => o.status !== 'cancelled').reduce((acc, o) => acc + o.total, 0),
  };

  const getStatusProgress = (status: Order['status']) => {
    if (status === 'cancelled') return 0;
    const index = statusSteps.indexOf(status as typeof statusSteps[number]);
    return ((index + 1) / statusSteps.length) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage customer orders</p>
        </div>
        <Button variant="outline">
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          Export
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('all')}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Total Orders</p>
              <p className="text-xl font-bold mt-1">{stats.total}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('pending')}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Pending</p>
              <p className="text-xl font-bold mt-1 text-orange-500">{stats.pending}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('processing')}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Processing</p>
              <p className="text-xl font-bold mt-1 text-blue-500">{stats.processing}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('shipped')}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Shipped</p>
              <p className="text-xl font-bold mt-1 text-purple-500">{stats.shipped}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('delivered')}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Delivered</p>
              <p className="text-xl font-bold mt-1 text-green-500">{stats.delivered}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">Revenue</p>
              <p className="text-xl font-bold mt-1">${stats.revenue.toLocaleString()}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Orders Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <Input
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />
            <div className="flex gap-2">
              {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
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
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar fallback={order.customer.avatar} className="w-8 h-8" />
                        <div>
                          <p className="font-medium text-sm">{order.customer.name}</p>
                          <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{order.items.length} item(s)</TableCell>
                    <TableCell className="font-medium">${order.total.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge variant={statusColors[order.status]}>{order.status}</Badge>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedOrder(order)}>
                        View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Order Detail Dialog */}
      <Dialog
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={`Order ${selectedOrder?.id || ''}`}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>Close</Button>
            {selectedOrder?.status !== 'delivered' && selectedOrder?.status !== 'cancelled' && (
              <Button>Update Status</Button>
            )}
          </>
        }
      >
        {selectedOrder && (
          <div className="py-4 space-y-6">
            {/* Status Progress */}
            {selectedOrder.status !== 'cancelled' && (
              <div>
                <div className="flex justify-between mb-2">
                  {statusSteps.map((step, index) => (
                    <div key={step} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        statusSteps.indexOf(selectedOrder.status as typeof statusSteps[number]) >= index
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-xs mt-1 capitalize">{step}</span>
                    </div>
                  ))}
                </div>
                <Progress value={getStatusProgress(selectedOrder.status)} className="h-2" />
              </div>
            )}

            {/* Customer Info */}
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <Avatar fallback={selectedOrder.customer.avatar} className="w-12 h-12" />
              <div>
                <p className="font-semibold">{selectedOrder.customer.name}</p>
                <p className="text-sm text-muted-foreground">{selectedOrder.customer.email}</p>
              </div>
            </div>

            {/* Order Items */}
            <div>
              <h4 className="font-semibold mb-3">Order Items</h4>
              <div className="space-y-2">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
                <div className="flex justify-between items-center p-3 border-t border-border mt-4">
                  <p className="font-semibold">Total</p>
                  <p className="text-lg font-bold">${selectedOrder.total.toFixed(2)}</p>
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Payment Method</p>
                <p className="font-medium">{selectedOrder.paymentMethod}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Order Date</p>
                <p className="font-medium">{selectedOrder.date}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-muted-foreground">Shipping Address</p>
                <p className="font-medium">{selectedOrder.shippingAddress}</p>
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </div>
  );
}
