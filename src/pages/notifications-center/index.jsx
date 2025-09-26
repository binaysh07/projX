import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import NotificationFilters from './components/NotificationFilters';
import NotificationCard from './components/NotificationCard';
import BulkActions from './components/BulkActions';
import EmptyState from './components/EmptyState';
import NotificationStats from './components/NotificationStats';

import Button from '../../components/ui/Button';

const NotificationsCenter = () => {
  const [notifications, setNotifications] = useState([]);
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all',
    dateRange: 'all',
    search: ''
  });

  // Mock notifications data
  const mockNotifications = [
    {
      id: 1,
      type: 'task',
      title: 'New React Component Task Available',
      message: 'A new task for building a responsive navigation component has been posted. Estimated reward: 150 ProjX coins.',
      fullContent: `A new task for building a responsive navigation component has been posted.\n\nTask Details:\n• Build a responsive navigation bar with mobile menu\n• Implement dark/light theme toggle\n• Add accessibility features (ARIA labels, keyboard navigation)\n• Use React hooks and modern CSS\n\nEstimated Time: 4-6 hours\nReward: 150 ProjX coins\nDeadline: 3 days from now\n\nThis is a great opportunity to showcase your React skills and earn coins for your contributions!`,
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      isRead: false,
      actionUrl: '/task-listing',
      actionText: 'View Task',
      metadata: {
        amount: 150,
        category: 'Frontend'
      }
    },
    {
      id: 2,
      type: 'payment',
      title: 'Coin Reward Received',
      message: 'Congratulations! You have received 200 ProjX coins for completing the "User Authentication System" task.',
      fullContent: `Congratulations! You have received 200 ProjX coins for completing the "User Authentication System" task.\n\nTask Completion Summary:\n• Task: User Authentication System\n• Completion Date: ${new Date(Date.now() - 2 * 60 * 60 * 1000)?.toLocaleDateString()}\n• Quality Score: 4.8/5.0\n• Bonus Applied: +20 coins for early completion\n\nYour current coin balance: 1,350 ProjX coins\n\nKeep up the excellent work! Your contributions are making a real impact on the open-source community.`,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: false,
      actionUrl: '/contributor-dashboard',
      actionText: 'View Dashboard',
      metadata: {
        amount: 200,
        sender: 'ProjX System'
      }
    },
    {
      id: 3,
      type: 'forum',
      title: 'New Reply to Your Question',
      message: 'Sarah Chen replied to your question about "Best practices for React state management".',
      fullContent: `Sarah Chen replied to your question about "Best practices for React state management".\n\nSarah's Reply:\n"Great question! For complex state management in React, I'd recommend considering the following approaches:\n\n1. For local component state: useState and useReducer\n2. For global state: Context API for simple cases, Redux Toolkit for complex apps\n3. For server state: TanStack Query (React Query) or SWR\n\nThe key is to choose the right tool for your specific use case. Don't over-engineer with Redux if Context API suffices for your needs."\n\nThis reply has received 12 upvotes from the community.`,
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      isRead: true,
      actionUrl: '/forum/question/123',actionText: 'View Discussion',
      metadata: {
        sender: 'Sarah Chen'
      }
    },
    {
      id: 4,
      type: 'campaign',title: 'Campaign Milestone Reached',message: 'The "Open Source Education Platform" campaign has reached 75% of its funding goal!',
      fullContent: `The "Open Source Education Platform" campaign has reached 75% of its funding goal!\n\nCampaign Progress:\n• Current Funding: $18,750 of $25,000 goal\n• Contributors: 127 backers\n• Time Remaining: 12 days\n\nRecent Updates:\n• New video tutorial series planned\n• Mobile app development started\n• Beta testing phase scheduled for next month\n\nThank you for your support! We're getting closer to making quality education accessible to everyone through open-source technology.`,
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      isRead: true,
      actionUrl: '/campaigns/education-platform',
      actionText: 'View Campaign',
      metadata: {
        category: 'Education'
      }
    },
    {
      id: 5,
      type: 'achievement',
      title: 'Achievement Unlocked: Code Contributor',
      message: 'You have unlocked the "Code Contributor" achievement for completing 10 tasks!',
      fullContent: `Congratulations! You have unlocked the "Code Contributor" achievement for completing 10 tasks!\n\nAchievement Details:\n• Badge: Code Contributor (Bronze)\n• Requirement: Complete 10 tasks successfully\n• Reward: 50 bonus ProjX coins + special badge\n• Rarity: Earned by 23% of contributors\n\nNext Achievement Goal:\n• "Senior Contributor" (Silver) - Complete 25 tasks\n• Estimated Reward: 150 bonus coins + enhanced profile visibility\n\nYour dedication to the open-source community is truly appreciated. Keep contributing and unlock more achievements!`,
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      isRead: false,
      actionUrl: '/contributor-dashboard',
      actionText: 'View Achievements',
      metadata: {
        amount: 50
      }
    },
    {
      id: 6,
      type: 'system',
      title: 'Platform Maintenance Scheduled',
      message: 'Scheduled maintenance will occur on Sunday, September 29th from 2:00 AM to 4:00 AM UTC.',
      fullContent: `Scheduled maintenance will occur on Sunday, September 29th from 2:00 AM to 4:00 AM UTC.\n\nMaintenance Details:\n• Duration: Approximately 2 hours\n• Services Affected: All platform features\n• Reason: Database optimization and security updates\n\nWhat to Expect:\n• Platform will be temporarily unavailable\n• All data will be preserved\n• No action required from users\n• Email notifications will be sent 1 hour before maintenance\n\nImprovements After Maintenance:\n• 40% faster page load times\n• Enhanced security features\n• Bug fixes for mobile app\n• New notification system features\n\nWe apologize for any inconvenience and appreciate your patience as we improve the platform.`,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      isRead: true,
      actionUrl: '/system-status',
      actionText: 'View Status Page'
    },
    {
      id: 7,
      type: 'task',
      title: 'Task Deadline Reminder',
      message: 'Reminder: Your "API Documentation" task is due in 24 hours.',
      fullContent: `Reminder: Your "API Documentation" task is due in 24 hours.\n\nTask Details:\n• Task: API Documentation for User Management System\n• Deadline: ${new Date(Date.now() + 24 * 60 * 60 * 1000)?.toLocaleDateString()} at 11:59 PM\n• Progress: 60% complete (estimated)\n• Reward: 180 ProjX coins\n\nRemaining Work:\n• Complete endpoint documentation for user roles\n• Add code examples for authentication\n• Review and format final document\n\nNeed Help?\n• Contact the task creator for clarification\n• Visit our documentation guidelines\n• Ask questions in the project forum\n\nDon't forget to submit your work before the deadline to receive full credit!`,
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      isRead: true,
      actionUrl: '/task/api-documentation',actionText: 'Continue Task'
    },
    {
      id: 8,
      type: 'forum',title: 'Your Answer Was Accepted',message: 'Your answer to "How to optimize React performance?" was marked as the best answer.',
      fullContent: `Your answer to "How to optimize React performance?" was marked as the best answer.\n\nQuestion Details:\n• Asked by: Michael Rodriguez\n• Category: React Performance\n• Views: 1,247\n• Upvotes on your answer: 28\n\nYour Answer Summary:\n"The key to React performance optimization lies in understanding when and why re-renders occur. Here are the most effective strategies:\n\n1. Use React.memo() for functional components\n2. Implement useMemo() and useCallback() hooks strategically\n3. Optimize bundle size with code splitting\n4. Use React DevTools Profiler to identify bottlenecks"\n\nReward Earned:\n• 25 ProjX coins for best answer\n• +10 reputation points\n• "Helpful Contributor" badge progress\n\nYour expertise is helping the community grow stronger!`,
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      isRead: true,
      actionUrl: '/forum/answer/456',actionText: 'View Answer',
      metadata: {
        amount: 25
      }
    }
  ];

  // Initialize notifications
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setNotifications(mockNotifications);
      setIsLoading(false);
    }, 1000);
  }, []);

  // Filter notifications based on current filters
  const filteredNotifications = useMemo(() => {
    return notifications?.filter(notification => {
      // Category filter
      if (filters?.category !== 'all' && notification?.type !== filters?.category) {
        return false;
      }

      // Status filter
      if (filters?.status === 'unread' && notification?.isRead) {
        return false;
      }
      if (filters?.status === 'read' && !notification?.isRead) {
        return false;
      }

      // Date range filter
      if (filters?.dateRange !== 'all') {
        const now = new Date();
        const notificationDate = new Date(notification.timestamp);
        
        switch (filters?.dateRange) {
          case 'today':
            if (notificationDate?.toDateString() !== now?.toDateString()) {
              return false;
            }
            break;
          case 'week':
            const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            if (notificationDate < weekAgo) {
              return false;
            }
            break;
          case 'month':
            const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            if (notificationDate < monthAgo) {
              return false;
            }
            break;
        }
      }

      // Search filter
      if (filters?.search) {
        const searchTerm = filters?.search?.toLowerCase();
        const searchableText = `${notification?.title} ${notification?.message} ${notification?.fullContent || ''}`?.toLowerCase();
        if (!searchableText?.includes(searchTerm)) {
          return false;
        }
      }

      return true;
    });
  }, [notifications, filters]);

  // Calculate notification counts and stats
  const notificationCounts = useMemo(() => {
    const counts = {
      total: notifications?.length,
      unread: notifications?.filter(n => !n?.isRead)?.length,
      today: notifications?.filter(n => {
        const today = new Date()?.toDateString();
        return new Date(n.timestamp)?.toDateString() === today;
      })?.length,
      thisWeek: notifications?.filter(n => {
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return new Date(n.timestamp) >= weekAgo;
      })?.length
    };

    // Category-specific counts
    ['task', 'payment', 'forum', 'campaign', 'system', 'achievement']?.forEach(category => {
      counts[category] = notifications?.filter(n => n?.type === category)?.length;
    });

    return counts;
  }, [notifications]);

  // Bulk action handlers
  const handleSelectNotification = (notificationId) => {
    setSelectedNotifications(prev => {
      const newSelection = prev?.includes(notificationId)
        ? prev?.filter(id => id !== notificationId)
        : [...prev, notificationId];
      
      setShowBulkActions(newSelection?.length > 0);
      return newSelection;
    });
  };

  const handleSelectAll = () => {
    const allIds = filteredNotifications?.map(n => n?.id);
    setSelectedNotifications(allIds);
    setShowBulkActions(true);
  };

  const handleDeselectAll = () => {
    setSelectedNotifications([]);
    setShowBulkActions(false);
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(notification => 
        notification?.id === notificationId 
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const handleBulkMarkAsRead = () => {
    setNotifications(prev => 
      prev?.map(notification => 
        selectedNotifications?.includes(notification?.id)
          ? { ...notification, isRead: true }
          : notification
      )
    );
    handleDeselectAll();
  };

  const handleArchive = (notificationId) => {
    console.log('Archive notification:', notificationId);
    // In a real app, this would move the notification to an archived state
  };

  const handleBulkArchive = () => {
    console.log('Archive notifications:', selectedNotifications);
    handleDeselectAll();
  };

  const handleDelete = (notificationId) => {
    setNotifications(prev => prev?.filter(n => n?.id !== notificationId));
    setSelectedNotifications(prev => prev?.filter(id => id !== notificationId));
  };

  const handleBulkDelete = () => {
    setNotifications(prev => 
      prev?.filter(notification => !selectedNotifications?.includes(notification?.id))
    );
    handleDeselectAll();
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    handleDeselectAll();
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'all',
      status: 'all',
      dateRange: 'all',
      search: ''
    });
    handleDeselectAll();
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setNotifications([...mockNotifications]);
      setIsLoading(false);
    }, 500);
  };

  const getEmptyStateType = () => {
    if (notifications?.length === 0) return 'no-notifications';
    if (filteredNotifications?.length === 0) return 'no-results';
    if (filters?.status === 'unread' && filteredNotifications?.length === 0) return 'all-read';
    return 'no-results';
  };

  const hasActiveFilters = filters?.category !== 'all' || 
                          filters?.status !== 'all' || 
                          filters?.dateRange !== 'all' || 
                          filters?.search;

  return (
    <>
      <Helmet>
        <title>Notifications Center - ProjX Platform</title>
        <meta name="description" content="Manage your platform notifications, updates, and activity alerts in one centralized location." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationBar userRole="contributor" isAuthenticated={true} />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Overview */}
          <NotificationStats 
            stats={notificationCounts} 
            className="mb-8"
          />

          {/* Filters */}
          <NotificationFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            notificationCounts={notificationCounts}
            onClearFilters={handleClearFilters}
          />

          {/* Loading State */}
          {isLoading && (
            <div className="space-y-4">
              {[...Array(5)]?.map((_, index) => (
                <div key={index} className="bg-card border border-border rounded-lg p-4">
                  <div className="animate-pulse">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-muted rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-muted rounded w-3/4"></div>
                        <div className="h-3 bg-muted rounded w-1/2"></div>
                        <div className="h-3 bg-muted rounded w-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Notifications List */}
          {!isLoading && filteredNotifications?.length > 0 && (
            <div className="space-y-4">
              {/* Select All Option */}
              {filteredNotifications?.length > 1 && (
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={selectedNotifications?.length === filteredNotifications?.length}
                      onChange={selectedNotifications?.length === filteredNotifications?.length ? handleDeselectAll : handleSelectAll}
                      className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-muted-foreground">
                      Select all {filteredNotifications?.length} notifications
                    </span>
                  </div>
                  
                  {selectedNotifications?.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleDeselectAll}
                    >
                      Clear selection
                    </Button>
                  )}
                </div>
              )}

              {/* Notification Cards */}
              {filteredNotifications?.map((notification) => (
                <NotificationCard
                  key={notification?.id}
                  notification={notification}
                  isSelected={selectedNotifications?.includes(notification?.id)}
                  onSelect={handleSelectNotification}
                  onMarkAsRead={handleMarkAsRead}
                  onArchive={handleArchive}
                  onDelete={handleDelete}
                  showCheckbox={showBulkActions || selectedNotifications?.length > 0}
                />
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredNotifications?.length === 0 && (
            <EmptyState
              type={getEmptyStateType()}
              onRefresh={handleRefresh}
              onClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          )}

          {/* Load More Button */}
          {!isLoading && filteredNotifications?.length > 0 && filteredNotifications?.length >= 10 && (
            <div className="flex justify-center mt-8">
              <Button
                variant="outline"
                onClick={() => console.log('Load more notifications')}
                iconName="ChevronDown"
                iconPosition="right"
              >
                Load more notifications
              </Button>
            </div>
          )}
        </div>

        {/* Bulk Actions */}
        <BulkActions
          selectedNotifications={selectedNotifications}
          totalNotifications={filteredNotifications?.length}
          onSelectAll={handleSelectAll}
          onDeselectAll={handleDeselectAll}
          onBulkMarkAsRead={handleBulkMarkAsRead}
          onBulkArchive={handleBulkArchive}
          onBulkDelete={handleBulkDelete}
          isVisible={showBulkActions}
        />
      </div>
    </>
  );
};

export default NotificationsCenter;