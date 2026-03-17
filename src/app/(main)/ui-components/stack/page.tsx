'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Stack, HStack, VStack } from '@rider-ui/rider-ui';

// Demo: Basic Stack
function BasicDemo() {
  const boxStyle = "bg-primary/20 p-4 rounded-lg text-center";

  return (
    <Stack gap={4}>
      <div className={boxStyle}>Item 1</div>
      <div className={boxStyle}>Item 2</div>
      <div className={boxStyle}>Item 3</div>
    </Stack>
  );
}

const basicCode = `<Stack gap={4}>
  <div className="bg-primary/20 p-4 rounded-lg">Item 1</div>
  <div className="bg-primary/20 p-4 rounded-lg">Item 2</div>
  <div className="bg-primary/20 p-4 rounded-lg">Item 3</div>
</Stack>`;

// Demo: Direction
function DirectionDemo() {
  const boxStyle = "bg-primary/20 p-3 rounded-lg text-center text-sm";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">direction="column" (default):</p>
        <Stack direction="column" gap={2}>
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">direction="row":</p>
        <Stack direction="row" gap={2}>
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">direction="row-reverse":</p>
        <Stack direction="row-reverse" gap={2}>
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>
    </div>
  );
}

const directionCode = `{/* Vertical stack (default) */}
<Stack direction="column" gap={2}>
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>

{/* Horizontal stack */}
<Stack direction="row" gap={2}>
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>

{/* Reversed horizontal */}
<Stack direction="row-reverse" gap={2}>
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>`;

// Demo: Alignment
function AlignmentDemo() {
  const boxStyle = "bg-primary/20 p-3 rounded-lg text-center text-sm";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">align="start":</p>
        <Stack direction="row" gap={2} align="start" className="h-24 bg-muted/30 rounded-lg p-2">
          <div className={`${boxStyle} h-8`}>Small</div>
          <div className={`${boxStyle} h-16`}>Tall</div>
          <div className={`${boxStyle} h-12`}>Medium</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">align="center":</p>
        <Stack direction="row" gap={2} align="center" className="h-24 bg-muted/30 rounded-lg p-2">
          <div className={`${boxStyle} h-8`}>Small</div>
          <div className={`${boxStyle} h-16`}>Tall</div>
          <div className={`${boxStyle} h-12`}>Medium</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">align="end":</p>
        <Stack direction="row" gap={2} align="end" className="h-24 bg-muted/30 rounded-lg p-2">
          <div className={`${boxStyle} h-8`}>Small</div>
          <div className={`${boxStyle} h-16`}>Tall</div>
          <div className={`${boxStyle} h-12`}>Medium</div>
        </Stack>
      </div>
    </div>
  );
}

const alignmentCode = `{/* Align to start (top) */}
<Stack direction="row" gap={2} align="start">
  <div className="h-8">Small</div>
  <div className="h-16">Tall</div>
</Stack>

{/* Align to center */}
<Stack direction="row" gap={2} align="center">
  ...
</Stack>

{/* Align to end (bottom) */}
<Stack direction="row" gap={2} align="end">
  ...
</Stack>`;

// Demo: Justify
function JustifyDemo() {
  const boxStyle = "bg-primary/20 p-3 rounded-lg text-center text-sm w-16";

  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground mb-2">justify="between":</p>
        <Stack direction="row" justify="between" className="bg-muted/30 rounded-lg p-2">
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">justify="center":</p>
        <Stack direction="row" justify="center" gap={2} className="bg-muted/30 rounded-lg p-2">
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">justify="evenly":</p>
        <Stack direction="row" justify="evenly" className="bg-muted/30 rounded-lg p-2">
          <div className={boxStyle}>1</div>
          <div className={boxStyle}>2</div>
          <div className={boxStyle}>3</div>
        </Stack>
      </div>
    </div>
  );
}

const justifyCode = `{/* Space between items */}
<Stack direction="row" justify="between">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>

{/* Center items */}
<Stack direction="row" justify="center" gap={2}>
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>

{/* Evenly distributed */}
<Stack direction="row" justify="evenly">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</Stack>`;

// Demo: HStack and VStack shortcuts
function ShortcutsDemo() {
  const boxStyle = "bg-primary/20 p-3 rounded-lg text-center text-sm";

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">HStack (horizontal with center alignment):</p>
        <HStack gap={3}>
          <div className={boxStyle}>Item 1</div>
          <div className={boxStyle}>Item 2</div>
          <div className={boxStyle}>Item 3</div>
        </HStack>
      </div>

      <div>
        <p className="text-sm text-muted-foreground mb-2">VStack (vertical):</p>
        <VStack gap={3}>
          <div className={boxStyle}>Item 1</div>
          <div className={boxStyle}>Item 2</div>
          <div className={boxStyle}>Item 3</div>
        </VStack>
      </div>
    </div>
  );
}

const shortcutsCode = `{/* HStack - shortcut for horizontal Stack with center alignment */}
<HStack gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</HStack>

{/* VStack - shortcut for vertical Stack */}
<VStack gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</VStack>`;

const demoHeader = {
  title: 'Stack',
  desc: 'A flexible layout component for arranging children with consistent spacing. Includes HStack and VStack shortcuts for common patterns.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic Usage',
    desc: 'Stack children vertically with consistent gap spacing.',
    component: <BasicDemo />,
    code: basicCode,
  },
  {
    mdName: 'Direction',
    title: 'Direction',
    desc: 'Control the stacking direction with <code>direction</code> prop.',
    component: <DirectionDemo />,
    code: directionCode,
  },
  {
    mdName: 'Alignment',
    title: 'Alignment',
    desc: 'Use <code>align</code> to control cross-axis alignment of children.',
    component: <AlignmentDemo />,
    code: alignmentCode,
  },
  {
    mdName: 'Justify',
    title: 'Justify',
    desc: 'Use <code>justify</code> to control main-axis distribution of children.',
    component: <JustifyDemo />,
    code: justifyCode,
  },
  {
    mdName: 'Shortcuts',
    title: 'HStack & VStack',
    desc: 'Convenient shortcuts: <code>HStack</code> for horizontal layout and <code>VStack</code> for vertical layout.',
    component: <ShortcutsDemo />,
    code: shortcutsCode,
  },
];

const demoApi = [
  {
    component: 'Stack',
    api: [
      {
        propName: 'direction',
        type: `<code>'row'</code> | <code>'column'</code> | <code>'row-reverse'</code> | <code>'column-reverse'</code>`,
        default: `<code>'column'</code>`,
        desc: 'Flex direction of the stack',
      },
      {
        propName: 'align',
        type: `<code>'start'</code> | <code>'center'</code> | <code>'end'</code> | <code>'stretch'</code> | <code>'baseline'</code>`,
        default: `<code>'stretch'</code>`,
        desc: 'Cross-axis alignment (align-items)',
      },
      {
        propName: 'justify',
        type: `<code>'start'</code> | <code>'center'</code> | <code>'end'</code> | <code>'between'</code> | <code>'around'</code> | <code>'evenly'</code>`,
        default: `-`,
        desc: 'Main-axis distribution (justify-content)',
      },
      {
        propName: 'gap',
        type: `<code>0</code> | <code>1</code> | <code>2</code> | <code>3</code> | <code>4</code> | <code>5</code> | <code>6</code> | <code>8</code> | <code>10</code> | <code>12</code>`,
        default: `<code>4</code>`,
        desc: 'Gap between children (Tailwind spacing scale)',
      },
      {
        propName: 'wrap',
        type: `<code>boolean</code>`,
        default: `<code>false</code>`,
        desc: 'Allow children to wrap to next line',
      },
      {
        propName: 'className',
        type: `<code>string</code>`,
        default: `-`,
        desc: 'Additional CSS classes',
      },
    ],
  },
  {
    component: 'HStack',
    api: [
      {
        propName: '...',
        type: `<code>Omit&lt;StackProps, 'direction'&gt;</code>`,
        default: `-`,
        desc: 'Same props as Stack except direction (fixed to "row" with center alignment)',
      },
    ],
  },
  {
    component: 'VStack',
    api: [
      {
        propName: '...',
        type: `<code>Omit&lt;StackProps, 'direction'&gt;</code>`,
        default: `-`,
        desc: 'Same props as Stack except direction (fixed to "column")',
      },
    ],
  },
];

export default function StackPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
