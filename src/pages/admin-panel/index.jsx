import React, { useState } from 'react';
import NavigationBar from '../../components/ui/NavigationBar';
import Icon from '../../components/AppIcon';
import TaskManagementTab from './components/TaskManagementTab';
import KYCVerificationTab from './components/KYCVerificationTab';
import FinancialDashboardTab from './components/FinancialDashboardTab';
import UserManagementTab from './components/UserManagementTab';
import AnalyticsTab from './components/AnalyticsTab';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('tasks');

  const tabs = [
    {
      id: 'tasks',
      label: 'Task Management',
      icon: 'ListTodo',
      component: TaskManagementTab,
      description: 'Review and manage task submissions'
    },
    {
      id: 'kyc',
      label: 'KYC Verification',
      icon: 'Shield',
      component: KYCVerificationTab,
      description: 'Verify user identity documents'
    },
    {
      id: 'financial',
      label: 'Financial Dashboard',
      icon: 'DollarSign',
      component: FinancialDashboardTab,
      description: 'Monitor payouts and fraud detection'
    },
    {
      id: 'users',
      label: 'User Management',
      icon: 'Users',
      component: UserManagementTab,
      description: 'Manage contributor profiles and status'
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: 'BarChart3',
      component: AnalyticsTab,
      description: 'Platform metrics and performance'
    }
  ];

  const activeTabData = tabs?.find(tab => tab?.id === activeTab);
  const ActiveComponent = activeTabData?.component;

  return (
    <div className="min-h-screen bg-background">
      <NavigationBar userRole="admin" isAuthenticated={true} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={20} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
              <p className="text-muted-foreground">Comprehensive platform management and oversight</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          {/* Desktop Tabs */}
          <div className="hidden lg:block">
            <div className="border-b border-border">
              <nav className="flex space-x-8">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Mobile/Tablet Accordion */}
          <div className="lg:hidden">
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              {tabs?.map((tab) => (
                <div key={tab?.id} className="border-b border-border last:border-b-0">
                  <button
                    onClick={() => setActiveTab(activeTab === tab?.id ? '' : tab?.id)}
                    className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                      activeTab === tab?.id
                        ? 'bg-primary/5 text-primary' :'text-foreground hover:bg-muted/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon name={tab?.icon} size={20} />
                      <div>
                        <div className="font-medium">{tab?.label}</div>
                        <div className="text-sm text-muted-foreground">{tab?.description}</div>
                      </div>
                    </div>
                    <Icon 
                      name="ChevronDown" 
                      size={20} 
                      className={`transition-transform ${
                        activeTab === tab?.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-card border border-border rounded-lg">
          {ActiveComponent ? (
            <div className="p-6">
              <ActiveComponent />
            </div>
          ) : (
            <div className="p-8 text-center">
              <Icon name="Settings" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Select a Management Section</h3>
              <p className="text-muted-foreground">
                Choose from the tabs above to manage different aspects of the platform
              </p>
            </div>
          )}
        </div>

        {/* Quick Stats Footer */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-primary" />
              <span className="text-sm text-muted-foreground">Active Users</span>
            </div>
            <div className="text-2xl font-bold text-foreground mt-1">1,923</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Icon name="ListTodo" size={16} className="text-success" />
              <span className="text-sm text-muted-foreground">Pending Tasks</span>
            </div>
            <div className="text-2xl font-bold text-foreground mt-1">47</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={16} className="text-warning" />
              <span className="text-sm text-muted-foreground">KYC Pending</span>
            </div>
            <div className="text-2xl font-bold text-foreground mt-1">12</div>
          </div>
          
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-destructive" />
              <span className="text-sm text-muted-foreground">Fraud Alerts</span>
            </div>
            <div className="text-2xl font-bold text-foreground mt-1">3</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;