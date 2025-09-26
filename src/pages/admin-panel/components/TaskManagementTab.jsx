import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const TaskManagementTab = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const taskSubmissions = [
    {
      id: 'TSK-001',
      title: 'React Component Library',
      contributor: {
        name: 'Alex Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        email: 'alex.johnson@example.com'
      },
      submittedAt: '2025-01-24 14:30:00',
      status: 'pending',
      difficulty: 'intermediate',
      reward: 150,
      reviewNotes: '',
      codeQuality: 85,
      testsPassed: 12,
      totalTests: 15
    },
    {
      id: 'TSK-002',
      title: 'API Integration Module',
      contributor: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        email: 'sarah.chen@example.com'
      },
      submittedAt: '2025-01-24 12:15:00',
      status: 'under_review',
      difficulty: 'advanced',
      reward: 250,
      reviewNotes: 'Good implementation, minor optimization needed',
      codeQuality: 92,
      testsPassed: 18,
      totalTests: 20
    },
    {
      id: 'TSK-003',
      title: 'Database Schema Design',
      contributor: {
        name: 'Michael Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        email: 'michael.rodriguez@example.com'
      },
      submittedAt: '2025-01-24 09:45:00',
      status: 'approved',
      difficulty: 'expert',
      reward: 400,
      reviewNotes: 'Excellent work, meets all requirements',
      codeQuality: 96,
      testsPassed: 25,
      totalTests: 25
    },
    {
      id: 'TSK-004',
      title: 'UI Component Testing',
      contributor: {
        name: 'Emily Davis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        email: 'emily.davis@example.com'
      },
      submittedAt: '2025-01-24 08:20:00',
      status: 'rejected',
      difficulty: 'beginner',
      reward: 75,
      reviewNotes: 'Incomplete test coverage, needs revision',
      codeQuality: 65,
      testsPassed: 8,
      totalTests: 15
    },
    {
      id: 'TSK-005',
      title: 'Performance Optimization',
      contributor: {
        name: 'David Kim',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
        email: 'david.kim@example.com'
      },
      submittedAt: '2025-01-23 16:30:00',
      status: 'pending',
      difficulty: 'advanced',
      reward: 300,
      reviewNotes: '',
      codeQuality: 88,
      testsPassed: 22,
      totalTests: 24
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending Review' },
    { value: 'under_review', label: 'Under Review' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Clock' },
      under_review: { color: 'bg-secondary/10 text-secondary border-secondary/20', icon: 'Eye' },
      approved: { color: 'bg-success/10 text-success border-success/20', icon: 'CheckCircle' },
      rejected: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'XCircle' }
    };

    const config = statusConfig?.[status] || statusConfig?.pending;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status?.replace('_', ' ')}</span>
      </span>
    );
  };

  const getDifficultyBadge = (difficulty) => {
    const difficultyConfig = {
      beginner: { color: 'bg-green-100 text-green-800 border-green-200' },
      intermediate: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
      advanced: { color: 'bg-orange-100 text-orange-800 border-orange-200' },
      expert: { color: 'bg-red-100 text-red-800 border-red-200' }
    };

    const config = difficultyConfig?.[difficulty] || difficultyConfig?.beginner;
    
    return (
      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        {difficulty?.charAt(0)?.toUpperCase() + difficulty?.slice(1)}
      </span>
    );
  };

  const filteredTasks = taskSubmissions?.filter(task => {
    const matchesSearch = task?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         task?.contributor?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         task?.id?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesStatus = statusFilter === 'all' || task?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTasks?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTasks = filteredTasks?.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectTask = (taskId) => {
    setSelectedTasks(prev => 
      prev?.includes(taskId) 
        ? prev?.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTasks?.length === paginatedTasks?.length) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(paginatedTasks?.map(task => task?.id));
    }
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk ${action} for tasks:`, selectedTasks);
    setSelectedTasks([]);
  };

  const handleTaskAction = (taskId, action) => {
    console.log(`${action} task:`, taskId);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Task Management</h2>
          <p className="text-sm text-muted-foreground">Review and manage task submissions</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export
          </Button>
          <Button variant="default" iconName="Plus" iconPosition="left">
            Create Task
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by task title, contributor, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
            placeholder="Filter by status"
          />
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedTasks?.length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-sm text-foreground">
              {selectedTasks?.length} task{selectedTasks?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('approve')}
              >
                Bulk Approve
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleBulkAction('reject')}
              >
                Bulk Reject
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Tasks Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="w-12 p-4">
                  <Checkbox
                    checked={selectedTasks?.length === paginatedTasks?.length && paginatedTasks?.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Task</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Contributor</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Quality</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Reward</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Submitted</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedTasks?.map((task) => (
                <tr key={task?.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <Checkbox
                      checked={selectedTasks?.includes(task?.id)}
                      onChange={() => handleSelectTask(task?.id)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="font-medium text-foreground">{task?.title}</div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-muted-foreground">{task?.id}</span>
                        {getDifficultyBadge(task?.difficulty)}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <Image
                        src={task?.contributor?.avatar}
                        alt={task?.contributor?.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {task?.contributor?.name}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {task?.contributor?.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(task?.status)}
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="text-sm font-medium text-foreground">
                          {task?.codeQuality}%
                        </div>
                        <div className="w-16 bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${task?.codeQuality}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {task?.testsPassed}/{task?.totalTests} tests passed
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium text-foreground">
                      {task?.reward} PXC
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-muted-foreground">
                      {formatDate(task?.submittedAt)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => handleTaskAction(task?.id, 'view')}
                      />
                      {task?.status === 'pending' && (
                        <>
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="Check"
                            onClick={() => handleTaskAction(task?.id, 'approve')}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            iconName="X"
                            onClick={() => handleTaskAction(task?.id, 'reject')}
                          />
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <div className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredTasks?.length)} of {filteredTasks?.length} results
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronLeft"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              />
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                iconName="ChevronRight"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskManagementTab;