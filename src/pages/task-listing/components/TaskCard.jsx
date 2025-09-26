import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TaskCard = ({ task, onQuickApply }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner':
        return 'bg-success/10 text-success border-success/20';
      case 'intermediate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getSkillColor = (index) => {
    const colors = [
      'bg-primary/10 text-primary',
      'bg-secondary/10 text-secondary',
      'bg-accent/10 text-accent',
      'bg-success/10 text-success',
      'bg-warning/10 text-warning'
    ];
    return colors?.[index % colors?.length];
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-card transition-spring hover-scale group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <Link 
            to={`/task-detail/${task?.id}`}
            className="block group-hover:text-primary transition-spring"
          >
            <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
              {task?.title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
            {task?.description}
          </p>
        </div>
        <div className="flex-shrink-0 ml-4">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(task?.difficulty)}`}>
            {task?.difficulty}
          </span>
        </div>
      </div>
      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        {task?.skills?.slice(0, 4)?.map((skill, index) => (
          <span
            key={skill}
            className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getSkillColor(index)}`}
          >
            {skill}
          </span>
        ))}
        {task?.skills?.length > 4 && (
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground">
            +{task?.skills?.length - 4} more
          </span>
        )}
      </div>
      {/* Reward and Stats */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Coins" size={16} className="text-accent" />
            <span className="text-sm font-semibold text-foreground">
              {task?.reward?.toLocaleString()} PXC
            </span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {task?.estimatedTime}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Users" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {task?.applicants} applicants
          </span>
        </div>
      </div>
      {/* Maintainer Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Image
            src={task?.maintainer?.avatar}
            alt={task?.maintainer?.name}
            className="w-6 h-6 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {task?.maintainer?.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {task?.maintainer?.organization}
            </p>
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Posted {formatTimeAgo(task?.postedDate)}
        </div>
      </div>
      {/* Deadline */}
      {task?.deadline && (
        <div className="flex items-center space-x-1 mb-4">
          <Icon name="Calendar" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Deadline: {new Date(task.deadline)?.toLocaleDateString()}
          </span>
        </div>
      )}
      {/* Actions */}
      <div className="flex items-center space-x-3">
        <Button
          variant="default"
          size="sm"
          onClick={() => onQuickApply(task?.id)}
          iconName="Send"
          iconPosition="left"
          className="flex-1"
        >
          Quick Apply
        </Button>
        <Link to={`/task-detail/${task?.id}`}>
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
          >
            View Details
          </Button>
        </Link>
        <Button
          variant="ghost"
          size="sm"
          iconName="Bookmark"
          className="text-muted-foreground hover:text-foreground"
        />
      </div>
    </div>
  );
};

export default TaskCard;