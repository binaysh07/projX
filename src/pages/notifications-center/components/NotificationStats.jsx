import React from 'react';
import Icon from '../../../components/AppIcon';

const NotificationStats = ({ stats, className = '' }) => {
  const statItems = [
    {
      label: 'Total',
      value: stats?.total || 0,
      icon: 'Bell',
      color: 'text-muted-foreground'
    },
    {
      label: 'Unread',
      value: stats?.unread || 0,
      icon: 'AlertCircle',
      color: 'text-primary'
    },
    {
      label: 'Today',
      value: stats?.today || 0,
      icon: 'Calendar',
      color: 'text-secondary'
    },
    {
      label: 'This Week',
      value: stats?.thisWeek || 0,
      icon: 'TrendingUp',
      color: 'text-success'
    }
  ];

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
      {statItems?.map((item) => (
        <div key={item?.label} className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{item?.label}</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {item?.value?.toLocaleString()}
              </p>
            </div>
            <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${item?.color}`}>
              <Icon name={item?.icon} size={20} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationStats;