import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const UserManagementTab = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const users = [
    {
      id: 'USR-001',
      name: 'Alex Johnson',
      email: 'alex.johnson@example.com',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      role: 'contributor',
      status: 'active',
      joinedDate: '2025-01-15',
      lastActive: '2025-01-24 15:30:00',
      respectPoints: 1250,
      coinBalance: 450,
      tasksCompleted: 12,
      kycStatus: 'verified',
      location: 'Kathmandu, Nepal',
      githubUsername: 'alexjohnson'
    },
    {
      id: 'USR-002',
      name: 'Sarah Chen',
      email: 'sarah.chen@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      role: 'contributor',
      status: 'active',
      joinedDate: '2025-01-10',
      lastActive: '2025-01-24 14:20:00',
      respectPoints: 2100,
      coinBalance: 750,
      tasksCompleted: 18,
      kycStatus: 'verified',
      location: 'Pokhara, Nepal',
      githubUsername: 'sarahchen'
    },
    {
      id: 'USR-003',
      name: 'Michael Rodriguez',
      email: 'michael.rodriguez@example.com',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      role: 'maintainer',
      status: 'active',
      joinedDate: '2025-01-05',
      lastActive: '2025-01-24 16:45:00',
      respectPoints: 3500,
      coinBalance: 1200,
      tasksCompleted: 25,
      kycStatus: 'verified',
      location: 'Lalitpur, Nepal',
      githubUsername: 'michaelrodriguez'
    },
    {
      id: 'USR-004',
      name: 'Emily Davis',
      email: 'emily.davis@example.com',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      role: 'contributor',
      status: 'suspended',
      joinedDate: '2025-01-20',
      lastActive: '2025-01-23 10:15:00',
      respectPoints: 150,
      coinBalance: 25,
      tasksCompleted: 2,
      kycStatus: 'pending',
      location: 'Bhaktapur, Nepal',
      githubUsername: 'emilydavis'
    },
    {
      id: 'USR-005',
      name: 'David Kim',
      email: 'david.kim@example.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      role: 'admin',
      status: 'active',
      joinedDate: '2024-12-01',
      lastActive: '2025-01-24 17:00:00',
      respectPoints: 5000,
      coinBalance: 2000,
      tasksCompleted: 45,
      kycStatus: 'verified',
      location: 'Kathmandu, Nepal',
      githubUsername: 'davidkim'
    }
  ];

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'contributor', label: 'Contributors' },
    { value: 'maintainer', label: 'Maintainers' },
    { value: 'admin', label: 'Administrators' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'suspended', label: 'Suspended' },
    { value: 'banned', label: 'Banned' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { color: 'bg-success/10 text-success border-success/20', icon: 'CheckCircle' },
      suspended: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Pause' },
      banned: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'XCircle' }
    };

    const config = statusConfig?.[status] || statusConfig?.active;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const getRoleBadge = (role) => {
    const roleConfig = {
      contributor: { color: 'bg-secondary/10 text-secondary border-secondary/20' },
      maintainer: { color: 'bg-primary/10 text-primary border-primary/20' },
      admin: { color: 'bg-accent/10 text-accent-foreground border-accent/20' }
    };

    const config = roleConfig?.[role] || roleConfig?.contributor;
    
    return (
      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        {role?.charAt(0)?.toUpperCase() + role?.slice(1)}
      </span>
    );
  };

  const getKYCBadge = (status) => {
    const kycConfig = {
      verified: { color: 'bg-success/10 text-success border-success/20', icon: 'Shield' },
      pending: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Clock' },
      rejected: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'ShieldX' }
    };

    const config = kycConfig?.[status] || kycConfig?.pending;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const filteredUsers = users?.filter(user => {
    const matchesSearch = user?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         user?.email?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         user?.id?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    const matchesRole = roleFilter === 'all' || user?.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user?.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const totalPages = Math.ceil(filteredUsers?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers?.slice(startIndex, startIndex + itemsPerPage);

  const handleSelectUser = (userId) => {
    setSelectedUsers(prev => 
      prev?.includes(userId) 
        ? prev?.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    if (selectedUsers?.length === paginatedUsers?.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(paginatedUsers?.map(user => user?.id));
    }
  };

  const handleUserAction = (userId, action) => {
    console.log(`${action} user:`, userId);
  };

  const handleBulkAction = (action) => {
    console.log(`Bulk ${action} for users:`, selectedUsers);
    setSelectedUsers([]);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatLastActive = (dateString) => {
    const now = new Date();
    const lastActive = new Date(dateString);
    const diffInHours = Math.floor((now - lastActive) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">User Management</h2>
          <p className="text-sm text-muted-foreground">Manage contributor profiles and account status</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export Users
          </Button>
          <Button variant="default" iconName="UserPlus" iconPosition="left">
            Invite User
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by name, email, or user ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e?.target?.value)}
            className="w-full"
          />
        </div>
        <div className="flex gap-4">
          <div className="w-full sm:w-40">
            <Select
              options={roleOptions}
              value={roleFilter}
              onChange={setRoleFilter}
              placeholder="Filter by role"
            />
          </div>
          <div className="w-full sm:w-40">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              placeholder="Filter by status"
            />
          </div>
        </div>
      </div>
      {/* Bulk Actions */}
      {selectedUsers?.length > 0 && (
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span className="text-sm text-foreground">
              {selectedUsers?.length} user{selectedUsers?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('suspend')}
              >
                Bulk Suspend
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleBulkAction('activate')}
              >
                Bulk Activate
              </Button>
              <Button 
                variant="destructive" 
                size="sm"
                onClick={() => handleBulkAction('ban')}
              >
                Bulk Ban
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Users Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="w-12 p-4">
                  <Checkbox
                    checked={selectedUsers?.length === paginatedUsers?.length && paginatedUsers?.length > 0}
                    onChange={handleSelectAll}
                  />
                </th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Role</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Activity</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">KYC</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Stats</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {paginatedUsers?.map((user) => (
                <tr key={user?.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <Checkbox
                      checked={selectedUsers?.includes(user?.id)}
                      onChange={() => handleSelectUser(user?.id)}
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <Image
                        src={user?.avatar}
                        alt={user?.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-foreground">{user?.name}</div>
                        <div className="text-sm text-muted-foreground">{user?.email}</div>
                        <div className="text-xs text-muted-foreground">
                          <Icon name="MapPin" size={12} className="inline mr-1" />
                          {user?.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getRoleBadge(user?.role)}
                  </td>
                  <td className="p-4">
                    {getStatusBadge(user?.status)}
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="text-sm text-foreground">
                        {formatLastActive(user?.lastActive)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Joined {formatDate(user?.joinedDate)}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    {getKYCBadge(user?.kycStatus)}
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Icon name="Star" size={12} className="text-accent" />
                        <span className="text-sm font-medium text-foreground">
                          {user?.respectPoints?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="Coins" size={12} className="text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {user?.coinBalance} PXC
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Icon name="CheckSquare" size={12} className="text-success" />
                        <span className="text-sm text-muted-foreground">
                          {user?.tasksCompleted} tasks
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => handleUserAction(user?.id, 'view')}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Edit"
                        onClick={() => handleUserAction(user?.id, 'edit')}
                      />
                      {user?.status === 'active' ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Pause"
                          onClick={() => handleUserAction(user?.id, 'suspend')}
                        />
                      ) : (
                        <Button
                          variant="ghost"
                          size="sm"
                          iconName="Play"
                          onClick={() => handleUserAction(user?.id, 'activate')}
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="MoreVertical"
                        onClick={() => handleUserAction(user?.id, 'menu')}
                      />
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
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredUsers?.length)} of {filteredUsers?.length} results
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

export default UserManagementTab;