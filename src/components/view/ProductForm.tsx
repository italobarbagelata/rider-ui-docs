'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Input, FormItem, Card, CardContent, CardHeader, Alert, Badge, Switch } from '@rider-ui/rider-ui';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const validationSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  sku: z.string().min(3, 'SKU is required'),
  price: z.string().min(1, 'Price is required'),
  comparePrice: z.string().optional(),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(2, 'Category is required'),
  stock: z.string().min(1, 'Stock quantity is required'),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

type ProductFormData = z.infer<typeof validationSchema>;

interface ProductFormProps {
  initialData?: Partial<ProductFormData>;
  onSubmit?: (data: ProductFormData) => Promise<void>;
  mode?: 'create' | 'edit';
}

export default function ProductForm({
  initialData,
  onSubmit,
  mode = 'create',
}: ProductFormProps) {
  const [isSubmitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = useForm<ProductFormData>({
    defaultValues: {
      isActive: true,
      isFeatured: false,
      ...initialData,
    },
    resolver: zodResolver(validationSchema),
  });

  const productName = watch('name', '');
  const price = watch('price', '');
  const comparePrice = watch('comparePrice', '');

  const handleFormSubmit = async (data: ProductFormData) => {
    setSubmitting(true);
    setMessage('');
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Demo mode
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setMessage(mode === 'create' ? 'Product created successfully!' : 'Product updated successfully!');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const discount = price && comparePrice && parseFloat(comparePrice) > parseFloat(price)
    ? Math.round((1 - parseFloat(price) / parseFloat(comparePrice)) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-0">
              <h2 className="text-xl font-bold">
                {mode === 'create' ? 'New Product' : 'Edit Product'}
              </h2>
              <p className="text-muted-foreground">
                {productName || 'Enter product details'}
              </p>
            </CardHeader>
            <CardContent className="pt-6">
              {message && (
                <Alert
                  className="mb-6"
                  variant={message.includes('successfully') ? 'success' : 'error'}
                >
                  {message}
                </Alert>
              )}

              <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
                {/* Basic Information */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Basic Information</h3>
                  <div className="space-y-4">
                    <FormItem label="Product Name" required error={errors.name?.message}>
                      <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                          <Input placeholder="Premium Wireless Headphones" {...field} />
                        )}
                      />
                    </FormItem>

                    <div className="grid grid-cols-2 gap-4">
                      <FormItem label="SKU" required error={errors.sku?.message}>
                        <Controller
                          name="sku"
                          control={control}
                          render={({ field }) => (
                            <Input placeholder="SKU-001" {...field} />
                          )}
                        />
                      </FormItem>

                      <FormItem label="Category" required error={errors.category?.message}>
                        <Controller
                          name="category"
                          control={control}
                          render={({ field }) => (
                            <Input placeholder="Electronics" {...field} />
                          )}
                        />
                      </FormItem>
                    </div>

                    <FormItem label="Description" required error={errors.description?.message}>
                      <Controller
                        name="description"
                        control={control}
                        render={({ field }) => (
                          <textarea
                            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px] resize-none"
                            placeholder="Describe your product..."
                            {...field}
                          />
                        )}
                      />
                    </FormItem>
                  </div>
                </div>

                {/* Pricing */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Pricing</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <FormItem label="Price" required error={errors.price?.message}>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Controller
                          name="price"
                          control={control}
                          render={({ field }) => (
                            <Input type="number" placeholder="99.99" className="pl-7" {...field} />
                          )}
                        />
                      </div>
                    </FormItem>

                    <FormItem label="Compare at Price" error={errors.comparePrice?.message}>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                        <Controller
                          name="comparePrice"
                          control={control}
                          render={({ field }) => (
                            <Input type="number" placeholder="129.99" className="pl-7" {...field} />
                          )}
                        />
                      </div>
                    </FormItem>
                  </div>
                  {discount && (
                    <Badge variant="secondary" className="mt-2">
                      {discount}% OFF
                    </Badge>
                  )}
                </div>

                {/* Inventory */}
                <div>
                  <h3 className="text-sm font-semibold text-muted-foreground mb-4">Inventory</h3>
                  <FormItem label="Stock Quantity" required error={errors.stock?.message}>
                    <Controller
                      name="stock"
                      control={control}
                      render={({ field }) => (
                        <Input type="number" placeholder="100" {...field} />
                      )}
                    />
                  </FormItem>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-border">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    isLoading={isSubmitting}
                    loadingText={mode === 'create' ? 'Creating...' : 'Saving...'}
                  >
                    {mode === 'create' ? 'Create Product' : 'Save Changes'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Product Image */}
          <Card>
            <CardHeader className="pb-2">
              <h3 className="text-sm font-semibold">Product Image</h3>
            </CardHeader>
            <CardContent>
              <div
                className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition-colors"
                onClick={() => {
                  // Demo: set a placeholder image
                  setImagePreview('https://via.placeholder.com/300x300');
                }}
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Product" className="w-full h-40 object-cover rounded-lg" />
                ) : (
                  <>
                    <svg className="w-12 h-12 mx-auto text-muted-foreground mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-sm text-muted-foreground">Click to upload image</p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Status */}
          <Card>
            <CardHeader className="pb-2">
              <h3 className="text-sm font-semibold">Status</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Active</span>
                <Controller
                  name="isActive"
                  control={control}
                  render={({ field: { value, onChange, ...field } }) => (
                    <Switch checked={value} onCheckedChange={onChange} {...field} />
                  )}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Featured</span>
                <Controller
                  name="isFeatured"
                  control={control}
                  render={({ field: { value, onChange, ...field } }) => (
                    <Switch checked={value} onCheckedChange={onChange} {...field} />
                  )}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
