'use client';

import { Card, CardContent, CardHeader, Badge, Avatar, Progress, Button } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';
import { StatCard, ChartCard } from '@/components/dashboard';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const taskData = [
  { day: 'Mon', completed: 12, pending: 5 },
  { day: 'Tue', completed: 8, pending: 7 },
  { day: 'Wed', completed: 15, pending: 3 },
  { day: 'Thu', completed: 10, pending: 8 },
  { day: 'Fri', completed: 18, pending: 2 },
];

const projects = [
  { name: 'Website Redesign', progress: 75, dueDate: 'Mar 15', team: ['A', 'B', 'C'], status: 'In Progress' },
  { name: 'Mobile App v2.0', progress: 45, dueDate: 'Apr 1', team: ['D', 'E'], status: 'In Progress' },
  { name: 'API Integration', progress: 90, dueDate: 'Feb 28', team: ['F', 'G', 'H', 'I'], status: 'Review' },
  { name: 'Dashboard Analytics', progress: 30, dueDate: 'Apr 15', team: ['J', 'K'], status: 'Planning' },
];

const teamMembers = [
  { name: 'Alice Johnson', role: 'Project Manager', tasks: 12, avatar: 'AJ' },
  { name: 'Bob Smith', role: 'Developer', tasks: 8, avatar: 'BS' },
  { name: 'Carol Williams', role: 'Designer', tasks: 6, avatar: 'CW' },
  { name: 'David Brown', role: 'Developer', tasks: 10, avatar: 'DB' },
];

const recentActivity = [
  { user: 'Alice', action: 'completed task', target: 'Design Review', time: '2 hours ago' },
  { user: 'Bob', action: 'created', target: 'New Feature Branch', time: '4 hours ago' },
  { user: 'Carol', action: 'uploaded', target: 'UI Mockups', time: '5 hours ago' },
  { user: 'David', action: 'merged', target: 'PR #142', time: '6 hours ago' },
];

export default function ProjectDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Project Dashboard</h1>
          <p className="text-muted-foreground">Track your team's progress</p>
        </div>
        <Button>
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tasks"
          value="148"
          change={15}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <StatCard
          title="In Progress"
          value="42"
          change={-5}
          color="orange"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Completed"
          value="86"
          change={22}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatCard
          title="Team Members"
          value="12"
          change={8}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          }
        />
      </div>

      {/* Charts and Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard
          title="Task Completion"
          subtitle="This week's task overview"
        >
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="day" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Active Projects">
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{project.name}</p>
                    <p className="text-xs text-muted-foreground">Due: {project.dueDate}</p>
                  </div>
                  <Badge
                    variant={
                      project.status === 'Review'
                        ? 'success'
                        : project.status === 'In Progress'
                        ? 'secondary'
                        : 'outline'
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <Progress value={project.progress} className="flex-1" />
                  <span className="text-sm font-medium w-12">{project.progress}%</span>
                </div>
                <div className="flex -space-x-2">
                  {project.team.map((member) => (
                    <Avatar
                      key={member}
                      fallback={member}
                      className="w-6 h-6 border-2 border-background"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Team and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <h3 className="font-semibold">Team Members</h3>
              <p className="text-sm text-muted-foreground">Your project team</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {teamMembers.map((member) => (
                  <div key={member.name} className="flex items-center gap-4">
                    <Avatar fallback={member.avatar} className="w-10 h-10" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <Badge variant="secondary">{member.tasks} tasks</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <h3 className="font-semibold">Recent Activity</h3>
              <p className="text-sm text-muted-foreground">Latest team actions</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        {activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
