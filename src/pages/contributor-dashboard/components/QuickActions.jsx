import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = () => {
  const actions = [
    {
      id: 1,
      title: 'Browse Tasks',
      description: 'Find new opportunities to earn coins',
      icon: 'Search',
      link: '/task-listing',
      variant: 'default',
      color: 'primary'
    },
    {
      id: 2,
      title: 'Check Notifications',
      description: 'View updates and announcements',
      icon: 'Bell',
      link: '/notifications-center',
      variant: 'outline',
      color: 'secondary',
      badge: 3
    },
    {
      id: 3,
      title: 'Update Profile',
      description: 'Manage your account settings',
      icon: 'User',
      link: '/profile-settings',
      variant: 'secondary',
      color: 'accent'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Quick Actions</h2>
      </div>
      <div className="p-6 space-y-4">
        {actions?.map((action, index) => (
          <motion.div
            key={action?.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Link to={action?.link} className="block">
              <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-all duration-200 hover:border-primary/20 group">
                <div className="flex items-center space-x-4">
                  <div className="p-2 rounded-lg bg-muted group-hover:bg-primary/10 transition-colors">
                    <Icon name={action?.icon} size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {action?.title}
                      </h3>
                      {action?.badge && (
                        <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full px-2 py-0.5">
                          {action?.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {action?.description}
                    </p>
                  </div>
                </div>
                <Icon name="ChevronRight" size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Link>
          </motion.div>
        ))}
        
        <div className="pt-4 border-t border-border">
          <Button 
            variant="outline" 
            fullWidth 
            iconName="Plus" 
            iconPosition="left"
            className="justify-center"
          >
            Explore More Features
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;