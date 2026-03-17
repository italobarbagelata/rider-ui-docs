'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Navbar, NavbarLinks, NavbarLink, NavbarBrand } from '@/components/blocks';
import { Button } from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="border rounded-lg overflow-hidden">
      <Navbar
        logo={
          <NavbarBrand href="/">
            <span className="text-primary font-bold">Brand</span>
          </NavbarBrand>
        }
        center={
          <NavbarLinks>
            <NavbarLink href="#" active>Home</NavbarLink>
            <NavbarLink href="#">Products</NavbarLink>
            <NavbarLink href="#">About</NavbarLink>
            <NavbarLink href="#">Contact</NavbarLink>
          </NavbarLinks>
        }
        actions={
          <Button size="sm">Sign In</Button>
        }
      />
    </div>
  );
}

// Demo: Mobile Responsive
function MobileDemo() {
  return (
    <div className="border rounded-lg overflow-hidden">
      <p className="p-2 text-sm text-muted-foreground bg-muted/50">
        Resize the browser to see the mobile menu button
      </p>
      <Navbar
        logo={
          <NavbarBrand href="/">
            <span className="text-primary font-bold">Brand</span>
          </NavbarBrand>
        }
        center={
          <NavbarLinks>
            <NavbarLink href="#" active>Home</NavbarLink>
            <NavbarLink href="#">Products</NavbarLink>
            <NavbarLink href="#">About</NavbarLink>
            <NavbarLink href="#">Contact</NavbarLink>
          </NavbarLinks>
        }
        mobileMenu={
          <NavbarLinks vertical>
            <NavbarLink href="#" active>Home</NavbarLink>
            <NavbarLink href="#">Products</NavbarLink>
            <NavbarLink href="#">About</NavbarLink>
            <NavbarLink href="#">Contact</NavbarLink>
          </NavbarLinks>
        }
        actions={
          <Button size="sm">Sign In</Button>
        }
      />
    </div>
  );
}

// Demo: Variants
function VariantsDemo() {
  return (
    <div className="space-y-4">
      <div className="border rounded-lg overflow-hidden">
        <Navbar variant="default" logo={<NavbarBrand>Default</NavbarBrand>} />
      </div>
      <div className="border rounded-lg overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 p-4">
        <Navbar variant="transparent" logo={<NavbarBrand className="text-white">Transparent</NavbarBrand>} />
      </div>
      <div className="border rounded-lg overflow-hidden">
        <Navbar variant="filled" logo={<NavbarBrand>Filled</NavbarBrand>} />
      </div>
      <div className="border rounded-lg overflow-hidden">
        <Navbar variant="blur" logo={<NavbarBrand>Blur</NavbarBrand>} />
      </div>
    </div>
  );
}

// Demo: Sizes
function SizesDemo() {
  return (
    <div className="space-y-4">
      <div className="border rounded-lg overflow-hidden">
        <Navbar size="sm" logo={<NavbarBrand>Small (h-14)</NavbarBrand>} />
      </div>
      <div className="border rounded-lg overflow-hidden">
        <Navbar size="md" logo={<NavbarBrand>Medium (h-16)</NavbarBrand>} />
      </div>
      <div className="border rounded-lg overflow-hidden">
        <Navbar size="lg" logo={<NavbarBrand>Large (h-20)</NavbarBrand>} />
      </div>
    </div>
  );
}

// Demo: With Icon
function WithIconDemo() {
  const LogoIcon = () => (
    <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  );

  return (
    <div className="border rounded-lg overflow-hidden">
      <Navbar
        logo={
          <NavbarBrand href="/" icon={<LogoIcon />}>
            Rider UI
          </NavbarBrand>
        }
        center={
          <NavbarLinks>
            <NavbarLink href="#" active>Docs</NavbarLink>
            <NavbarLink href="#">Components</NavbarLink>
            <NavbarLink href="#">Examples</NavbarLink>
          </NavbarLinks>
        }
        mobileMenu={
          <NavbarLinks vertical>
            <NavbarLink href="#" active>Docs</NavbarLink>
            <NavbarLink href="#">Components</NavbarLink>
            <NavbarLink href="#">Examples</NavbarLink>
          </NavbarLinks>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">GitHub</Button>
            <Button size="sm">Get Started</Button>
          </div>
        }
      />
    </div>
  );
}

const demoHeader = {
  title: 'Navbar',
  desc: 'A responsive navigation bar component for top-level navigation.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic navbar with logo, links, and actions.', component: <BasicDemo /> },
  { mdName: 'Mobile', title: 'Mobile Responsive', desc: 'Navbar with mobile menu support. Uses <code>mobileMenu</code> prop.', component: <MobileDemo /> },
  { mdName: 'Variants', title: 'Variants', desc: 'Different visual variants of the navbar.', component: <VariantsDemo /> },
  { mdName: 'Sizes', title: 'Sizes', desc: 'Navbar in different heights.', component: <SizesDemo /> },
  { mdName: 'WithIcon', title: 'With Icon', desc: 'Navbar with brand icon and multiple actions.', component: <WithIconDemo /> },
];

const demoApi = [
  {
    component: 'Navbar',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'transparent'</code> | <code>'filled'</code> | <code>'blur'</code>`, default: `<code>'default'</code>`, desc: 'Visual variant' },
      { propName: 'size', type: `<code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'md'</code>`, desc: 'Navbar height' },
      { propName: 'sticky', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Stick to top of viewport' },
      { propName: 'logo', type: '<code>ReactNode</code>', default: '-', desc: 'Logo/brand element (left)' },
      { propName: 'center', type: '<code>ReactNode</code>', default: '-', desc: 'Center content (desktop only)' },
      { propName: 'actions', type: '<code>ReactNode</code>', default: '-', desc: 'Action buttons (right)' },
      { propName: 'mobileMenu', type: '<code>ReactNode</code>', default: '-', desc: 'Content for mobile dropdown menu' },
    ],
  },
  {
    component: 'NavbarBrand',
    api: [
      { propName: 'href', type: '<code>string</code>', default: `<code>'/'</code>`, desc: 'Brand link href' },
      { propName: 'icon', type: '<code>ReactNode</code>', default: '-', desc: 'Brand icon/logo' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Brand text' },
    ],
  },
  {
    component: 'NavbarLinks',
    api: [
      { propName: 'vertical', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Stack links vertically (for mobile)' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'NavbarLink elements' },
    ],
  },
  {
    component: 'NavbarLink',
    api: [
      { propName: 'href', type: '<code>string</code>', default: '-', desc: 'Link href (required)' },
      { propName: 'active', type: '<code>boolean</code>', default: '<code>false</code>', desc: 'Active state' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Link text' },
    ],
  },
];

export default function NavbarPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
