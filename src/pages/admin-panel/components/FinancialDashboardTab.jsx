import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

import Select from '../../../components/ui/Select';

const FinancialDashboardTab = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const financialMetrics = {
    totalPayouts: 125000,
    pendingPayouts: 15000,
    fraudAlerts: 3,
    monthlyRevenue: 45000,
    transactionVolume: 2847,
    averageTransaction: 156
  };

  const payoutQueue = [
    {
      id: 'PO-001',
      contributor: {
        name: 'Alex Johnson',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        email: 'alex.johnson@example.com'
      },
      amount: 450,
      currency: 'PXC',
      requestedAt: '2025-01-24 14:30:00',
      bankAccount: '**** **** **** 1234',
      status: 'pending',
      priority: 'normal'
    },
    {
      id: 'PO-002',
      contributor: {
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        email: 'sarah.chen@example.com'
      },
      amount: 750,
      currency: 'PXC',
      requestedAt: '2025-01-24 12:15:00',
      bankAccount: '**** **** **** 5678',
      status: 'processing',
      priority: 'high'
    },
    {
      id: 'PO-003',
      contributor: {
        name: 'Michael Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        email: 'michael.rodriguez@example.com'
      },
      amount: 320,
      currency: 'PXC',
      requestedAt: '2025-01-24 09:45:00',
      bankAccount: '**** **** **** 9012',
      status: 'completed',
      priority: 'normal',
      completedAt: '2025-01-24 15:20:00'
    }
  ];

  const fraudAlerts = [
    {
      id: 'FA-001',
      type: 'suspicious_activity',
      user: {
        name: 'John Doe',
        email: 'john.doe@example.com',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face'
      },
      description: 'Multiple payout requests from different bank accounts',
      riskScore: 85,
      detectedAt: '2025-01-24 16:45:00',
      status: 'active',
      actions: ['Block User', 'Investigate', 'Dismiss']
    },
    {
      id: 'FA-002',
      type: 'unusual_pattern',
      user: {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
      },
      description: 'Rapid task completion with low quality scores',
      riskScore: 72,
      detectedAt: '2025-01-24 14:20:00',
      status: 'investigating',
      actions: ['Review Tasks', 'Contact User', 'Dismiss']
    },
    {
      id: 'FA-003',
      type: 'duplicate_submission',
      user: {
        name: 'Bob Wilson',
        email: 'bob.wilson@example.com',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
      },
      description: 'Identical code submissions across multiple tasks',
      riskScore: 90,
      detectedAt: '2025-01-24 11:30:00',
      status: 'resolved',
      actions: [],
      resolvedAt: '2025-01-24 13:15:00'
    }
  ];

  const recentTransactions = [
    {
      id: 'TXN-001',
      type: 'payout',
      user: 'Alex Johnson',
      amount: -450,
      currency: 'PXC',
      timestamp: '2025-01-24 15:20:00',
      status: 'completed',
      reference: 'PO-003'
    },
    {
      id: 'TXN-002',
      type: 'earning',
      user: 'Sarah Chen',
      amount: 200,
      currency: 'PXC',
      timestamp: '2025-01-24 14:45:00',
      status: 'completed',
      reference: 'TSK-002'
    },
    {
      id: 'TXN-003',
      type: 'donation',
      user: 'Anonymous Donor',
      amount: 1000,
      currency: 'PXC',
      timestamp: '2025-01-24 13:30:00',
      status: 'completed',
      reference: 'DON-001'
    }
  ];

  const dateRangeOptions = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' }
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Clock' },
      processing: { color: 'bg-secondary/10 text-secondary border-secondary/20', icon: 'Loader' },
      completed: { color: 'bg-success/10 text-success border-success/20', icon: 'CheckCircle' },
      failed: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'XCircle' },
      active: { color: 'bg-destructive/10 text-destructive border-destructive/20', icon: 'AlertTriangle' },
      investigating: { color: 'bg-warning/10 text-warning border-warning/20', icon: 'Search' },
      resolved: { color: 'bg-success/10 text-success border-success/20', icon: 'CheckCircle' }
    };

    let config = statusConfig?.[status] || statusConfig?.pending;
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status?.replace('_', ' ')}</span>
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      low: { color: 'bg-muted text-muted-foreground border-muted' },
      normal: { color: 'bg-secondary/10 text-secondary border-secondary/20' },
      high: { color: 'bg-destructive/10 text-destructive border-destructive/20' }
    };

    let config = priorityConfig?.[priority] || priorityConfig?.normal;
    
    return (
      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        {priority?.charAt(0)?.toUpperCase() + priority?.slice(1)}
      </span>
    );
  };

  const getRiskBadge = (score) => {
    let config;
    if (score >= 80) {
      config = { color: 'bg-destructive/10 text-destructive border-destructive/20', label: 'High Risk' };
    } else if (score >= 60) {
      config = { color: 'bg-warning/10 text-warning border-warning/20', label: 'Medium Risk' };
    } else {
      config = { color: 'bg-success/10 text-success border-success/20', label: 'Low Risk' };
    }
    
    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium border ${config?.color}`}>
        <Icon name="Shield" size={12} />
        <span>{config?.label} ({score})</span>
      </span>
    );
  };

  const getTransactionIcon = (type) => {
    const icons = {
      payout: 'ArrowUpRight',
      earning: 'ArrowDownLeft',
      donation: 'Heart'
    };
    return icons?.[type] || 'ArrowUpRight';
  };

  const handlePayoutAction = (payoutId, action) => {
    console.log(`${action} payout:`, payoutId);
  };

  const handleFraudAction = (alertId, action) => {
    console.log(`${action} fraud alert:`, alertId);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatCurrency = (amount, currency = 'PXC') => {
    const sign = amount >= 0 ? '+' : '';
    return `${sign}${amount?.toLocaleString()} ${currency}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Financial Dashboard</h2>
          <p className="text-sm text-muted-foreground">Monitor payouts, transactions, and fraud detection</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select
            options={dateRangeOptions}
            value={dateRange}
            onChange={setDateRange}
            className="w-40"
          />
          <Button variant="outline" iconName="Download" iconPosition="left">
            Export
          </Button>
        </div>
      </div>
      {/* Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="DollarSign" size={20} className="text-success" />
            <span className="text-sm text-muted-foreground">Total Payouts</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            {financialMetrics?.totalPayouts?.toLocaleString()} PXC
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={20} className="text-warning" />
            <span className="text-sm text-muted-foreground">Pending</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            {financialMetrics?.pendingPayouts?.toLocaleString()} PXC
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="AlertTriangle" size={20} className="text-destructive" />
            <span className="text-sm text-muted-foreground">Fraud Alerts</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            {financialMetrics?.fraudAlerts}
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={20} className="text-primary" />
            <span className="text-sm text-muted-foreground">Revenue</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            ${financialMetrics?.monthlyRevenue?.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="Activity" size={20} className="text-secondary" />
            <span className="text-sm text-muted-foreground">Transactions</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            {financialMetrics?.transactionVolume?.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Icon name="BarChart3" size={20} className="text-accent" />
            <span className="text-sm text-muted-foreground">Avg. Amount</span>
          </div>
          <div className="text-2xl font-bold text-foreground mt-2">
            {financialMetrics?.averageTransaction} PXC
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Payout Queue */}
        <div className="bg-card border border-border rounded-lg">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Payout Queue</h3>
              <Button variant="outline" size="sm" iconName="RefreshCw">
                Refresh
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-4">
            {payoutQueue?.map((payout) => (
              <div key={payout?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={payout?.contributor?.avatar}
                      alt={payout?.contributor?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{payout?.contributor?.name}</div>
                      <div className="text-sm text-muted-foreground">{payout?.contributor?.email}</div>
                      <div className="text-xs text-muted-foreground">{payout?.bankAccount}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-foreground">{payout?.amount} {payout?.currency}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusBadge(payout?.status)}
                      {getPriorityBadge(payout?.priority)}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="text-xs text-muted-foreground">
                    Requested: {formatDate(payout?.requestedAt)}
                    {payout?.completedAt && (
                      <span className="block">Completed: {formatDate(payout?.completedAt)}</span>
                    )}
                  </div>
                  
                  {payout?.status === 'pending' && (
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePayoutAction(payout?.id, 'approve')}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handlePayoutAction(payout?.id, 'reject')}
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Alerts */}
        <div className="bg-card border border-border rounded-lg">
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Fraud Alerts</h3>
              <Button variant="outline" size="sm" iconName="Shield">
                View All
              </Button>
            </div>
          </div>
          <div className="p-4 space-y-4">
            {fraudAlerts?.map((alert) => (
              <div key={alert?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Image
                      src={alert?.user?.avatar}
                      alt={alert?.user?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-medium text-foreground">{alert?.user?.name}</div>
                      <div className="text-sm text-muted-foreground">{alert?.user?.email}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(alert?.status)}
                    {getRiskBadge(alert?.riskScore)}
                  </div>
                </div>
                
                <div className="mt-3">
                  <div className="text-sm text-foreground font-medium capitalize">
                    {alert?.type?.replace('_', ' ')}
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {alert?.description}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="text-xs text-muted-foreground">
                    Detected: {formatDate(alert?.detectedAt)}
                    {alert?.resolvedAt && (
                      <span className="block">Resolved: {formatDate(alert?.resolvedAt)}</span>
                    )}
                  </div>
                  
                  {alert?.actions?.length > 0 && (
                    <div className="flex items-center space-x-2">
                      {alert?.actions?.slice(0, 2)?.map((action, index) => (
                        <Button
                          key={index}
                          variant={action === 'Block User' ? 'destructive' : 'outline'}
                          size="sm"
                          onClick={() => handleFraudAction(alert?.id, action)}
                        >
                          {action}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Recent Transactions */}
      <div className="bg-card border border-border rounded-lg">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
            <Button variant="outline" size="sm" iconName="ArrowRight">
              View All
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Amount</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Time</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">Reference</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentTransactions?.map((transaction) => (
                <tr key={transaction?.id} className="hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getTransactionIcon(transaction?.type)} 
                        size={16} 
                        className={transaction?.amount >= 0 ? 'text-success' : 'text-destructive'}
                      />
                      <span className="text-sm font-medium text-foreground capitalize">
                        {transaction?.type}
                      </span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-foreground">{transaction?.user}</div>
                  </td>
                  <td className="p-4">
                    <div className={`text-sm font-medium ${
                      transaction?.amount >= 0 ? 'text-success' : 'text-destructive'
                    }`}>
                      {formatCurrency(transaction?.amount, transaction?.currency)}
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(transaction?.status)}
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-muted-foreground">
                      {formatDate(transaction?.timestamp)}
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-muted-foreground font-mono">
                      {transaction?.reference}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinancialDashboardTab;