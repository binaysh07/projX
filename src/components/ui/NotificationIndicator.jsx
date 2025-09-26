import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';

const NotificationIndicator = ({ unreadCount = 3 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const recentNotifications = [
    {
      id: 1,
      title: 'New task available',
      message: 'React component development task posted',
      time: '2 minutes ago',
      type: 'task',
      unread: true
    },
    {
      id: 2,
      title: 'Payment received',
      message: 'Your contribution has been rewarded',
      time: '1 hour ago',
      type: 'payment',
      unread: true
    },
    {
      id: 3,
      title: 'Task completed',
      message: 'Your submission was approved',
      time: '3 hours ago',
      type: 'success',
      unread: true
    },
    {
      id: 4,
      title: 'System update',
      message: 'Platform maintenance scheduled',
      time: '1 day ago',
      type: 'system',
      unread: false
    }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task':
        return 'ListTodo';
      case 'payment':
        return 'DollarSign';
      case 'success':
        return 'CheckCircle';
      case 'system':
        return 'Settings';
      default:
        return 'Bell';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'task':
        return 'text-primary';
      case 'payment':
        return 'text-success';
      case 'success':
        return 'text-success';
      case 'system':
        return 'text-secondary';
      default:
        return 'text-muted-foreground';
    }
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const markAsRead = (notificationId) => {
    console.log('Mark notification as read:', notificationId);
  };

  const markAllAsRead = () => {
    console.log('Mark all notifications as read');
    closeDropdown();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        closeDropdown();
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        closeDropdown();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="relative p-2 rounded-lg transition-spring hover-scale hover:bg-muted focus-ring"
        aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
        aria-expanded={isOpen}
      >
        <Icon name="Bell" size={20} className="text-muted-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-lg shadow-modal z-[1010]">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-popover-foreground">
                Notifications
              </h3>
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-primary hover:text-primary/80 transition-spring focus-ring rounded px-2 py-1"
                >
                  Mark all read
                </button>
              )}
            </div>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {recentNotifications?.length > 0 ? (
              <div className="py-2">
                {recentNotifications?.map((notification) => (
                  <div
                    key={notification?.id}
                    className={`px-4 py-3 hover:bg-muted transition-spring cursor-pointer ${
                      notification?.unread ? 'bg-primary/5' : ''
                    }`}
                    onClick={() => markAsRead(notification?.id)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`flex-shrink-0 ${getNotificationColor(notification?.type)}`}>
                        <Icon name={getNotificationIcon(notification?.type)} size={16} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className={`text-sm font-medium ${
                            notification?.unread ? 'text-popover-foreground' : 'text-muted-foreground'
                          }`}>
                            {notification?.title}
                          </p>
                          {notification?.unread && (
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {notification?.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification?.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No notifications yet</p>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-border">
            <Link
              to="/notifications-center"
              onClick={closeDropdown}
              className="block w-full text-center text-sm text-primary hover:text-primary/80 transition-spring focus-ring rounded px-3 py-2"
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationIndicator;