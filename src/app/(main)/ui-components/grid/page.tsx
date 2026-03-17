'use client';

import DemoLayout from '@/components/docs/DemoLayout';
import { Grid, GridItem } from '@rider-ui/rider-ui';

const Box = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-primary/20 border border-primary/30 rounded-lg p-4 text-center ${className}`}>
    {children}
  </div>
);

const demoHeader = {
  title: 'Grid',
  desc: 'A flexible grid layout component for building responsive layouts.',
};

const demos = [
  {
    mdName: 'Basic',
    title: 'Basic',
    desc: 'Basic grid with 3 columns.',
    component: (
      <Grid cols={3} gap={4}>
        <Box>1</Box>
        <Box>2</Box>
        <Box>3</Box>
        <Box>4</Box>
        <Box>5</Box>
        <Box>6</Box>
      </Grid>
    ),
  },
  {
    mdName: 'Columns',
    title: 'Different Columns',
    desc: 'Grids with different column counts.',
    component: (
      <div className="space-y-8">
        <div>
          <p className="text-sm text-muted-foreground mb-2">2 Columns</p>
          <Grid cols={2} gap={4}>
            <Box>1</Box>
            <Box>2</Box>
            <Box>3</Box>
            <Box>4</Box>
          </Grid>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-2">4 Columns</p>
          <Grid cols={4} gap={4}>
            <Box>1</Box>
            <Box>2</Box>
            <Box>3</Box>
            <Box>4</Box>
          </Grid>
        </div>
      </div>
    ),
  },
  {
    mdName: 'Spanning',
    title: 'Column Spanning',
    desc: 'Grid items spanning multiple columns.',
    component: (
      <Grid cols={4} gap={4}>
        <GridItem colSpan={2}><Box>Span 2</Box></GridItem>
        <Box>1</Box>
        <Box>1</Box>
        <Box>1</Box>
        <GridItem colSpan={3}><Box>Span 3</Box></GridItem>
        <GridItem colSpan={4}><Box>Span 4 (Full Width)</Box></GridItem>
      </Grid>
    ),
  },
  {
    mdName: 'Responsive',
    title: 'Responsive',
    desc: 'Responsive grid that changes columns based on screen size.',
    component: (
      <Grid cols={1} colsSm={2} colsMd={3} colsLg={4} gap={4}>
        <Box>1</Box>
        <Box>2</Box>
        <Box>3</Box>
        <Box>4</Box>
        <Box>5</Box>
        <Box>6</Box>
        <Box>7</Box>
        <Box>8</Box>
      </Grid>
    ),
  },
  {
    mdName: 'Gap',
    title: 'Different Gaps',
    desc: 'Grids with different gap sizes.',
    component: (
      <div className="space-y-8">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Gap 2</p>
          <Grid cols={3} gap={2}>
            <Box>1</Box>
            <Box>2</Box>
            <Box>3</Box>
          </Grid>
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-2">Gap 8</p>
          <Grid cols={3} gap={8}>
            <Box>1</Box>
            <Box>2</Box>
            <Box>3</Box>
          </Grid>
        </div>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Grid',
    api: [
      { propName: 'cols', type: '<code>1 | 2 | 3 | 4 | 5 | 6 | 12</code>', default: '<code>1</code>', desc: 'Number of columns (base)' },
      { propName: 'colsSm', type: '<code>1 | 2 | 3 | 4 | 5 | 6 | 12</code>', default: '-', desc: 'Columns at sm breakpoint' },
      { propName: 'colsMd', type: '<code>1 | 2 | 3 | 4 | 5 | 6 | 12</code>', default: '-', desc: 'Columns at md breakpoint' },
      { propName: 'colsLg', type: '<code>1 | 2 | 3 | 4 | 5 | 6 | 12</code>', default: '-', desc: 'Columns at lg breakpoint' },
      { propName: 'colsXl', type: '<code>1 | 2 | 3 | 4 | 5 | 6 | 12</code>', default: '-', desc: 'Columns at xl breakpoint' },
      { propName: 'gap', type: '<code>0-10</code>', default: '<code>4</code>', desc: 'Gap between items' },
      { propName: 'align', type: `<code>'start'</code> | <code>'center'</code> | <code>'end'</code> | <code>'stretch'</code>`, default: '-', desc: 'Vertical alignment' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Grid items' },
    ],
  },
  {
    component: 'GridItem',
    api: [
      { propName: 'colSpan', type: '<code>number</code>', default: '<code>1</code>', desc: 'Number of columns to span' },
      { propName: 'rowSpan', type: '<code>number</code>', default: '<code>1</code>', desc: 'Number of rows to span' },
      { propName: 'children', type: '<code>ReactNode</code>', default: '-', desc: 'Item content' },
    ],
  },
];

export default function GridPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
