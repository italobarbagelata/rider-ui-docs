'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Input, Button, Badge, Table, TableHeader, TableBody, TableRow, TableHead, TableCell, Dialog, FormItem, Switch } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'archived';
  image: string;
  sales: number;
}

const initialProducts: Product[] = [
  { id: '1', name: 'Wireless Headphones Pro', sku: 'WHP-001', category: 'Electronics', price: 129.99, stock: 245, status: 'active', image: '🎧', sales: 1234 },
  { id: '2', name: 'Smart Watch Series 5', sku: 'SWS-005', category: 'Electronics', price: 299.99, stock: 89, status: 'active', image: '⌚', sales: 856 },
  { id: '3', name: 'Premium Laptop Stand', sku: 'PLS-012', category: 'Accessories', price: 79.99, stock: 432, status: 'active', image: '💻', sales: 2341 },
  { id: '4', name: 'Mechanical Keyboard RGB', sku: 'MKR-007', category: 'Accessories', price: 149.99, stock: 0, status: 'draft', image: '⌨️', sales: 567 },
  { id: '5', name: 'USB-C Hub 7-in-1', sku: 'UCH-007', category: 'Accessories', price: 49.99, stock: 678, status: 'active', image: '🔌', sales: 3456 },
  { id: '6', name: 'Wireless Mouse Ergonomic', sku: 'WME-003', category: 'Accessories', price: 59.99, stock: 234, status: 'archived', image: '🖱️', sales: 890 },
];

const statusColors = {
  active: 'success',
  draft: 'secondary',
  archived: 'outline',
} as const;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: products.length,
    active: products.filter((p) => p.status === 'active').length,
    lowStock: products.filter((p) => p.stock < 100 && p.stock > 0).length,
    outOfStock: products.filter((p) => p.stock === 0).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button onClick={() => setIsCreateOpen(true)}>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Total Products</p>
              <p className="text-2xl font-bold mt-1">{stats.total}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Active</p>
              <p className="text-2xl font-bold mt-1 text-green-500">{stats.active}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Low Stock</p>
              <p className="text-2xl font-bold mt-1 text-orange-500">{stats.lowStock}</p>
            </CardContent>
          </Card>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground">Out of Stock</p>
              <p className="text-2xl font-bold mt-1 text-red-500">{stats.outOfStock}</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Products */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-sm"
            />
            <div className="flex gap-2">
              <Button
                variant={viewMode === 'table' ? 'secondary' : 'outline'}
                size="icon-sm"
                onClick={() => setViewMode('table')}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </Button>
              <Button
                variant={viewMode === 'grid' ? 'secondary' : 'outline'}
                size="icon-sm"
                onClick={() => setViewMode('grid')}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {viewMode === 'table' ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Sales</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-xl">
                            {product.image}
                          </div>
                          <span className="font-medium">{product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{product.sku}</TableCell>
                      <TableCell>{product.category}</TableCell>
                      <TableCell className="font-medium">${product.price}</TableCell>
                      <TableCell>
                        <span className={product.stock === 0 ? 'text-red-500' : product.stock < 100 ? 'text-orange-500' : ''}>
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell>{product.sales.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={statusColors[product.status]}>{product.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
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
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-2xl">
                          {product.image}
                        </div>
                        <Badge variant={statusColors[product.status]}>{product.status}</Badge>
                      </div>
                      <h3 className="font-semibold mb-1">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{product.sku}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">${product.price}</span>
                        <span className={`text-sm ${product.stock === 0 ? 'text-red-500' : 'text-muted-foreground'}`}>
                          {product.stock} in stock
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Create Product Dialog */}
      <Dialog
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Add New Product"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => setIsCreateOpen(false)}>Create Product</Button>
          </>
        }
      >
        <div className="space-y-4 py-4">
          <FormItem label="Product Name">
            <Input placeholder="Premium Wireless Headphones" />
          </FormItem>
          <div className="grid grid-cols-2 gap-4">
            <FormItem label="SKU">
              <Input placeholder="SKU-001" />
            </FormItem>
            <FormItem label="Category">
              <Input placeholder="Electronics" />
            </FormItem>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FormItem label="Price">
              <Input type="number" placeholder="99.99" />
            </FormItem>
            <FormItem label="Stock">
              <Input type="number" placeholder="100" />
            </FormItem>
          </div>
          <FormItem label="Description">
            <textarea
              className="w-full h-24 px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Product description..."
            />
          </FormItem>
          <div className="flex items-center justify-between">
            <span className="text-sm">Active</span>
            <Switch defaultChecked />
          </div>
        </div>
      </Dialog>
    </div>
  );
}
