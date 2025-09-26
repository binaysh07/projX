import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import NavigationBar from '../../components/ui/NavigationBar';
import MetricsCard from './components/MetricsCard';
import ActivityFeed from './components/ActivityFeed';
import QuickActions from './components/QuickActions';
import TaskSubmissions from './components/TaskSubmissions';
import AchievementBadges from './components/AchievementBadges';
import ProgressTracking from './components/ProgressTracking';

const ContributorDashboard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [userProfile, setUserProfile] = useState({
    name: 'Alex Johnson',
    role: 'contributor',
    joinedDate: new Date('2024-01-15'),
    isAuthenticated: true
  });

  // Check for saved language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Mock metrics data with animations
  const metricsData = [
    {
      title: 'ProjX Coins',
      value: '2,450',
      subtitle: '+150 this week',
      icon: 'Coins',
      color: 'accent',
      trend: { direction: 'up', value: '+12%' },
      isAnimated: true
    },
    {
      title: 'Respect Points',
      value: '1,280',
      subtitle: 'Top 15% contributor',
      icon: 'Heart',
      color: 'primary',
      trend: { direction: 'up', value: '+8%' },
      isAnimated: true
    },
    {
      title: 'Tasks Completed',
      value: '47',
      subtitle: '11 this month',
      icon: 'CheckCircle',
      color: 'success',
      trend: { direction: 'up', value: '+23%' },
      isAnimated: false
    },
    {
      title: 'Success Rate',
      value: '94%',
      subtitle: 'Above average',
      icon: 'TrendingUp',
      color: 'secondary',
      trend: { direction: 'up', value: '+2%' },
      isAnimated: false
    }
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar 
        userRole={userProfile?.role} 
        isAuthenticated={userProfile?.isAuthenticated} 
      />
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.3 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        {/* Welcome Header */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Welcome back, {userProfile?.name}! 👋
            </h1>
            <p className="text-muted-foreground">
              Here's what's happening with your contributions today
            </p>
          </motion.div>
        </div>

        {/* Metrics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metricsData?.map((metric, index) => (
            <MetricsCard
              key={index}
              title={metric?.title}
              value={metric?.value}
              subtitle={metric?.subtitle}
              icon={metric?.icon}
              color={metric?.color}
              trend={metric?.trend}
              isAnimated={metric?.isAnimated}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Left Column - Activity Feed */}
          <div className="lg:col-span-2 space-y-8">
            <ActivityFeed />
            <TaskSubmissions />
          </div>

          {/* Right Column - Quick Actions & Achievements */}
          <div className="space-y-8">
            <QuickActions />
            <AchievementBadges />
          </div>
        </div>

        {/* Progress Tracking Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-3">
            <ProgressTracking />
          </div>
        </div>

        {/* Motivational Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-8 border border-border">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Keep Building Amazing Things! 🚀
              </h3>
              <p className="text-muted-foreground mb-4">
                You're making great progress this month. Every contribution helps build a better open-source community.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center space-x-1 text-success">
                  <span className="w-2 h-2 bg-success rounded-full"></span>
                  <span>47 tasks completed</span>
                </div>
                <div className="flex items-center space-x-1 text-primary">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span>7-day contribution streak</span>
                </div>
                <div className="flex items-center space-x-1 text-accent">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Top 15% contributor</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ContributorDashboard;