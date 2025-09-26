import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';

const ProgressTracking = () => {
  const currentMonth = new Date()?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  
  const monthlyGoals = {
    earningsGoal: 2000,
    currentEarnings: 1450,
    tasksGoal: 15,
    currentTasks: 11,
    respectGoal: 500,
    currentRespect: 380
  };

  const streak = {
    current: 7,
    best: 12,
    lastActive: new Date()
  };

  const weeklyActivity = [
    { day: 'Mon', tasks: 2, coins: 150 },
    { day: 'Tue', tasks: 1, coins: 100 },
    { day: 'Wed', tasks: 3, coins: 250 },
    { day: 'Thu', tasks: 0, coins: 0 },
    { day: 'Fri', tasks: 2, coins: 180 },
    { day: 'Sat', tasks: 1, coins: 120 },
    { day: 'Sun', tasks: 2, coins: 200 }
  ];

  const getProgressPercentage = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'text-success bg-success';
    if (percentage >= 60) return 'text-warning bg-warning';
    return 'text-primary bg-primary';
  };

  const maxWeeklyTasks = Math.max(...weeklyActivity?.map(day => day?.tasks));

  return (
    <div className="space-y-6">
      {/* Monthly Goals */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Monthly Goals</h2>
            <span className="text-sm text-muted-foreground">{currentMonth}</span>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Earnings Goal */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Coins" size={16} className="text-accent" />
                <span className="text-sm font-medium text-foreground">Earnings Goal</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {monthlyGoals?.currentEarnings} / {monthlyGoals?.earningsGoal} ProjX
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div 
                className="bg-accent h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage(monthlyGoals?.currentEarnings, monthlyGoals?.earningsGoal)}%` }}
                transition={{ duration: 1, delay: 0.2 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {monthlyGoals?.earningsGoal - monthlyGoals?.currentEarnings} ProjX remaining
            </p>
          </div>

          {/* Tasks Goal */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="CheckSquare" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">Tasks Completed</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {monthlyGoals?.currentTasks} / {monthlyGoals?.tasksGoal}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div 
                className="bg-primary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage(monthlyGoals?.currentTasks, monthlyGoals?.tasksGoal)}%` }}
                transition={{ duration: 1, delay: 0.4 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {monthlyGoals?.tasksGoal - monthlyGoals?.currentTasks} tasks to go
            </p>
          </div>

          {/* Respect Goal */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Heart" size={16} className="text-secondary" />
                <span className="text-sm font-medium text-foreground">Respect Points</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {monthlyGoals?.currentRespect} / {monthlyGoals?.respectGoal}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div 
                className="bg-secondary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getProgressPercentage(monthlyGoals?.currentRespect, monthlyGoals?.respectGoal)}%` }}
                transition={{ duration: 1, delay: 0.6 }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {monthlyGoals?.respectGoal - monthlyGoals?.currentRespect} points needed
            </p>
          </div>
        </div>
      </div>
      {/* Contribution Streak */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Contribution Streak</h2>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{streak?.current}</div>
              <div className="text-xs text-muted-foreground">Current Streak</div>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Flame" size={24} className="text-warning" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">{streak?.best}</div>
              <div className="text-xs text-muted-foreground">Best Streak</div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-warning/20 to-primary/20 rounded-lg p-4 text-center">
            <p className="text-sm font-medium text-foreground mb-1">
              🔥 You're on fire! Keep it up!
            </p>
            <p className="text-xs text-muted-foreground">
              Complete a task today to maintain your streak
            </p>
          </div>
        </div>
      </div>
      {/* Weekly Activity */}
      <div className="bg-card border border-border rounded-lg shadow-card">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">This Week's Activity</h2>
        </div>
        
        <div className="p-6">
          <div className="flex items-end justify-between space-x-2 h-32 mb-4">
            {weeklyActivity?.map((day, index) => (
              <div key={day?.day} className="flex-1 flex flex-col items-center">
                <motion.div
                  className="w-full bg-primary/20 rounded-t-md relative"
                  style={{ height: `${(day?.tasks / maxWeeklyTasks) * 80}px` }}
                  initial={{ height: 0 }}
                  animate={{ height: `${(day?.tasks / maxWeeklyTasks) * 80}px` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="absolute inset-0 bg-primary rounded-t-md opacity-80" />
                  {day?.tasks > 0 && (
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-foreground">
                      {day?.tasks}
                    </div>
                  )}
                </motion.div>
                <div className="text-xs text-muted-foreground mt-2">{day?.day}</div>
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-foreground">
                {weeklyActivity?.reduce((sum, day) => sum + day?.tasks, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Tasks This Week</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">
                {weeklyActivity?.reduce((sum, day) => sum + day?.coins, 0)}
              </div>
              <div className="text-xs text-muted-foreground">Coins Earned</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracking;