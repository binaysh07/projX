import React from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TaskSubmissions = () => {
  const submissions = [
    {
      id: 1,
      title: 'React Dashboard Component',
      taskType: 'Frontend Development',
      submittedAt: new Date(Date.now() - 1800000),
      status: 'approved',
      reward: 250,
      difficulty: 'Intermediate',
      feedback: 'Excellent implementation with clean code structure'
    },
    {
      id: 2,
      title: 'API Integration Module',
      taskType: 'Backend Development',
      submittedAt: new Date(Date.now() - 3600000),
      status: 'pending',
      reward: 400,
      difficulty: 'Advanced',
      feedback: null
    },
    {
      id: 3,
      title: 'Database Schema Design',
      taskType: 'Database Design',
      submittedAt: new Date(Date.now() - 7200000),
      status: 'under_review',
      reward: 300,
      difficulty: 'Intermediate',
      feedback: null
    },
    {
      id: 4,
      title: 'Mobile UI Components',
      taskType: 'Mobile Development',
      submittedAt: new Date(Date.now() - 86400000),
      status: 'rejected',
      reward: 0,
      difficulty: 'Beginner',
      feedback: 'Please review responsive design guidelines and resubmit'
    }
  ];

  const getStatusConfig = (status) => {
    const configs = {
      approved: {
        label: 'Approved',
        icon: 'CheckCircle',
        color: 'text-success',
        bgColor: 'bg-success/10'
      },
      pending: {
        label: 'Pending',
        icon: 'Clock',
        color: 'text-warning',
        bgColor: 'bg-warning/10'
      },
      under_review: {
        label: 'Under Review',
        icon: 'Eye',
        color: 'text-secondary',
        bgColor: 'bg-secondary/10'
      },
      rejected: {
        label: 'Rejected',
        icon: 'XCircle',
        color: 'text-destructive',
        bgColor: 'bg-destructive/10'
      }
    };
    return configs?.[status] || configs?.pending;
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Beginner': 'text-success bg-success/10',
      'Intermediate': 'text-warning bg-warning/10',
      'Advanced': 'text-destructive bg-destructive/10'
    };
    return colors?.[difficulty] || 'text-muted-foreground bg-muted';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Recent Submissions</h2>
          <Button variant="ghost" iconName="ExternalLink" iconPosition="right">
            View All
          </Button>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {submissions?.map((submission, index) => {
            const statusConfig = getStatusConfig(submission?.status);
            
            return (
              <motion.div
                key={submission?.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-sm font-medium text-foreground">
                        {submission?.title}
                      </h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(submission?.difficulty)}`}>
                        {submission?.difficulty}
                      </span>
                    </div>
                    
                    <p className="text-xs text-muted-foreground mb-2">
                      {submission?.taskType} • Submitted {formatTimeAgo(submission?.submittedAt)}
                    </p>
                    
                    {submission?.feedback && (
                      <div className="bg-muted/50 rounded-md p-3 mb-3">
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium">Feedback:</span> {submission?.feedback}
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig?.color} ${statusConfig?.bgColor}`}>
                        <Icon name={statusConfig?.icon} size={12} />
                        <span>{statusConfig?.label}</span>
                      </div>
                      
                      {submission?.reward > 0 && (
                        <div className="flex items-center space-x-1 text-xs font-medium text-accent">
                          <Icon name="Coins" size={12} />
                          <span>{submission?.reward} ProjX</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="ml-4">
                    <Button variant="ghost" iconName="MoreVertical" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {submissions?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="FileText" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No submissions yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Start working on tasks to see your submissions here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskSubmissions;