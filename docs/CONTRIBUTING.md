# Contributing to Rider UI Documentation

Thank you for your interest in contributing to Rider UI Documentation! This guide will help you get started with the development process and ensure that your contributions align with our project standards.

## Table of Contents

1. [Project Setup](#project-setup)
2. [Git Workflow](#git-workflow)
3. [Code Style Guidelines](#code-style-guidelines)
4. [TypeScript Requirements](#typescript-requirements)
5. [Component Naming Conventions](#component-naming-conventions)
6. [File Organization](#file-organization)
7. [Testing Expectations](#testing-expectations)
8. [PR Review Process](#pr-review-process)
9. [Commit Message Format](#commit-message-format)
10. [Additional Resources](#additional-resources)

## Project Setup

### Prerequisites

- **Node.js**: v18.17 or higher
- **npm**: v9 or higher
- **Git**: Latest version

### Installation

1. Clone the repository:

```bash
git clone https://github.com/rider-ui/rider-ui-docs.git
cd rider-ui-docs
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Development Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run ESLint
npm run lint

# Fix linting issues automatically
npm run lint -- --fix
```

## Git Workflow

### Branch Naming Conventions

We follow a structured branch naming convention to keep the repository organized:

```
<type>/<issue-number>-<description>
```

**Types:**
- `feature/` - New features or enhancements
- `fix/` - Bug fixes
- `docs/` - Documentation updates
- `refactor/` - Code refactoring without changing functionality
- `chore/` - Maintenance tasks, dependencies, build configuration
- `test/` - Adding or updating tests

**Examples:**
```
feature/RIDE-42-add-button-component
fix/RIDE-15-fix-modal-z-index
docs/RIDE-31-create-contributing-guide
refactor/RIDE-28-optimize-component-imports
```

### Workflow Steps

1. **Create a feature branch** from `main`:

```bash
git checkout -b feature/RIDE-XX-your-feature-name
```

2. **Make your changes** following the code style guidelines.

3. **Commit regularly** with clear, descriptive messages (see [Commit Message Format](#commit-message-format)).

4. **Push to your branch**:

```bash
git push origin feature/RIDE-XX-your-feature-name
```

5. **Create a Pull Request** on GitHub with a clear description of changes.

6. **Address review feedback** and update your branch as needed.

7. **Merge** once approved by at least one maintainer.

## Code Style Guidelines

### ESLint Configuration

This project uses ESLint to enforce code quality and consistency. The configuration is defined in `.eslintrc.json` (or as part of Next.js configuration).

**Key rules:**
- No unused variables
- No console.log in production code
- Proper import/export syntax
- Consistent quote usage (single quotes preferred)
- Semicolons required at end of statements

### Running ESLint

```bash
# Check for linting issues
npm run lint

# Automatically fix issues
npm run lint -- --fix
```

### Prettier (Code Formatting)

While not explicitly enforced in this project, we recommend using Prettier for consistent code formatting:

```bash
# Format code (if Prettier is configured)
npx prettier --write "src/**/*.{ts,tsx}"
```

### Code Style Best Practices

- **Indentation**: 2 spaces
- **Line length**: Aim for 80-100 characters
- **Trailing commas**: Include in multi-line objects/arrays
- **Spacing**: Add spaces around operators and after keywords
- **Comments**: Use clear, concise comments explaining the "why", not the "what"

Example:

```typescript
// Good: Clear explanation of purpose
// Delay component render to allow animations to complete
const delayedRender = setTimeout(() => {
  setIsVisible(true);
}, 300);

// Bad: Redundant comment
// Set timeout
setTimeout(() => {
  setIsVisible(true);
}, 300);
```

## TypeScript Requirements

### Strict Mode Enabled

This project uses **TypeScript strict mode** (`"strict": true` in `tsconfig.json`). All code must pass strict type checking.

### Key Requirements

1. **Explicit Types**: Always provide explicit types for function parameters and return values.

```typescript
// Good
function calculateTotal(price: number, tax: number): number {
  return price + tax;
}

// Avoid
function calculateTotal(price, tax) {
  return price + tax;
}
```

2. **Interface Definitions**: Use interfaces for component props and data structures.

```typescript
// Good
interface ButtonProps {
  label: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export default function Button({ label, onClick, disabled }: ButtonProps) {
  // Component implementation
}
```

3. **Avoid `any` Type**: Use `unknown` or specific types instead.

```typescript
// Good
function handleData(data: unknown): string {
  if (typeof data === 'string') {
    return data;
  }
  return JSON.stringify(data);
}

// Avoid
function handleData(data: any): string {
  return data.toString();
}
```

4. **Null Safety**: Always handle null/undefined cases.

```typescript
// Good
function getUserName(user: User | null): string {
  return user?.name ?? 'Anonymous';
}

// Avoid
function getUserName(user: User) {
  return user.name; // Fails if user is null
}
```

### Type Checking

Run TypeScript compiler to check for type errors:

```bash
# Check types (included in build process)
npm run build
```

## Component Naming Conventions

### File Naming

- **React Components**: PascalCase (e.g., `Button.tsx`, `SignInForm.tsx`)
- **Directories**: kebab-case (e.g., `src/components/auth`, `src/app/ui-components`)
- **Utility files**: camelCase (e.g., `formatDate.ts`, `calculateTotal.ts`)

### Component Naming

```typescript
// Good: Clear, descriptive names
export default function SignInForm() { }
export default function DashboardLayout() { }
export default function MetricCard() { }

// Avoid: Generic or unclear names
export default function Form() { }
export default function Card() { }
export default function MyComponent() { }
```

### Props Interface Naming

Suffix props interfaces with `Props`:

```typescript
interface SignInFormProps {
  onSubmit?: (values: SignInFormSchema) => Promise<void>;
  signUpUrl?: string;
  forgotPasswordUrl?: string;
}
```

### Export Conventions

- **Default export**: For page components and main component files
- **Named exports**: For utility functions and helper components

```typescript
// Good: Default export for main component
export default function Button() { }

// Good: Named exports for utilities
export function formatDate(date: Date): string { }
export function calculateTotal(items: Item[]): number { }
```

## File Organization

### Directory Structure

The project follows a clear and organized structure using Next.js App Router conventions:

```
rider-ui-docs/
├── docs/                          # Documentation files
│   ├── CONTRIBUTING.md            # Developer contribution guidelines
│   ├── ARCHITECTURE.md            # System architecture overview
│   └── PATTERNS.md                # Common patterns and examples
├── src/
│   ├── app/                       # Next.js App Router pages
│   │   ├── (main)/               # Main layout group
│   │   │   ├── layout.tsx        # Main layout wrapper
│   │   │   ├── ui-components/    # Component documentation pages
│   │   │   │   ├── button/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── ...
│   │   │   ├── dashboards/       # Dashboard implementations
│   │   │   ├── concepts/         # Feature implementations
│   │   │   └── blocks/           # Pre-built blocks
│   │   ├── auth/                 # Authentication pages
│   │   ├── access-denied/        # Error pages
│   │   ├── landing/              # Landing page
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   └── providers.tsx         # Context providers
│   ├── components/
│   │   ├── auth/                 # Authentication components
│   │   ├── blocks/               # Feature blocks
│   │   ├── dashboard/            # Dashboard sub-components
│   │   ├── docs/                 # Documentation layout components
│   │   │   ├── DemoLayout.tsx
│   │   │   ├── DemoCard.tsx
│   │   │   ├── DemoTitleSection.tsx
│   │   │   └── DemoComponentApi.tsx
│   │   ├── landing/              # Landing page components
│   │   ├── layouts/              # Layout variants
│   │   ├── shared/               # Shared utility components
│   │   ├── template/             # Template components
│   │   ├── view/                 # Feature-specific components
│   │   └── ThemeSwitcher.tsx
│   ├── configs/                  # Configuration files
│   │   └── navigation.config.ts  # Navigation structure
│   ├── contexts/                 # Context providers
│   │   └── ThemeContext.tsx      # Theme context provider
│   └── app/
│       ├── globals.css           # Global styles
│       └── layout.tsx            # Root layout wrapper
├── public/                        # Static assets
├── .github/
│   └── workflows/                # CI/CD workflows
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── README.md
```

### Component Organization

When creating new components, follow this structure:

```typescript
// 1. Imports (group by: React, external, internal)
import { useState } from 'react';
import { Button, Input } from '@rider-ui/rider-ui';
import Container from '@/components/shared/Container';

// 2. Type definitions
interface MyComponentProps {
  title: string;
  onSubmit?: (data: FormData) => void;
  disabled?: boolean;
}

// 3. Component implementation
export default function MyComponent({
  title,
  onSubmit,
  disabled = false,
}: MyComponentProps) {
  const [state, setState] = useState('');

  return (
    <Container>
      {/* JSX content */}
    </Container>
  );
}
```

## Testing Expectations

While comprehensive test suite setup is not yet implemented, the following testing practices are expected:

### Unit Testing Guidelines

When adding tests, use **Jest** and **React Testing Library**:

```typescript
import { render, screen } from '@testing-library/react';
import Button from '@/components/Button';

describe('Button Component', () => {
  it('renders with correct label', () => {
    render(<Button label="Click me" />);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler when clicked', () => {
    const handleClick = jest.fn();
    render(<Button label="Click" onClick={handleClick} />);
    screen.getByRole('button').click();
    expect(handleClick).toHaveBeenCalled();
  });
});
```

### Component Testing Checklist

- [ ] Component renders without errors
- [ ] Props are applied correctly
- [ ] Event handlers are triggered
- [ ] Conditional rendering works
- [ ] Accessibility attributes are present
- [ ] Responsive behavior works on different screen sizes

### E2E Testing

For critical user flows (authentication, form submission), consider E2E tests with Playwright or Cypress:

```typescript
// Example Playwright test
test('user can sign in', async ({ page }) => {
  await page.goto('/auth/sign-in');
  await page.fill('input[type="email"]', 'test@example.com');
  await page.fill('input[type="password"]', 'password123');
  await page.click('button:has-text("Sign In")');
  await expect(page).toHaveURL('/dashboard');
});
```

### Before Submitting

- [ ] Code builds without errors: `npm run build`
- [ ] Linting passes: `npm run lint`
- [ ] TypeScript strict mode passes: `npm run build`
- [ ] Manual testing completed on the feature
- [ ] No console errors or warnings in development

## PR Review Process

### Creating a Pull Request

1. **Write a clear PR title** following this format:
   ```
   [RIDE-XX] Brief description of changes
   ```

2. **Provide a detailed description**:
   - What problem does this solve?
   - What changes were made?
   - How should reviewers test this?
   - Any breaking changes?
   - Related issues/PRs

3. **Example PR description**:
   ```markdown
   ## Description
   Adds comprehensive CONTRIBUTING.md guide for developer onboarding.

   ## Type of Change
   - [x] Documentation
   - [ ] New Feature
   - [ ] Bug Fix
   - [ ] Breaking Change

   ## Changes Made
   - Created docs/CONTRIBUTING.md with setup instructions
   - Added git workflow and branch naming conventions
   - Documented code style guidelines and ESLint rules
   - Included TypeScript strict mode requirements
   - Added component naming conventions and file organization

   ## Testing
   - Verified all links in documentation
   - Tested npm scripts locally
   - Validated examples are accurate

   ## Checklist
   - [x] My code follows the style guidelines
   - [x] I have updated documentation
   - [x] No new warnings generated
   - [x] I have tested this locally
   ```

### Review Criteria

Reviewers will check:

1. **Code Quality**
   - Follows TypeScript strict mode
   - Proper error handling
   - No console.log or debug code
   - Efficient and readable code

2. **Consistency**
   - Matches existing patterns in codebase
   - Follows naming conventions
   - Uses established component structure

3. **Documentation**
   - Comments explain complex logic
   - PropTypes/Interfaces are documented
   - README updated if needed

4. **Testing**
   - Code is tested locally
   - No regressions introduced
   - Critical paths covered

5. **Performance**
   - No unnecessary re-renders
   - Proper use of React hooks
   - Optimized imports

### Addressing Feedback

- Respond to all comments
- Update code based on suggestions
- Re-request review after making changes
- Discuss disagreements respectfully

### Merging

- Requires at least one approval
- All CI checks must pass
- No conflicting branches
- Maintainer merges the PR

## Commit Message Format

### Format Specification

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Type

Must be one of:
- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that don't affect code meaning (formatting, semicolons, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **perf**: Code change that improves performance
- **test**: Adding or updating tests
- **chore**: Changes to build process, dependencies, or tooling

### Scope

Optional but recommended. Indicates the part of the codebase affected:
- `auth`, `form`, `navigation`, `docs`, `types`, etc.

### Subject

- Use imperative mood ("add" not "added" or "adds")
- Don't capitalize first letter
- No period (.) at the end
- Limit to 50 characters

### Body

- Explain what and why, not how
- Wrap at 72 characters
- Separate from subject with blank line
- Use bullet points for multiple changes

### Footer

Optional. Reference issues and breaking changes:
```
Fixes #RIDE-31
Closes #RIDE-42
BREAKING CHANGE: description of what breaks
```

### Examples

Good example with `feat:` prefix:
```
feat(auth): add two-factor authentication

Implement TOTP-based 2FA for user accounts.
Users can enable 2FA in account settings and
will be prompted during sign-in.

Fixes #RIDE-25
```

Good example with `fix:` prefix:
```
fix(form): correct validation error message display

The error messages were not displaying due to
missing className prop. Added proper styling
to match design system.

Fixes #RIDE-18
```

Good example with `docs:` prefix:
```
docs: update CONTRIBUTING.md with testing guidelines

Added comprehensive testing expectations and
examples for unit, integration, and E2E tests.
```

Good example with `refactor:` prefix:
```
refactor(components): simplify Button component props

Removed deprecated props and consolidated
variant options for better maintainability.

BREAKING CHANGE: `buttonSize` prop renamed to `size`
```

## Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

### Project Documentation
- [README.md](../README.md) - Project overview
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture (coming soon)
- [PATTERNS.md](./PATTERNS.md) - Common patterns and examples (coming soon)
- [ADDING_COMPONENTS.md](./ADDING_COMPONENTS.md) - Guide to adding new components (coming soon)

### Tools & Libraries
- [React Hook Form](https://react-hook-form.com/)
- [Zod](https://zod.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)
- [Rider UI Component Library](https://github.com/rider-ui/rider-ui)

### Community
- GitHub Issues: For bug reports and feature requests
- GitHub Discussions: For questions and general discussion
- Pull Requests: For contributing code

---

## Questions?

If you have any questions about contributing, please:
1. Check the [FAQ section](#additional-resources)
2. Search existing [GitHub Issues](https://github.com/rider-ui/rider-ui-docs/issues)
3. Create a new issue with the `question` label

Thank you for contributing to Rider UI Documentation! 🚀
