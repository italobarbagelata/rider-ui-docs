'use client';

import { forwardRef, useState, type FormHTMLAttributes, type ReactNode } from 'react';
import {
  cn,
  Button,
  Input,
  Label,
  Checkbox,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Divider,
} from '@rider-ui/rider-ui';

// ============================================
// LoginForm Types
// ============================================

export interface LoginFormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /**
   * Form title
   */
  title?: string;
  /**
   * Form description
   */
  description?: string;
  /**
   * Logo element
   */
  logo?: ReactNode;
  /**
   * Social login buttons
   */
  socialProviders?: Array<{
    name: string;
    onClick: () => void;
  }>;
  /**
   * Submit handler
   */
  onSubmit?: (data: { email: string; password: string; remember: boolean }) => void | Promise<void>;
  /**
   * Loading state
   */
  isLoading?: boolean;
  /**
   * Error message
   */
  error?: string;
  /**
   * Forgot password link
   */
  forgotPasswordLink?: string;
  /**
   * Register link
   */
  registerLink?: string;
  /**
   * Custom footer content
   */
  footer?: ReactNode;
}

/**
 * LoginForm Block
 *
 * Pre-built login form with social login support.
 *
 * @example
 * ```tsx
 * <LoginForm
 *   title="Welcome back"
 *   description="Sign in to your account"
 *   socialProviders={[
 *     { name: 'Google', icon: <GoogleIcon />, onClick: handleGoogleLogin },
 *   ]}
 *   onSubmit={handleLogin}
 *   forgotPasswordLink="/forgot-password"
 *   registerLink="/register"
 * />
 * ```
 */
export const LoginForm = forwardRef<HTMLFormElement, LoginFormProps>(
  (
    {
      className,
      title = 'Sign in',
      description = 'Enter your credentials to access your account',
      logo,
      socialProviders,
      onSubmit,
      isLoading,
      error,
      forgotPasswordLink,
      registerLink,
      footer,
      ...props
    },
    ref
  ) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      await onSubmit?.({ email, password, remember });
    };

    return (
      <Card className={cn('w-full max-w-md', className)}>
        <CardHeader className="space-y-1 text-center">
          {logo && <div className="flex justify-center mb-4">{logo}</div>}
          <CardTitle className="text-2xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>

        <CardContent>
          {/* Social login */}
          {socialProviders && socialProviders.length > 0 && (
            <>
              <div className="grid gap-3 mb-6">
                {socialProviders.map((provider) => (
                  <Button
                    key={provider.name}
                    variant="outline"
                    onClick={provider.onClick}
                    disabled={isLoading}
                    fullWidth
                  >
                    Continue with {provider.name}
                  </Button>
                ))}
              </div>
              <Divider label="or" className="mb-6" />
            </>
          )}

          {/* Error message */}
          {error && (
            <div className="mb-4 p-3 rounded-md bg-destructive/10 text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Login form */}
          <form ref={ref} onSubmit={handleSubmit} {...props}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  {forgotPasswordLink && (
                    <a
                      href={forgotPasswordLink}
                      className="text-sm text-primary hover:underline"
                    >
                      Forgot password?
                    </a>
                  )}
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
              </div>

              <Checkbox
                label="Remember me"
                checked={remember}
                onCheckedChange={setRemember}
                disabled={isLoading}
              />

              <Button type="submit" fullWidth isLoading={isLoading}>
                Sign in
              </Button>
            </div>
          </form>
        </CardContent>

        {(registerLink || footer) && (
          <CardFooter className="flex flex-col space-y-4">
            {registerLink && (
              <p className="text-sm text-muted-foreground text-center">
                Don't have an account?{' '}
                <a href={registerLink} className="text-primary hover:underline font-medium">
                  Sign up
                </a>
              </p>
            )}
            {footer}
          </CardFooter>
        )}
      </Card>
    );
  }
);

LoginForm.displayName = 'LoginForm';
