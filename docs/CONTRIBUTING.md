# Contributing to Rider UI Documentation

Thank you for your interest in contributing to Rider UI Documentation! This guide will help you get started with the project and understand our development practices.

## Table of Contents

- [Project Setup](#project-setup)
- [Git Workflow](#git-workflow)
- [Code Style Guidelines](#code-style-guidelines)
- [TypeScript Strict Mode](#typescript-strict-mode)
- [Component Naming Conventions](#component-naming-conventions)
- [File Organization Guidelines](#file-organization-guidelines)
- [Testing Expectations](#testing-expectations)
- [PR Review Process](#pr-review-process)
- [Commit Message Format](#commit-message-format)
- [Common Tasks](#common-tasks)
- [Useful Resources](#useful-resources)

## Project Setup

### Prerequisites

- **Node.js**: v18.17 or higher
- **npm**: v9 or higher
- **Git**: Latest version

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-org/rider-ui-docs.git
   cd rider-ui-docs
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

   The application will be available at [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Create optimized production build
npm run build

# Start production server
npm start

# Run ESLint to check code quality
npm run lint

# Fix common linting issues automatically
npm run lint -- --fix
```

## Git Workflow

### Branch Naming Conventions

Use the following format for branch names:

```
<type>/<ticket-id>-<short-description>
```

**Types**:
- `feature/` - New features or functionality
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `chore/` - Build, dependencies, or configuration changes
- `refactor/` - Code refactoring without feature changes
- `test/` - Test-related changes

**Examples**:
```bash
feature/RIDE-31-create-contributing-guide
fix/RIDE-42-button-focus-state
docs/RIDE-50-update-architecture
chore/update-dependencies
refactor/simplify-form-validation
```

### Creating a Branch

```bash
# Update main branch
git checkout main
git pull origin main

# Create feature branch
git checkout -b feature/RIDE-123-feature-name
```

### Making Changes

1. Make your changes in the feature branch
2. Commit changes with clear, descriptive messages (see [Commit Message Format](#commit-message-format))
3. Push your branch to remote:
   ```bash
   git push origin feature/RIDE-123-feature-name
   ```

### Creating a Pull Request

1. Push your branch to GitHub
2. Create a Pull Request with a clear title and description
3. Reference the related issue/ticket in the PR description
4. Ensure all CI checks pass before requesting review
5. Request review from team members

## Code Style Guidelines

### General Principles

- **Readability**: Write code that is easy to understand
- **Consistency**: Follow existing patterns in the codebase
- **Maintainability**: Keep code modular and testable
- **Performance**: Consider performance implications of changes

### ESLint Rules

The project uses ESLint for code quality. Run the linter before committing:

```bash
# Check for issues
npm run lint

# Automatically fix issues
npm run lint -- --fix
```

**Key ESLint Rules**:
- No unused variables
- No console statements in production code (warnings allowed for development)
- Proper error handling
- Import/export consistency

### Code Formatting

- **Indentation**: 2 spaces
- **Line Length**: Aim for 100 characters, maximum 120
- **Quotes**: Use single quotes for strings
- **Semicolons**: Required at end of statements
- **Trailing Commas**: Use trailing commas in multi-line objects/arrays

**Example**:
```typescript
// ✅ Good
const config = {
  name: 'example',
  value: 42,
};

// ❌ Bad
const config = { name: "example", value: 42 }
```

### Import Organization

Organize imports in the following order:

1. External dependencies (React, Next.js, etc.)
2. Internal components and utilities
3. Types and interfaces
4. Styles and constants

```typescript
// ✅ Good
import { useState } from 'react';
import Link from 'next/link';
import { Button, Input } from '@rider-ui/rider-ui';
import DemoLayout from '@/components/docs/DemoLayout';
import { useForm } from 'react-hook-form';
import type { ReactNode } from 'react';
import styles from './styles.module.css';
import { CONSTANTS } from '@/config/constants';

// ❌ Bad
import styles from './styles.module.css';
import { CONSTANTS } from '@/config/constants';
import { Button } from '@rider-ui/rider-ui';
import { useState } from 'react';
import DemoLayout from '@/components/docs/DemoLayout';
```

## TypeScript Strict Mode

The project uses **TypeScript strict mode** enabled in `tsconfig.json`. This ensures type safety across the codebase.

### Strict Mode Features

- `strict: true` - Enables all strict type checking options
- `noImplicitAny: true` - Errors on variables with implicit `any` type
- `strictNullChecks: true` - Strict null and undefined checking
- `strictFunctionTypes: true` - Strict function type checking
- `noImplicitThis: true` - Error on `this` with implicit `any` type

### Best Practices

1. **Always specify types**:
   ```typescript
   // ✅ Good
   const name: string = 'John';
   const count: number = 0;
   function greet(name: string): void {
     console.log(`Hello, ${name}`);
   }

   // ❌ Bad
   const name = 'John'; // Type inference is ok, but explicit is better
   function greet(name) { // Missing parameter type
     console.log(`Hello, ${name}`);
   }
   ```

2. **Define interfaces for objects**:
   ```typescript
   // ✅ Good
   interface User {
     id: string;
     name: string;
     email: string;
   }

   const user: User = {
     id: '1',
     name: 'John',
     email: 'john@example.com',
   };

   // ❌ Bad
   const user = {
     id: '1',
     name: 'John',
     email: 'john@example.com',
   };
   ```

3. **Handle null/undefined explicitly**:
   ```typescript
   // ✅ Good
   interface Props {
     title?: string;
   }

   function Component({ title }: Props) {
     return <h1>{title || 'Default Title'}</h1>;
   }

   // ❌ Bad
   function Component({ title }) {
     return <h1>{title}</h1>; // title might be undefined
   }
   ```

4. **Use type aliases for complex types**:
   ```typescript
   // ✅ Good
   type DemoProps = {
     title: string;
     description?: string;
     children: ReactNode;
   };

   function Demo({ title, description, children }: DemoProps) {
     return <div>{children}</div>;
   }
   ```

## Component Naming Conventions

### File and Directory Naming

- **Components**: PascalCase (e.g., `Button.tsx`, `DemoLayout.tsx`)
- **Directories**: kebab-case (e.g., `ui-components/`, `demo-card/`)
- **Types/Interfaces**: PascalCase with `Props` suffix (e.g., `ButtonProps`, `DemoLayoutProps`)
- **Utilities**: camelCase (e.g., `formatDate.ts`, `validateEmail.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`, `MAX_RETRIES`)

### Component Structure

```typescript
// ✅ Good component structure
import type { ReactNode } from 'react';

// 1. Define interfaces/types
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  disabled?: boolean;
}

// 2. Component definition
export default function Button({
  children,
  variant = 'primary',
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
```

### Naming Patterns

- **Page Components**: Use the route name (e.g., `page.tsx` in `src/app/(main)/ui-components/button/`)
- **Layout Components**: Suffix with `Layout` (e.g., `DemoLayout.tsx`, `CollapsibleSide.tsx`)
- **Form Components**: Suffix with `Form` (e.g., `SignInForm.tsx`, `CustomerForm.tsx`)
- **Context Providers**: Suffix with `Context` or `Provider` (e.g., `ThemeContext.tsx`)
- **Utility Components**: Descriptive names (e.g., `Container.tsx`, `Affix.tsx`)

## File Organization Guidelines

### Directory Structure

```
src/
├── app/                           # Next.js App Router
│   ├── (main)/                    # Route group for main layout
│   │   ├── dashboards/            # Dashboard pages
│   │   ├── concepts/              # Concept/feature pages
│   │   ├── ui-components/         # Component documentation
│   │   ├── blocks/                # Component blocks
│   │   ├── guide/                 # Guide pages
│   │   └── layout.tsx             # Main layout wrapper
│   ├── auth/                      # Authentication pages
│   ├── access-denied/             # Error pages
│   ├── landing/                   # Landing page
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── providers.tsx              # Context providers
│
├── components/                    # Reusable components
│   ├── docs/                      # Documentation components
│   │   ├── DemoLayout.tsx
│   │   ├── DemoCard.tsx
│   │   ├── DemoTitleSection.tsx
│   │   ├── DemoComponentApi.tsx
│   │   └── index.ts
│   ├── auth/                      # Authentication components
│   ├── blocks/                    # Feature block components
│   ├── dashboard/                 # Dashboard components
│   ├── landing/                   # Landing page components
│   ├── layouts/                   # Layout components
│   ├── shared/                    # Shared utility components
│   ├── template/                  # Template components
│   ├── view/                      # View/page components
│   └── ThemeSwitcher.tsx          # Theme switcher
│
├── configs/                       # Configuration files
│   └── navigation.config.ts       # Navigation structure
│
├── contexts/                      # React Context
│   └── ThemeContext.tsx           # Theme provider
│
└── docs/                          # Documentation
    ├── CONTRIBUTING.md            # This file
    ├── ARCHITECTURE.md            # Architecture overview
    ├── PATTERNS.md                # Common patterns
    └── ADDING_COMPONENTS.md       # Adding new components guide
```

### Creating New Components

1. **Create a directory** with kebab-case name:
   ```bash
   mkdir src/components/my-component
   ```

2. **Create component file** with PascalCase name:
   ```bash
   touch src/components/my-component/MyComponent.tsx
   ```

3. **Export from index** (optional but recommended):
   ```bash
   echo "export { default } from './MyComponent';" > src/components/my-component/index.ts
   ```

4. **Import in other files**:
   ```typescript
   import MyComponent from '@/components/my-component';
   // or
   import MyComponent from '@/components/my-component/MyComponent';
   ```

## Testing Expectations

While the project currently doesn't have automated tests configured, follow these guidelines for testability:

### Testable Code Practices

1. **Separate concerns**: Keep components focused on a single responsibility
2. **Accept props**: Make components configurable through props
3. **Avoid side effects**: Keep components pure when possible
4. **Export for testing**: Export both default and named exports if needed

### Example Testable Component

```typescript
// ✅ Good - Testable component
interface GreetingProps {
  name: string;
  greeting?: string;
}

export function Greeting({ name, greeting = 'Hello' }: GreetingProps) {
  return <div>{greeting}, {name}!</div>;
}

// This component is easy to test:
// - Props are well-defined
// - No side effects
// - Pure component
// - Easy to mock

// ❌ Bad - Hard to test
export function Greeting({ name }: any) {
  // Calls API directly
  const greeting = fetch('/api/greeting').then(r => r.text());
  
  return <div>{greeting}, {name}!</div>;
}
```

### Testing Patterns

1. **Form Components**: Test with `react-hook-form` and `zod` validation
2. **Demo Components**: Ensure all variants are documented and work
3. **Layout Components**: Test responsive behavior at different breakpoints
4. **Accessibility**: Ensure semantic HTML and ARIA labels are used

### Future Testing Setup

When tests are added, use:
- **Jest**: Unit tests
- **React Testing Library**: Component tests
- **Playwright**: E2E tests

## PR Review Process

### Before Submitting a PR

1. **Run linter**: Ensure no linting errors
   ```bash
   npm run lint -- --fix
   ```

2. **Test locally**: Verify changes work in development
   ```bash
   npm run dev
   ```

3. **Build successfully**: Ensure production build works
   ```bash
   npm run build
   ```

4. **Update documentation**: If adding features, update relevant docs
5. **Check for breaking changes**: Ensure backward compatibility

### PR Template

When creating a PR, include:

```markdown
## Description
Brief description of what this PR does.

## Type of Change
- [ ] Feature
- [ ] Bug Fix
- [ ] Documentation
- [ ] Refactoring

## Related Issues
Closes #123

## Changes Made
- Item 1
- Item 2
- Item 3

## Testing
Describe how to test these changes.

## Screenshots (if applicable)
Add screenshots for UI changes.

## Checklist
- [ ] Code follows style guidelines
- [ ] Linting passes (`npm run lint`)
- [ ] Build succeeds (`npm run build`)
- [ ] Documentation updated
- [ ] No breaking changes
```

### Review Criteria

Reviewers will check:

- ✅ Code style and consistency
- ✅ TypeScript types are correct
- ✅ No ESLint errors
- ✅ Changes follow project patterns
- ✅ Documentation is updated
- ✅ No performance regressions
- ✅ Accessibility considerations

## Commit Message Format

Use clear, descriptive commit messages following this format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning (formatting, etc.)
- `refactor`: Code refactoring without feature changes
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build, dependencies, or configuration changes

### Scope

Optional scope indicating the area affected:
- `button`: Button component
- `form`: Form-related changes
- `docs`: Documentation
- `build`: Build system
- `deps`: Dependencies

### Subject

- Use imperative mood ("add" not "added" or "adds")
- Don't capitalize first letter
- No period at the end
- Limit to 50 characters

### Body

- Use imperative mood
- Include motivation for the change
- Contrast with previous behavior
- Wrap at 72 characters

### Footer

- Reference issues: `Closes #123`
- Breaking changes: `BREAKING CHANGE: description`

### Examples

```bash
# Simple fix
git commit -m "fix(button): correct focus state styling"

# Feature with body
git commit -m "feat(form): add email validation with zod

- Integrate zod schema validation
- Add error message display
- Update form component types

Closes #42"

# Breaking change
git commit -m "refactor(api): update component prop names

BREAKING CHANGE: 'variant' prop renamed to 'style' for consistency"
```

## Common Tasks

### Adding a New Component Documentation Page

1. **Create directory**:
   ```bash
   mkdir -p src/app/\(main\)/ui-components/my-component
   ```

2. **Create page file** `src/app/(main)/ui-components/my-component/page.tsx`:
   ```typescript
   'use client';

   import DemoLayout from '@/components/docs/DemoLayout';
   import { MyComponent } from '@rider-ui/rider-ui';

   // Demo components
   function BasicDemo() {
     return <MyComponent />;
   }

   // Configuration
   const demoHeader = {
     title: 'My Component',
     desc: 'Component description here.',
   };

   const demos = [
     {
       mdName: 'Basic',
       title: 'Basic Example',
       desc: 'Basic usage example.',
       component: <BasicDemo />,
     },
   ];

   const demoApi = [
     {
       component: 'MyComponent',
       api: [
         {
           propName: 'prop1',
           type: 'string',
           default: '-',
           desc: 'Property description',
         },
       ],
     },
   ];

   export default function MyComponentPage() {
     return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
   }
   ```

3. **Update navigation** in `src/configs/navigation.config.ts`:
   ```typescript
   {
     key: 'my-component',
     path: '/ui-components/my-component',
     title: 'My Component',
   }
   ```

4. **Test locally**:
   ```bash
   npm run dev
   # Visit http://localhost:3000/ui-components/my-component
   ```

### Creating a New Form Component

1. **Create component file** `src/components/my-form/MyForm.tsx`:
   ```typescript
   'use client';

   import { useForm, Controller } from 'react-hook-form';
   import { zodResolver } from '@hookform/resolvers/zod';
   import { z } from 'zod';
   import { Button, Input, FormItem } from '@rider-ui/rider-ui';

   const validationSchema = z.object({
     email: z.string().email('Invalid email'),
     name: z.string().min(1, 'Name is required'),
   });

   type FormData = z.infer<typeof validationSchema>;

   interface MyFormProps {
     onSubmit?: (data: FormData) => Promise<void>;
   }

   export default function MyForm({ onSubmit }: MyFormProps) {
     const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
       resolver: zodResolver(validationSchema),
     });

     return (
       <form onSubmit={handleSubmit(onSubmit || (() => {}))}>
         <Controller
           name="email"
           control={control}
           render={({ field }) => (
             <FormItem label="Email" error={errors.email?.message}>
               <Input {...field} type="email" />
             </FormItem>
           )}
         />
         <Button type="submit">Submit</Button>
       </form>
     );
   }
   ```

### Updating Navigation

Edit `src/configs/navigation.config.ts`:

```typescript
{
  groupTitle: 'UI Components',
  subgroups: [
    {
      title: 'Common',
      items: [
        { key: 'my-component', path: '/ui-components/my-component', title: 'My Component' },
        // ... other items
      ],
    },
  ],
}
```

### Building for Production

```bash
# Create optimized build
npm run build

# Test production build locally
npm start
```

The build output is in `.next/` directory.

## Useful Resources

### Project Documentation

- [README.md](../README.md) - Project overview
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Architecture details (coming soon)
- [PATTERNS.md](./PATTERNS.md) - Common patterns and best practices (coming soon)
- [ADDING_COMPONENTS.md](./ADDING_COMPONENTS.md) - Detailed component creation guide (coming soon)

### External Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hook Form Documentation](https://react-hook-form.com)
- [Zod Documentation](https://zod.dev)
- [@rider-ui/rider-ui Documentation](https://github.com/your-org/rider-ui)

### Tools

- [ESLint Documentation](https://eslint.org)
- [Prettier Documentation](https://prettier.io)
- [VS Code Extensions](https://marketplace.visualstudio.com):
  - ESLint
  - Prettier - Code formatter
  - Tailwind CSS IntelliSense

## Questions?

If you have questions or need help:

1. Check existing documentation and issues
2. Open a discussion in GitHub Discussions
3. Reach out to the team on Slack

Thank you for contributing! 🚀
