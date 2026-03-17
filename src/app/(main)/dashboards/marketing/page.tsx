'use client';

import { Card, CardContent, CardHeader, Badge, Progress, Button, Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';
import { StatCard, ChartCard } from '@/components/dashboard';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const trafficData = [
  { month: 'Jan', organic: 4000, paid: 2400, social: 1600 },
  { month: 'Feb', organic: 3000, paid: 1398, social: 2210 },
  { month: 'Mar', organic: 5000, paid: 3800, social: 2290 },
  { month: 'Apr', organic: 4780, paid: 3908, social: 2000 },
  { month: 'May', organic: 5890, paid: 4800, social: 2181 },
  { month: 'Jun', organic: 6390, paid: 3800, social: 2500 },
];

const channelData = [
  { name: 'Organic', value: 45, color: '#10b981' },
  { name: 'Paid Ads', value: 30, color: '#3b82f6' },
  { name: 'Social', value: 15, color: '#8b5cf6' },
  { name: 'Referral', value: 10, color: '#f59e0b' },
];

const campaigns = [
  { name: 'Summer Sale 2024', budget: '$5,000', spent: '$3,500', leads: 1234, roi: '340%', status: 'Active' },
  { name: 'Product Launch', budget: '$10,000', spent: '$8,750', leads: 2567, roi: '520%', status: 'Active' },
  { name: 'Brand Awareness', budget: '$3,000', spent: '$3,000', leads: 890, roi: '180%', status: 'Completed' },
  { name: 'Holiday Special', budget: '$7,500', spent: '$2,100', leads: 456, roi: '120%', status: 'Active' },
];

const socialMetrics = [
  { platform: 'Instagram', followers: '45.2K', growth: 12.5, engagement: '4.2%' },
  { platform: 'Twitter', followers: '32.1K', growth: 8.3, engagement: '2.8%' },
  { platform: 'LinkedIn', followers: '18.9K', growth: 15.7, engagement: '5.1%' },
  { platform: 'Facebook', followers: '67.4K', growth: 3.2, engagement: '1.9%' },
];

export default function MarketingDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Marketing Dashboard</h1>
          <p className="text-muted-foreground">Campaign performance & analytics</p>
        </div>
        <Button>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Campaign
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Impressions"
          value="2.4M"
          change={18.5}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          }
        />
        <StatCard
          title="Click-through Rate"
          value="4.8%"
          change={2.1}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          }
        />
        <StatCard
          title="Total Leads"
          value="5,147"
          change={24.3}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
        />
        <StatCard
          title="Avg. ROI"
          value="290%"
          change={15.8}
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard
          title="Traffic Sources"
          subtitle="Monthly traffic breakdown"
          className="lg:col-span-2"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Area type="monotone" dataKey="organic" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Area type="monotone" dataKey="paid" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="social" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Traffic by Channel">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={channelData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                >
                  {channelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              {channelData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Campaigns Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <h3 className="font-semibold">Active Campaigns</h3>
              <p className="text-sm text-muted-foreground">Campaign performance overview</p>
            </div>
            <Button variant="outline" size="sm">View All</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Spent</TableHead>
                  <TableHead>Leads</TableHead>
                  <TableHead>ROI</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((campaign) => (
                  <TableRow key={campaign.name}>
                    <TableCell className="font-medium">{campaign.name}</TableCell>
                    <TableCell>{campaign.budget}</TableCell>
                    <TableCell>{campaign.spent}</TableCell>
                    <TableCell>{campaign.leads.toLocaleString()}</TableCell>
                    <TableCell className="text-green-500 font-medium">{campaign.roi}</TableCell>
                    <TableCell>
                      <Badge variant={campaign.status === 'Active' ? 'success' : 'secondary'}>
                        {campaign.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>

      {/* Social Media Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Social Media Performance</h3>
            <p className="text-sm text-muted-foreground">Follower growth & engagement</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {socialMetrics.map((metric) => (
                <div key={metric.platform} className="p-4 rounded-lg bg-muted/50">
                  <p className="font-medium mb-2">{metric.platform}</p>
                  <p className="text-2xl font-bold">{metric.followers}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="success" className="text-xs">+{metric.growth}%</Badge>
                    <span className="text-xs text-muted-foreground">Engagement: {metric.engagement}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
