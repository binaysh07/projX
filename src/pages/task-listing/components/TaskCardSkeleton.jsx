import React from 'react';

const TaskCardSkeleton = () => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 animate-pulse">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="h-6 bg-muted rounded mb-2"></div>
          <div className="h-4 bg-muted rounded mb-1"></div>
          <div className="h-4 bg-muted rounded w-3/4 mb-3"></div>
        </div>
        <div className="w-16 h-6 bg-muted rounded-full ml-4"></div>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="h-6 w-16 bg-muted rounded"></div>
        <div className="h-6 w-20 bg-muted rounded"></div>
        <div className="h-6 w-14 bg-muted rounded"></div>
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="h-4 w-20 bg-muted rounded"></div>
          <div className="h-4 w-16 bg-muted rounded"></div>
        </div>
        <div className="h-4 w-24 bg-muted rounded"></div>
      </div>

      {/* Maintainer */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-muted rounded-full"></div>
          <div className="space-y-1">
            <div className="h-3 w-20 bg-muted rounded"></div>
            <div className="h-3 w-16 bg-muted rounded"></div>
          </div>
        </div>
        <div className="h-3 w-16 bg-muted rounded"></div>
      </div>

      {/* Actions */}
      <div className="flex items-center space-x-3">
        <div className="h-8 flex-1 bg-muted rounded"></div>
        <div className="h-8 w-24 bg-muted rounded"></div>
        <div className="h-8 w-8 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export default TaskCardSkeleton;