'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Container } from '@rider-ui/rider-ui';

// Demo: Basic Container
function BasicDemo() {
  return (
    <Container className="bg-muted/50 py-4 rounded-lg">
      <p className="text-center">
        This content is inside a Container with max-width and padding.
      </p>
    </Container>
  );
}

const basicCode = `<Container>
  <p className="text-center">
    This content is inside a Container with max-width and padding.
  </p>
</Container>`;

// Demo: Sizes
function SizesDemo() {
  const boxStyle = "bg-muted/50 py-3 px-4 rounded-lg text-sm text-center";

  return (
    <div className="space-y-4">
      <Container size="sm" className={boxStyle}>
        size="sm" (max-w-screen-sm)
      </Container>
      <Container size="md" className={boxStyle}>
        size="md" (max-w-screen-md)
      </Container>
      <Container size="lg" className={boxStyle}>
        size="lg" (max-w-screen-lg)
      </Container>
      <Container size="xl" className={boxStyle}>
        size="xl" (max-w-screen-xl) - Default
      </Container>
      <Container size="2xl" className={boxStyle}>
        size="2xl" (max-w-screen-2xl)
      </Container>
      <Container size="full" className={boxStyle}>
        size="full" (max-w-full)
      </Container>
    </div>
  );
}

const sizesCode = `<Container size="sm">Small container</Container>
<Container size="md">Medium container</Container>
<Container size="lg">Large container</Container>
<Container size="xl">Extra large container (default)</Container>
<Container size="2xl">2XL container</Container>
<Container size="full">Full width container</Container>`;

// Demo: Centered Content
function CenteredDemo() {
  return (
    <Container center size="md" className="bg-muted/50 py-8 rounded-lg">
      <div className="bg-primary/10 p-4 rounded-lg text-center">
        <h3 className="font-semibold">Centered Card</h3>
        <p className="text-sm text-muted-foreground mt-2">
          The <code>center</code> prop adds flexbox centering to align children.
        </p>
      </div>
    </Container>
  );
}

const centeredCode = `<Container center size="md">
  <div className="bg-primary/10 p-4 rounded-lg text-center">
    <h3 className="font-semibold">Centered Card</h3>
    <p className="text-sm text-muted-foreground mt-2">
      The center prop adds flexbox centering to align children.
    </p>
  </div>
</Container>`;

// Demo: Page Layout Example
function PageLayoutDemo() {
  return (
    <div className="border rounded-lg overflow-hidden">
      {/* Simulated page header */}
      <div className="bg-muted/30 border-b py-3">
        <Container size="xl">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Logo</span>
            <nav className="flex gap-4 text-sm">
              <span>Home</span>
              <span>About</span>
              <span>Contact</span>
            </nav>
          </div>
        </Container>
      </div>

      {/* Simulated page content */}
      <Container size="lg" className="py-6">
        <h2 className="text-xl font-semibold mb-2">Page Content</h2>
        <p className="text-muted-foreground">
          Container provides consistent horizontal padding and max-width across different screen sizes.
          It automatically adjusts padding for mobile (px-4), tablet (sm:px-6), and desktop (lg:px-8).
        </p>
      </Container>
    </div>
  );
}

const pageLayoutCode = `{/* Header with full-width background */}
<div className="bg-muted/30 border-b py-3">
  <Container size="xl">
    <div className="flex justify-between items-center">
      <span className="font-semibold">Logo</span>
      <nav className="flex gap-4 text-sm">
        <span>Home</span>
        <span>About</span>
        <span>Contact</span>
      </nav>
    </div>
  </Container>
</div>

{/* Page content with smaller container */}
<Container size="lg" className="py-6">
  <h2 className="text-xl font-semibold mb-2">Page Content</h2>
  <p>Container provides consistent padding across screen sizes.</p>
</Container>`;

const demoHeader = {
  title: 'Container',
  desc: 'A layout component that constrains content width and provides consistent horizontal padding. Perfect for page layouts and content sections.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'A basic container that centers content with max-width and responsive padding.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'Sizes',
    title: 'Sizes',
    desc: 'Choose from multiple size presets to control the maximum width of the container.',
    component: <SizesDemo />,
    code: sizesCode,
  },
  {
    mdName: 'Centered',
    title: 'Centered Content',
    desc: 'Use the <code>center</code> prop to vertically and horizontally center children using flexbox.',
    component: <CenteredDemo />,
    code: centeredCode,
  },
  {
    mdName: 'PageLayout',
    title: 'Page Layout Example',
    desc: 'Common pattern: use full-width backgrounds with Container inside to constrain content.',
    component: <PageLayoutDemo />,
    code: pageLayoutCode,
  },
];

const demoApi = [
  {
    component: 'Container',
    api: [
      {
        propName: 'size',
        type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code> | <code>'xl'</code> | <code>'2xl'</code> | <code>'full'</code>`,
        default: `<code>'xl'</code>`,
        desc: 'Maximum width of the container',
      },
      {
        propName: 'center',
        type: `<code>boolean</code>`,
        default: `<code>false</code>`,
        desc: 'Center children using flexbox',
      },
      {
        propName: 'className',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Additional CSS classes',
      },
      {
        propName: 'children',
        type: `<code>ReactNode</code>`,
        default: `-`,
        desc: 'Content to display inside the container',
      },
    ],
  },
];

export default function ContainerPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
