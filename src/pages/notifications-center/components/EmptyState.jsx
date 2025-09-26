import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ 
  type = 'no-notifications', 
  onRefresh,
  onClearFilters,
  hasActiveFilters = false 
}) => {
  const getEmptyStateContent = () => {
    switch (type) {
      case 'no-notifications':
        return {
          icon: 'Bell',
          title: 'No notifications yet',
          description: `You're all caught up! New notifications will appear here when you receive task assignments, coin earnings, forum replies, and other platform updates.`,
          action: {
            label: 'Refresh',
            onClick: onRefresh,
            icon: 'RefreshCw'
          }
        };
      
      case 'no-results':
        return {
          icon: 'Search',
          title: 'No notifications found',
          description: 'No notifications match your current filters. Try adjusting your search criteria or clearing filters to see more results.',
          action: {
            label: 'Clear filters',
            onClick: onClearFilters,
            icon: 'X'
          }
        };
      
      case 'all-read':
        return {
          icon: 'CheckCircle',
          title: 'All caught up!',
          description: 'You have no unread notifications. Great job staying on top of your platform activity!',
          action: {
            label: 'View all notifications',
            onClick: onClearFilters,
            icon: 'Eye'
          }
        };
      
      default:
        return {
          icon: 'Bell',
          title: 'No notifications',
          description: 'There are no notifications to display at this time.',
          action: null
        };
    }
  };

  const content = getEmptyStateContent();

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name={content?.icon} size={32} className="text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-3">
        {content?.title}
      </h3>
      <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
        {content?.description}
      </p>
      {content?.action && (
        <Button
          variant="outline"
          onClick={content?.action?.onClick}
          iconName={content?.action?.icon}
          iconPosition="left"
        >
          {content?.action?.label}
        </Button>
      )}
      {type === 'no-notifications' && (
        <div className="mt-8 p-4 bg-muted/50 rounded-lg max-w-md">
          <h4 className="text-sm font-medium text-foreground mb-2">
            What notifications will I receive?
          </h4>
          <ul className="text-xs text-muted-foreground space-y-1 text-left">
            <li>• Task assignments and updates</li>
            <li>• Coin earnings and payments</li>
            <li>• Forum replies and mentions</li>
            <li>• Campaign updates and milestones</li>
            <li>• System announcements</li>
            <li>• Achievement unlocks</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default EmptyState;