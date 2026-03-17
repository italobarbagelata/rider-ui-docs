'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
} from '@rider-ui/rider-ui';

// Demo: Basic
function BasicDemo() {
  return (
    <div className="max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>
            Some quick example text to build on the card title and make up the
            bulk of the card's content.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

// Demo: With Content
function ContentDemo() {
  return (
    <div className="max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Card Header</CardTitle>
          <CardDescription>Card description goes here</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

// Demo: Variants
function VariantsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card variant="default">
        <CardHeader>
          <CardTitle>Default</CardTitle>
          <CardDescription>With shadow</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Default card style.</p>
        </CardContent>
      </Card>

      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Elevated</CardTitle>
          <CardDescription>With larger shadow</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">More prominent shadow.</p>
        </CardContent>
      </Card>

      <Card variant="outline">
        <CardHeader>
          <CardTitle>Outline</CardTitle>
          <CardDescription>Border only</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No shadow, just border.</p>
        </CardContent>
      </Card>

      <Card variant="ghost">
        <CardHeader>
          <CardTitle>Ghost</CardTitle>
          <CardDescription>Transparent</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No border or shadow.</p>
        </CardContent>
      </Card>
    </div>
  );
}

// Demo: Padding
function PaddingDemo() {
  return (
    <div className="space-y-4">
      <Card padding="sm">
        <p className="text-sm text-muted-foreground">Small padding (p-4)</p>
      </Card>
      <Card padding="md">
        <p className="text-sm text-muted-foreground">Medium padding (p-6)</p>
      </Card>
      <Card padding="lg">
        <p className="text-sm text-muted-foreground">Large padding (p-8)</p>
      </Card>
    </div>
  );
}

// Demo: Interactive
function InteractiveDemo() {
  return (
    <div className="flex gap-4">
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Normal Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Default cursor.</p>
        </CardContent>
      </Card>

      <Card
        interactive
        className="flex-1"
        onClick={() => alert('Card clicked!')}
      >
        <CardHeader>
          <CardTitle>Clickable Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Click me! Pointer cursor with hover effect.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

// Demo: Media
function MediaDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
      <Card interactive className="overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=200&fit=crop"
          alt="card"
          className="w-full h-40 object-cover"
        />
        <CardHeader>
          <span className="text-green-600 font-semibold text-sm">Life Style</span>
          <CardTitle>Use the modern rules</CardTitle>
          <CardDescription>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
              KF
            </div>
            <div>
              <p className="text-sm font-medium">Kristen Fisher</p>
              <p className="text-xs text-muted-foreground">Sep 23, 2021</p>
            </div>
          </div>
        </CardFooter>
      </Card>

      <Card interactive className="overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=200&fit=crop"
          alt="card"
          className="w-full h-40 object-cover"
        />
        <CardHeader>
          <span className="text-blue-600 font-semibold text-sm">Technology</span>
          <CardTitle>Best coding practices</CardTitle>
          <CardDescription>
            Learn the best practices for writing clean and maintainable code.
          </CardDescription>
        </CardHeader>
        <CardFooter>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium">
              JD
            </div>
            <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-muted-foreground">Oct 15, 2021</p>
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

const demoHeader = {
  title: 'Card',
  desc: 'Card can be used to contain a group of related content.',
};

const demos = [
  { mdName: 'Basic', title: 'Basic', desc: 'Basic usage of Card.', component: <BasicDemo /> },
  { mdName: 'Content', title: 'With Content', desc: 'Card with header, content, and footer sections.', component: <ContentDemo /> },
  { mdName: 'Variants', title: 'Variants', desc: 'Card comes in <code>default</code>, <code>elevated</code>, <code>outline</code>, and <code>ghost</code> variants.', component: <VariantsDemo /> },
  { mdName: 'Padding', title: 'Padding', desc: 'Control card padding with <code>sm</code>, <code>md</code>, or <code>lg</code>.', component: <PaddingDemo /> },
  { mdName: 'Interactive', title: 'Interactive', desc: 'Set <code>interactive</code> prop to add hover effects and pointer cursor.', component: <InteractiveDemo /> },
  { mdName: 'Media', title: 'Media', desc: 'Card with media content like images.', component: <MediaDemo /> },
];

const demoApi = [
  {
    component: 'Card',
    api: [
      { propName: 'variant', type: `<code>'default'</code> | <code>'elevated'</code> | <code>'outline'</code> | <code>'ghost'</code>`, default: `<code>'default'</code>`, desc: 'Visual style of the card' },
      { propName: 'padding', type: `<code>'none'</code> | <code>'sm'</code> | <code>'md'</code> | <code>'lg'</code>`, default: `<code>'none'</code>`, desc: 'Padding for the card' },
      { propName: 'interactive', type: `<code>boolean</code>`, default: `<code>false</code>`, desc: 'Add hover effect and pointer cursor' },
    ],
  },
  {
    component: 'CardHeader',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'CardTitle',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'CardDescription',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'CardContent',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
  {
    component: 'CardFooter',
    api: [
      { propName: 'className', type: `<code>string</code>`, default: `-`, desc: 'Additional class names' },
    ],
  },
];

export default function CardPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
