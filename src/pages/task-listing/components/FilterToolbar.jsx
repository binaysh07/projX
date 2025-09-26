import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ filters, onFiltersChange, taskCount, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const difficultyOptions = [
    { value: '', label: 'All Difficulties' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const technologyOptions = [
    { value: '', label: 'All Technologies' },
    { value: 'react', label: 'React' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'python', label: 'Python' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'vue', label: 'Vue.js' },
    { value: 'angular', label: 'Angular' },
    { value: 'go', label: 'Go' },
    { value: 'rust', label: 'Rust' },
    { value: 'java', label: 'Java' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'reward-high', label: 'Highest Reward' },
    { value: 'reward-low', label: 'Lowest Reward' },
    { value: 'difficulty-easy', label: 'Easiest First' },
    { value: 'difficulty-hard', label: 'Hardest First' },
    { value: 'deadline', label: 'Deadline Soon' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const handleRewardRangeChange = (type, value) => {
    onFiltersChange({
      ...filters,
      rewardRange: {
        ...filters?.rewardRange,
        [type]: parseInt(value) || 0
      }
    });
  };

  const hasActiveFilters = () => {
    return filters?.search || 
           filters?.difficulty || 
           filters?.technology || 
           filters?.rewardRange?.min > 0 || 
           filters?.rewardRange?.max < 10000;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Mobile Filter Toggle */}
      <div className="md:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
          fullWidth
        >
          Filters {hasActiveFilters() && `(${Object.values(filters)?.filter(Boolean)?.length})`}
        </Button>
      </div>
      {/* Filter Content */}
      <div className={`space-y-4 ${!isExpanded ? 'hidden md:block' : ''}`}>
        {/* Search and Sort Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              type="search"
              placeholder="Search tasks by title, description, or skills..."
              value={filters?.search}
              onChange={(e) => handleFilterChange('search', e?.target?.value)}
              className="w-full"
            />
          </div>
          <Select
            options={sortOptions}
            value={filters?.sort}
            onChange={(value) => handleFilterChange('sort', value)}
            placeholder="Sort by..."
          />
        </div>

        {/* Filter Options Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            options={difficultyOptions}
            value={filters?.difficulty}
            onChange={(value) => handleFilterChange('difficulty', value)}
            placeholder="Difficulty"
          />
          
          <Select
            options={technologyOptions}
            value={filters?.technology}
            onChange={(value) => handleFilterChange('technology', value)}
            placeholder="Technology"
            searchable
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Min Reward (PXC)</label>
            <Input
              type="number"
              placeholder="0"
              value={filters?.rewardRange?.min || ''}
              onChange={(e) => handleRewardRangeChange('min', e?.target?.value)}
              min="0"
              max="10000"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Max Reward (PXC)</label>
            <Input
              type="number"
              placeholder="10000"
              value={filters?.rewardRange?.max === 10000 ? '' : filters?.rewardRange?.max}
              onChange={(e) => handleRewardRangeChange('max', e?.target?.value)}
              min="0"
              max="10000"
            />
          </div>
        </div>

        {/* Results and Clear Filters */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Search" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {taskCount?.toLocaleString()} tasks found
            </span>
          </div>
          
          {hasActiveFilters() && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterToolbar;