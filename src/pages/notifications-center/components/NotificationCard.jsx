import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationCard = ({ 
  notification, 
  isSelected, 
  onSelect, 
  onMarkAsRead, 
  onArchive, 
  onDelete,
  showCheckbox = false 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task':
        return 'ListTodo';
      case 'payment':
        return 'DollarSign';
      case 'forum':
        return 'MessageSquare';
      case 'campaign':
        return 'Target';
      case 'system':
        return 'Settings';
      case 'achievement':
        return 'Award';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'task':
        return 'text-primary bg-primary/10';
      case 'payment':
        return 'text-success bg-success/10';
      case 'forum':
        return 'text-secondary bg-secondary/10';
      case 'campaign':
        return 'text-accent bg-accent/10';
      case 'system':
        return 'text-muted-foreground bg-muted';
      case 'achievement':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const handleCardClick = () => {
    if (!notification?.isRead) {
      onMarkAsRead(notification?.id);
    }
    setIsExpanded(!isExpanded);
  };

  const handleActionClick = (e, action) => {
    e?.stopPropagation();
    action();
  };

  return (
    <div className={`bg-card border border-border rounded-lg transition-spring hover:shadow-card ${
      !notification?.isRead ? 'border-l-4 border-l-primary' : ''
    }`}>
      <div 
        className="p-4 cursor-pointer"
        onClick={handleCardClick}
      >
        <div className="flex items-start space-x-3">
          {showCheckbox && (
            <div className="flex items-center pt-1">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={(e) => {
                  e?.stopPropagation();
                  onSelect(notification?.id);
                }}
                className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
              />
            </div>
          )}
          
          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${getNotificationColor(notification?.type)}`}>
            <Icon name={getNotificationIcon(notification?.type)} size={18} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-medium ${
                !notification?.isRead ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {notification?.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">
                  {formatTimeAgo(notification?.timestamp)}
                </span>
                {!notification?.isRead && (
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                )}
              </div>
            </div>
            
            <p className={`text-sm mt-1 ${
              isExpanded ? '' : 'line-clamp-2'
            } ${!notification?.isRead ? 'text-foreground' : 'text-muted-foreground'}`}>
              {notification?.message}
            </p>
            
            {notification?.metadata && (
              <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                {notification?.metadata?.amount && (
                  <span className="flex items-center space-x-1">
                    <Icon name="Coins" size={12} />
                    <span>+{notification?.metadata?.amount} coins</span>
                  </span>
                )}
                {notification?.metadata?.sender && (
                  <span>From: {notification?.metadata?.sender}</span>
                )}
                {notification?.metadata?.category && (
                  <span className="px-2 py-1 bg-muted rounded-full">
                    {notification?.metadata?.category}
                  </span>
                )}
              </div>
            )}
          </div>
          
          <div className="flex-shrink-0">
            <Icon 
              name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
              size={16} 
              className="text-muted-foreground"
            />
          </div>
        </div>
        
        {isExpanded && notification?.fullContent && (
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-foreground whitespace-pre-line">
              {notification?.fullContent}
            </p>
            
            {notification?.actionUrl && (
              <div className="mt-4">
                <Link
                  to={notification?.actionUrl}
                  className="inline-flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-spring"
                  onClick={(e) => e?.stopPropagation()}
                >
                  <span>{notification?.actionText || 'View Details'}</span>
                  <Icon name="ExternalLink" size={14} />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
      {isExpanded && (
        <div className="px-4 pb-4 flex items-center justify-end space-x-2">
          {!notification?.isRead && (
            <Button
              variant="ghost"
              size="sm"
              iconName="Check"
              onClick={(e) => handleActionClick(e, () => onMarkAsRead(notification?.id))}
            >
              Mark as read
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            iconName="Archive"
            onClick={(e) => handleActionClick(e, () => onArchive(notification?.id))}
          >
            Archive
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Trash2"
            onClick={(e) => handleActionClick(e, () => onDelete(notification?.id))}
          >
            Delete
          </Button>
        </div>
      )}
    </div>
  );
};

export default NotificationCard;