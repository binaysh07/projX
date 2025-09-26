import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, subtitle, icon, color = 'primary', trend, isAnimated = false }) => {
  const colorClasses = {
    primary: 'text-primary bg-primary/10',
    success: 'text-success bg-success/10',
    warning: 'text-warning bg-warning/10',
    secondary: 'text-secondary bg-secondary/10',
    accent: 'text-accent bg-accent/10'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card border border-border rounded-lg p-6 shadow-card hover:shadow-modal transition-all duration-200"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClasses?.[color]}`}>
          <Icon name={icon} size={24} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 text-sm ${
            trend?.direction === 'up' ? 'text-success' : 'text-destructive'
          }`}>
            <Icon 
              name={trend?.direction === 'up' ? 'TrendingUp' : 'TrendingDown'} 
              size={16} 
            />
            <span>{trend?.value}</span>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <motion.div
          initial={isAnimated ? { scale: 0.8 } : {}}
          animate={isAnimated ? { scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="text-2xl font-bold text-foreground"
        >
          {value}
        </motion.div>
        {subtitle && (
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
};

export default MetricsCard;