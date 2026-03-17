'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Input, FormItem, Card, CardContent, CardHeader, Alert, Avatar, Badge } from '@rider-ui/rider-ui';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const validationSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  company: z.string().optional(),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  country: z.string().min(2, 'Country is required'),
});

type CustomerFormData = z.infer<typeof validationSchema>;

interface CustomerFormProps {
  initialData?: Partial<CustomerFormData>;
  onSubmit?: (data: CustomerFormData) => Promise<void>;
  mode?: 'create' | 'edit';
}

export default function CustomerForm({
  initialData,
  onSubmit,
  mode = 'create',
}: CustomerFormProps) {
  const [isSubmitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const {
    handleSubmit,
    formState: { errors },
    control,
    watch,
  } = useForm<CustomerFormData>({
    defaultValues: initialData || {},
    resolver: zodResolver(validationSchema),
  });

  const firstName = watch('firstName', '');
  const lastName = watch('lastName', '');

  const handleFormSubmit = async (data: CustomerFormData) => {
    setSubmitting(true);
    setMessage('');
    try {
      if (onSubmit) {
        await onSubmit(data);
      } else {
        // Demo mode
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setMessage(mode === 'create' ? 'Customer created successfully!' : 'Customer updated successfully!');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader className="pb-0">
          <div className="flex items-center gap-4">
            <Avatar
              size="xl"
              fallback={firstName && lastName ? `${firstName.charAt(0)}${lastName.charAt(0)}` : 'C'}
              alt="Customer"
            />
            <div>
              <h2 className="text-xl font-bold">
                {mode === 'create' ? 'New Customer' : 'Edit Customer'}
              </h2>
              <p className="text-muted-foreground">
                {firstName && lastName ? `${firstName} ${lastName}` : 'Enter customer details'}
              </p>
              {mode === 'edit' && (
                <Badge variant="secondary" className="mt-1">Active</Badge>
              )}
            </div>
          </div>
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
            {/* Personal Information */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormItem label="First Name" required error={errors.firstName?.message}>
                  <Controller
                    name="firstName"
                    control={control}
                    render={({ field }) => (
                      <Input placeholder="John" {...field} />
                    )}
                  />
                </FormItem>

                <FormItem label="Last Name" required error={errors.lastName?.message}>
                  <Controller
                    name="lastName"
                    control={control}
                    render={({ field }) => (
                      <Input placeholder="Doe" {...field} />
                    )}
                  />
                </FormItem>
              </div>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormItem label="Email" required error={errors.email?.message}>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input type="email" placeholder="john@example.com" {...field} />
                    )}
                  />
                </FormItem>

                <FormItem label="Phone" required error={errors.phone?.message}>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <Input type="tel" placeholder="+1 (555) 000-0000" {...field} />
                    )}
                  />
                </FormItem>

                <FormItem label="Company" error={errors.company?.message} className="md:col-span-2">
                  <Controller
                    name="company"
                    control={control}
                    render={({ field }) => (
                      <Input placeholder="Acme Inc. (optional)" {...field} />
                    )}
                  />
                </FormItem>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">Address</h3>
              <div className="space-y-4">
                <FormItem label="Street Address" required error={errors.address?.message}>
                  <Controller
                    name="address"
                    control={control}
                    render={({ field }) => (
                      <Input placeholder="123 Main Street" {...field} />
                    )}
                  />
                </FormItem>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormItem label="City" required error={errors.city?.message}>
                    <Controller
                      name="city"
                      control={control}
                      render={({ field }) => (
                        <Input placeholder="New York" {...field} />
                      )}
                    />
                  </FormItem>

                  <FormItem label="Country" required error={errors.country?.message}>
                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <Input placeholder="United States" {...field} />
                      )}
                    />
                  </FormItem>
                </div>
              </div>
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
                {mode === 'create' ? 'Create Customer' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
