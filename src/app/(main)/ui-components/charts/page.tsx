'use client';

import DemoLayout from '@/components/docs/DemoLayout';

const demoHeader = {
  title: 'Charts',
  desc: 'Chart components for data visualization.',
};

const demos = [
  {
    mdName: 'Bar',
    title: 'Bar Chart',
    desc: 'Simple bar chart visualization.',
    component: (
      <div className="h-64 flex items-end gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        {[65, 80, 45, 90, 55, 70, 85].map((value, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-full bg-primary rounded-t-lg transition-all hover:bg-primary-mild"
              style={{ height: `${value}%` }}
            />
            <span className="text-xs text-gray-500">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    mdName: 'Line',
    title: 'Line Chart',
    desc: 'Line chart with SVG.',
    component: (
      <div className="h-64 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
        <svg viewBox="0 0 400 200" className="w-full h-full">
          {/* Grid lines */}
          {[0, 50, 100, 150].map((y) => (
            <line key={y} x1="40" y1={y + 20} x2="380" y2={y + 20} stroke="currentColor" className="text-gray-200 dark:text-gray-700" strokeWidth="1" />
          ))}
          {/* Line chart */}
          <polyline
            fill="none"
            stroke="currentColor"
            className="text-primary"
            strokeWidth="2"
            points="40,150 90,100 140,120 190,60 240,90 290,40 340,70"
          />
          {/* Data points */}
          {[[40, 150], [90, 100], [140, 120], [190, 60], [240, 90], [290, 40], [340, 70]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="currentColor" className="text-primary" />
          ))}
        </svg>
      </div>
    ),
  },
  {
    mdName: 'Donut',
    title: 'Donut Chart',
    desc: 'Donut/Pie chart visualization.',
    component: (
      <div className="flex items-center gap-8">
        <div className="relative w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-gray-200 dark:text-gray-700" strokeWidth="12" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-primary" strokeWidth="12" strokeDasharray="125.6 251.2" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-success" strokeWidth="12" strokeDasharray="62.8 251.2" strokeDashoffset="-125.6" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-warning" strokeWidth="12" strokeDasharray="37.7 251.2" strokeDashoffset="-188.4" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold">75%</span>
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span className="text-sm">Sales (50%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-success rounded-full" />
            <span className="text-sm">Marketing (25%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-warning rounded-full" />
            <span className="text-sm">Support (15%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gray-300 rounded-full" />
            <span className="text-sm">Other (10%)</span>
          </div>
        </div>
      </div>
    ),
  },
];

const demoApi = [
  {
    component: 'Chart',
    api: [
      { propName: 'type', type: `<code>'bar'</code> | <code>'line'</code> | <code>'area'</code> | <code>'pie'</code> | <code>'donut'</code>`, default: `-`, desc: 'Chart type' },
      { propName: 'data', type: `<code>ChartData</code>`, default: `-`, desc: 'Chart data' },
      { propName: 'options', type: `<code>ChartOptions</code>`, default: `-`, desc: 'Chart configuration' },
      { propName: 'height', type: `<code>number</code>`, default: `<code>300</code>`, desc: 'Chart height' },
    ],
  },
];

export default function ChartsPage() {
  return <DemoLayout header={demoHeader} demos={demos} api={demoApi} />;
}
