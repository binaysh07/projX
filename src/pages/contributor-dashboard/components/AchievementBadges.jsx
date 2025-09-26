import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const AchievementBadges = () => {
  const achievements = [
    {
      id: 1,
      title: 'First Contribution',
      description: 'Completed your first task',
      icon: 'Award',
      color: 'success',
      earned: true,
      earnedAt: new Date(Date.now() - 2592000000), // 30 days ago
      rarity: 'Common'
    },
    {
      id: 2,
      title: 'Code Master',
      description: 'Submitted 10 high-quality solutions',
      icon: 'Code',
      color: 'primary',
      earned: true,
      earnedAt: new Date(Date.now() - 1296000000), // 15 days ago
      rarity: 'Rare'
    },
    {
      id: 3,
      title: 'Community Helper',
      description: 'Helped 25 developers in Q&A forum',
      icon: 'Users',
      color: 'secondary',
      earned: true,
      earnedAt: new Date(Date.now() - 604800000), // 7 days ago
      rarity: 'Uncommon'
    },
    {
      id: 4,
      title: 'Speed Demon',
      description: 'Complete 5 tasks in a single day',
      icon: 'Zap',
      color: 'warning',
      earned: false,
      progress: 3,
      total: 5,
      rarity: 'Epic'
    },
    {
      id: 5,
      title: 'Perfectionist',
      description: 'Achieve 100% approval rate on 20 tasks',
      icon: 'Target',
      color: 'accent',
      earned: false,
      progress: 12,
      total: 20,
      rarity: 'Legendary'
    }
  ];

  const getColorClasses = (color, earned) => {
    const opacity = earned ? '' : '/30';
    const classes = {
      success: `text-success bg-success${opacity}/10 border-success${opacity}`,
      primary: `text-primary bg-primary${opacity}/10 border-primary${opacity}`,
      secondary: `text-secondary bg-secondary${opacity}/10 border-secondary${opacity}`,
      warning: `text-warning bg-warning${opacity}/10 border-warning${opacity}`,
      accent: `text-accent bg-accent${opacity}/10 border-accent${opacity}`
    };
    return classes?.[color] || `text-muted-foreground bg-muted border-border`;
  };

  const getRarityColor = (rarity) => {
    const colors = {
      'Common': 'text-muted-foreground',
      'Uncommon': 'text-success',
      'Rare': 'text-secondary',
      'Epic': 'text-warning',
      'Legendary': 'text-accent'
    };
    return colors?.[rarity] || 'text-muted-foreground';
  };

  const formatEarnedDate = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / 86400000);
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 30) return `${days} days ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Achievements</h2>
          <div className="text-sm text-muted-foreground">
            {achievements?.filter(a => a?.earned)?.length} of {achievements?.length} earned
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
          {achievements?.map((achievement, index) => (
            <motion.div
              key={achievement?.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className={`relative border rounded-lg p-4 transition-all duration-200 hover:shadow-md ${
                getColorClasses(achievement?.color, achievement?.earned)
              } ${achievement?.earned ? 'hover:scale-105' : ''}`}
            >
              {/* Mandala accent for earned achievements */}
              {achievement?.earned && (
                <div className="absolute top-2 right-2 opacity-10">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="12" r="2"/>
                    <circle cx="12" cy="6" r="1"/>
                    <circle cx="12" cy="18" r="1"/>
                    <circle cx="6" cy="12" r="1"/>
                    <circle cx="18" cy="12" r="1"/>
                    <circle cx="8.5" cy="8.5" r="0.5"/>
                    <circle cx="15.5" cy="15.5" r="0.5"/>
                    <circle cx="15.5" cy="8.5" r="0.5"/>
                    <circle cx="8.5" cy="15.5" r="0.5"/>
                  </svg>
                </div>
              )}
              
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${achievement?.earned ? '' : 'opacity-50'}`}>
                  <Icon name={achievement?.icon} size={20} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-sm font-medium ${achievement?.earned ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {achievement?.title}
                    </h3>
                    <span className={`text-xs font-medium ${getRarityColor(achievement?.rarity)}`}>
                      {achievement?.rarity}
                    </span>
                  </div>
                  
                  <p className={`text-xs mb-2 ${achievement?.earned ? 'text-muted-foreground' : 'text-muted-foreground/70'}`}>
                    {achievement?.description}
                  </p>
                  
                  {achievement?.earned ? (
                    <div className="flex items-center space-x-1">
                      <Icon name="CheckCircle" size={12} className="text-success" />
                      <span className="text-xs text-success font-medium">
                        Earned {formatEarnedDate(achievement?.earnedAt)}
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-muted-foreground">
                          {achievement?.progress}/{achievement?.total}
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5">
                        <div 
                          className="bg-current h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${(achievement?.progress / achievement?.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 text-center">
          <button className="text-sm text-primary hover:text-primary/80 transition-colors font-medium">
            View All Achievements
          </button>
        </div>
      </div>
    </div>
  );
};

export default AchievementBadges;