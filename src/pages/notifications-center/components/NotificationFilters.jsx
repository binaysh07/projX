import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const NotificationFilters = ({ 
  filters, 
  onFiltersChange, 
  notificationCounts,
  onClearFilters 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'task', label: 'Tasks' },
    { value: 'payment', label: 'Payments' },
    { value: 'forum', label: 'Forum Activity' },
    { value: 'campaign', label: 'Campaigns' },
    { value: 'system', label: 'System Updates' },
    { value: 'achievement', label: 'Achievements' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'unread', label: 'Unread Only' },
    { value: 'read', label: 'Read Only' }
  ];

  const dateRangeOptions = [
    { value: 'all', label: 'All Time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const getCategoryCount = (category) => {
    return notificationCounts?.[category] || 0;
  };

  const hasActiveFilters = () => {
    return filters?.category !== 'all' || 
           filters?.status !== 'all' || 
           filters?.dateRange !== 'all' ||
           filters?.search;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-foreground">Notifications</h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <span>{notificationCounts?.total || 0} total</span>
            {notificationCounts?.unread > 0 && (
              <>
                <span>•</span>
                <span className="text-primary font-medium">
                  {notificationCounts?.unread} unread
                </span>
              </>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClearFilters}
            >
              Clear filters
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Less filters' : 'More filters'}
          </Button>
        </div>
      </div>
      {/* Quick Category Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categoryOptions?.slice(0, 6)?.map((option) => {
          const count = getCategoryCount(option?.value);
          const isActive = filters?.category === option?.value;
          
          return (
            <button
              key={option?.value}
              onClick={() => handleFilterChange('category', option?.value)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-spring hover-scale focus-ring ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <span>{option?.label}</span>
              {count > 0 && option?.value !== 'all' && (
                <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                  isActive 
                    ? 'bg-primary-foreground/20 text-primary-foreground' 
                    : 'bg-background text-muted-foreground'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {/* Search Bar */}
      <div className="relative mb-4">
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        <input
          type="text"
          placeholder="Search notifications..."
          value={filters?.search || ''}
          onChange={(e) => handleFilterChange('search', e?.target?.value)}
          className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-spring"
        />
        {filters?.search && (
          <button
            onClick={() => handleFilterChange('search', '')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-spring"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
      {/* Advanced Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
          <Select
            label="Status"
            options={statusOptions}
            value={filters?.status}
            onChange={(value) => handleFilterChange('status', value)}
            className="w-full"
          />
          
          <Select
            label="Date Range"
            options={dateRangeOptions}
            value={filters?.dateRange}
            onChange={(value) => handleFilterChange('dateRange', value)}
            className="w-full"
          />
          
          <div className="flex items-end">
            <Button
              variant="outline"
              size="default"
              iconName="RefreshCw"
              onClick={() => window.location?.reload()}
              fullWidth
            >
              Refresh
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationFilters;