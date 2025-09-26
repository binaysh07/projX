import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const AnalyticsTab = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [metricType, setMetricType] = useState('overview');

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const metricOptions = [
    { value: 'overview', label: 'Platform Overview' },
    { value: 'users', label: 'User Analytics' },
    { value: 'tasks', label: 'Task Analytics' },
    { value: 'financial', label: 'Financial Analytics' }
  ];

  const platformMetrics = {
    totalUsers: 2847,
    activeUsers: 1923,
    totalTasks: 456,
    completedTasks: 342,
    totalRevenue: 125000,
    monthlyGrowth: 12.5,
    userRetention: 78.3,
    avgTaskCompletion: 4.2
  };

  const userGrowthData = [
    { month: 'Jul', users: 1200, active: 890 },
    { month: 'Aug', users: 1450, active: 1020 },
    { month: 'Sep', users: 1680, active: 1180 },
    { month: 'Oct', users: 1920, active: 1340 },
    { month: 'Nov', users: 2180, active: 1520 },
    { month: 'Dec', users: 2450, active: 1720 },
    { month: 'Jan', users: 2847, active: 1923 }
  ];

  const taskCompletionData = [
    { day: 'Mon', completed: 45, submitted: 52 },
    { day: 'Tue', completed: 38, submitted: 48 },
    { day: 'Wed', completed: 52, submitted: 61 },
    { day: 'Thu', completed: 41, submitted: 49 },
    { day: 'Fri', completed: 48, submitted: 55 },
    { day: 'Sat', completed: 35, submitted: 42 },
    { day: 'Sun', completed: 29, submitted: 38 }
  ];

  const revenueData = [
    { month: 'Jul', revenue: 8500, payouts: 6200 },
    { month: 'Aug', revenue: 9200, payouts: 6800 },
    { month: 'Sep', revenue: 10100, payouts: 7400 },
    { month: 'Oct', revenue: 11300, payouts: 8200 },
    { month: 'Nov', revenue: 12800, payouts: 9100 },
    { month: 'Dec', revenue: 14200, payouts: 10300 },
    { month: 'Jan', revenue: 15600, payouts: 11200 }
  ];

  const taskDifficultyData = [
    { name: 'Beginner', value: 35, color: '#10B981' },
    { name: 'Intermediate', value: 40, color: '#F59E0B' },
    { name: 'Advanced', value: 20, color: '#EF4444' },
    { name: 'Expert', value: 5, color: '#8B5CF6' }
  ];

  const userEngagementData = [
    { hour: '00', active: 120 },
    { hour: '04', active: 80 },
    { hour: '08', active: 450 },
    { hour: '12', active: 680 },
    { hour: '16', active: 520 },
    { hour: '20', active: 340 }
  ];

  const topContributors = [
    { name: 'Alex Johnson', tasks: 25, earnings: 1250, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sarah Chen', tasks: 22, earnings: 1100, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' },
    { name: 'Michael Rodriguez', tasks: 20, earnings: 1000, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Emily Davis', tasks: 18, earnings: 900, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'David Kim', tasks: 16, earnings: 800, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' }
  ];

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000)?.toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000)?.toFixed(1) + 'K';
    return num?.toString();
  };

  const formatCurrency = (amount) => {
    return `$${amount?.toLocaleString()}`;
  };

  const exportReport = () => {
    console.log('Exporting analytics report...');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Platform Analytics</h2>
          <p className="text-sm text-muted-foreground">Monitor platform metrics and performance</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select
            options={timeRangeOptions}
            value={timeRange}
            onChange={setTimeRange}
            className="w-40"
          />
          <Select
            options={metricOptions}
            value={metricType}
            onChange={setMetricType}
            className="w-48"
          />
          <Button variant="outline" iconName="Download" iconPosition="left" onClick={exportReport}>
            Export
          </Button>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={20} className="text-primary" />
            <span className="text-sm text-muted-foreground">Total Users</span>
          </div>
          <div className="text-3xl font-bold text-foreground mt-2">
            {formatNumber(platformMetrics?.totalUsers)}
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <Icon name="TrendingUp" size={14} className="text-success" />
            <span className="text-sm text-success">+{platformMetrics?.monthlyGrowth}%</span>
            <span className="text-sm text-muted-foreground">this month</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-2">
            <Icon name="Activity" size={20} className="text-success" />
            <span className="text-sm text-muted-foreground">Active Users</span>
          </div>
          <div className="text-3xl font-bold text-foreground mt-2">
            {formatNumber(platformMetrics?.activeUsers)}
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <span className="text-sm text-muted-foreground">
              {((platformMetrics?.activeUsers / platformMetrics?.totalUsers) * 100)?.toFixed(1)}% of total
            </span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-secondary" />
            <span className="text-sm text-muted-foreground">Tasks Completed</span>
          </div>
          <div className="text-3xl font-bold text-foreground mt-2">
            {formatNumber(platformMetrics?.completedTasks)}
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <span className="text-sm text-muted-foreground">
              {((platformMetrics?.completedTasks / platformMetrics?.totalTasks) * 100)?.toFixed(1)}% completion rate
            </span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center space-x-2">
            <Icon name="DollarSign" size={20} className="text-accent" />
            <span className="text-sm text-muted-foreground">Total Revenue</span>
          </div>
          <div className="text-3xl font-bold text-foreground mt-2">
            {formatCurrency(platformMetrics?.totalRevenue)}
          </div>
          <div className="flex items-center space-x-1 mt-2">
            <Icon name="TrendingUp" size={14} className="text-success" />
            <span className="text-sm text-success">+15.2%</span>
            <span className="text-sm text-muted-foreground">vs last month</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User Growth Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">User Growth</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Total Users</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-muted-foreground">Active Users</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Area type="monotone" dataKey="users" stackId="1" stroke="var(--color-primary)" fill="var(--color-primary)" fillOpacity={0.3} />
                <Area type="monotone" dataKey="active" stackId="2" stroke="var(--color-success)" fill="var(--color-success)" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Completion Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Task Completion</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-success rounded-full"></div>
                <span className="text-muted-foreground">Completed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-warning rounded-full"></div>
                <span className="text-muted-foreground">Submitted</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskCompletionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="completed" fill="var(--color-success)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="submitted" fill="var(--color-warning)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Revenue & Payouts</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-secondary rounded-full"></div>
                <span className="text-muted-foreground">Payouts</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Line type="monotone" dataKey="revenue" stroke="var(--color-primary)" strokeWidth={3} dot={{ fill: 'var(--color-primary)' }} />
                <Line type="monotone" dataKey="payouts" stroke="var(--color-secondary)" strokeWidth={3} dot={{ fill: 'var(--color-secondary)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Task Difficulty Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Task Difficulty Distribution</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskDifficultyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {taskDifficultyData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {taskDifficultyData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item?.color }}></div>
                <span className="text-sm text-muted-foreground">{item?.name}</span>
                <span className="text-sm font-medium text-foreground">{item?.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Top Contributors */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Top Contributors</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {topContributors?.map((contributor, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                    {index + 1}
                  </div>
                  <img
                    src={contributor?.avatar}
                    alt={contributor?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-foreground">{contributor?.name}</div>
                    <div className="text-sm text-muted-foreground">{contributor?.tasks} tasks completed</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-foreground">{contributor?.earnings} PXC</div>
                  <div className="text-sm text-muted-foreground">Total earnings</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* User Engagement Heatmap */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">User Engagement by Hour</h3>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={userEngagementData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="hour" stroke="var(--color-muted-foreground)" />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'var(--color-card)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '8px'
                }} 
              />
              <Area type="monotone" dataKey="active" stroke="var(--color-secondary)" fill="var(--color-secondary)" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;