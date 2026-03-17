# Rider UI Documentation

This is the documentation site for Rider UI, built with Next.js.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the documentation.

## Structure

- `src/app/` - Next.js App Router pages
- `src/app/ui-components/` - Component documentation pages
- `src/components/docs/` - Documentation layout components (DemoLayout, DemoCard, etc.)
- `src/components/shared/` - Shared utility components
- `src/configs/` - Navigation and configuration files

## Adding New Components

1. Create a new folder in `src/app/ui-components/[component-name]/`
2. Create `page.tsx` with the component demos
3. Add the component to `src/configs/navigation.config.ts`
