'use client';

import { Card, CardContent, CardHeader, Badge, Progress, Button } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';
import { StatCard, ChartCard } from '@/components/dashboard';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

const visitorData = [
  { date: 'Week 1', visitors: 4000, pageViews: 12000, sessions: 3200 },
  { date: 'Week 2', visitors: 3500, pageViews: 10500, sessions: 2800 },
  { date: 'Week 3', visitors: 5200, pageViews: 15600, sessions: 4160 },
  { date: 'Week 4', visitors: 4800, pageViews: 14400, sessions: 3840 },
];

const deviceData = [
  { device: 'Desktop', value: 55 },
  { device: 'Mobile', value: 35 },
  { device: 'Tablet', value: 10 },
];

const performanceData = [
  { metric: 'Load Time', value: 85 },
  { metric: 'SEO Score', value: 92 },
  { metric: 'Accessibility', value: 78 },
  { metric: 'Best Practices', value: 88 },
  { metric: 'PWA', value: 65 },
  { metric: 'Performance', value: 90 },
];

const topPages = [
  { page: '/home', views: 45230, bounce: '32%', duration: '3:45' },
  { page: '/products', views: 32180, bounce: '28%', duration: '4:12' },
  { page: '/about', views: 18920, bounce: '45%', duration: '2:30' },
  { page: '/blog', views: 15670, bounce: '38%', duration: '5:20' },
  { page: '/contact', views: 8450, bounce: '52%', duration: '1:45' },
];

const countryData = [
  { country: 'United States', visitors: 45000, percentage: 35 },
  { country: 'United Kingdom', visitors: 28000, percentage: 22 },
  { country: 'Germany', visitors: 18000, percentage: 14 },
  { country: 'France', visitors: 15000, percentage: 12 },
  { country: 'Others', visitors: 22000, percentage: 17 },
];

export default function AnalyticDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
          <p className="text-muted-foreground">Website performance metrics</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Last 7 Days
          </Button>
          <Button variant="outline" size="sm">
            Export
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Visitors"
          value="128,430"
          change={12.5}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <StatCard
          title="Page Views"
          value="384,920"
          change={8.3}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          }
        />
        <StatCard
          title="Bounce Rate"
          value="35.2%"
          change={-5.1}
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
          }
        />
        <StatCard
          title="Avg. Session"
          value="4:32"
          change={15.7}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Visitor Trends"
          subtitle="Weekly visitor analysis"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={visitorData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="date" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Line type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={2} />
                <Line type="monotone" dataKey="sessions" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Performance Score"
          subtitle="Website health metrics"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={performanceData}>
                <PolarGrid className="stroke-muted" />
                <PolarAngleAxis dataKey="metric" className="text-xs" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Device & Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card className="h-full">
            <CardHeader>
              <h3 className="font-semibold">Device Breakdown</h3>
              <p className="text-sm text-muted-foreground">Traffic by device type</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deviceData.map((device) => (
                  <div key={device.device} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{device.device}</span>
                      <span className="text-sm text-muted-foreground">{device.value}%</span>
                    </div>
                    <Progress value={device.value} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <h3 className="font-semibold">Top Pages</h3>
                <p className="text-sm text-muted-foreground">Most visited pages</p>
              </div>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topPages.map((page, index) => (
                  <div key={page.page} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{page.page}</p>
                      <p className="text-xs text-muted-foreground">
                        {page.views.toLocaleString()} views
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm">Bounce: {page.bounce}</p>
                      <p className="text-xs text-muted-foreground">Avg: {page.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Geographic */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Geographic Distribution</h3>
            <p className="text-sm text-muted-foreground">Visitors by country</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {countryData.map((country) => (
                <div key={country.country} className="p-4 rounded-lg bg-muted/50 text-center">
                  <p className="font-medium text-sm">{country.country}</p>
                  <p className="text-2xl font-bold mt-1">{(country.visitors / 1000).toFixed(1)}K</p>
                  <Badge variant="secondary" className="mt-2">
                    {country.percentage}%
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
