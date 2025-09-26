import React from 'react';
import TaskCard from './TaskCard';
import TaskCardSkeleton from './TaskCardSkeleton';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TaskGrid = ({ tasks, loading, onQuickApply }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 9 })?.map((_, index) => (
          <TaskCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (tasks?.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Search" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No tasks found
        </h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Try adjusting your filters or search terms to find more opportunities.
        </p>
        <Button
          variant="outline"
          onClick={() => window.location?.reload()}
          iconName="RefreshCw"
          iconPosition="left"
        >
          Refresh Results
        </Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks?.map((task) => (
        <TaskCard
          key={task?.id}
          task={task}
          onQuickApply={onQuickApply}
        />
      ))}
    </div>
  );
};

export default TaskGrid;