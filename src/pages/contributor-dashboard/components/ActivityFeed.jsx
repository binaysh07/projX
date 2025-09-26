import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'task_completed',
      title: 'React Component Task Completed',
      description: 'Successfully submitted UserProfile component with responsive design',
      timestamp: new Date(Date.now() - 300000),
      icon: 'CheckCircle',
      color: 'success',
      reward: '+150 ProjX Coins',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 2,
      type: 'coin_earned',
      title: 'Coins Earned',
      description: 'Received payment for API integration task',
      timestamp: new Date(Date.now() - 1800000),
      icon: 'Coins',
      color: 'accent',
      reward: '+300 ProjX Coins',
      avatar: null
    },
    {
      id: 3,
      type: 'respect_gained',
      title: 'Respect Points Increased',
      description: 'Community upvoted your solution in Q&A forum',
      timestamp: new Date(Date.now() - 3600000),
      icon: 'Heart',
      color: 'primary',
      reward: '+25 Respect Points',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      id: 4,
      type: 'task_started',
      title: 'New Task Started',
      description: 'Began working on Database Schema Design task',
      timestamp: new Date(Date.now() - 7200000),
      icon: 'Play',
      color: 'secondary',
      reward: null,
      avatar: null
    },
    {
      id: 5,
      type: 'milestone',
      title: 'Milestone Achieved',
      description: 'Completed 10 tasks this month - Bronze Contributor status unlocked!',
      timestamp: new Date(Date.now() - 86400000),
      icon: 'Award',
      color: 'warning',
      reward: '+500 ProjX Coins',
      avatar: null
    }
  ];

  const getColorClasses = (color) => {
    const classes = {
      success: 'text-success bg-success/10',
      accent: 'text-accent bg-accent/10',
      primary: 'text-primary bg-primary/10',
      secondary: 'text-secondary bg-secondary/10',
      warning: 'text-warning bg-warning/10'
    };
    return classes?.[color] || 'text-muted-foreground bg-muted';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
          <button className="text-sm text-primary hover:text-primary/80 transition-colors">
            View All
          </button>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity, index) => (
            <motion.div
              key={activity?.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="flex-shrink-0">
                {activity?.avatar ? (
                  <Image
                    src={activity?.avatar}
                    alt="User avatar"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getColorClasses(activity?.color)}`}>
                    <Icon name={activity?.icon} size={18} />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground truncate">
                    {activity?.title}
                  </h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {formatTimeAgo(activity?.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {activity?.description}
                </p>
                
                {activity?.reward && (
                  <div className="flex items-center space-x-1 mt-2">
                    <Icon name="Plus" size={12} className="text-success" />
                    <span className="text-xs font-medium text-success">
                      {activity?.reward}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <button className="text-sm text-primary hover:text-primary/80 transition-colors font-medium">
            Load More Activities
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;