import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ 
  selectedNotifications, 
  totalNotifications,
  onSelectAll, 
  onDeselectAll, 
  onBulkMarkAsRead, 
  onBulkArchive, 
  onBulkDelete,
  isVisible 
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(null);

  const selectedCount = selectedNotifications?.length;
  const allSelected = selectedCount === totalNotifications && totalNotifications > 0;

  const handleSelectToggle = () => {
    if (allSelected) {
      onDeselectAll();
    } else {
      onSelectAll();
    }
  };

  const handleBulkAction = (action, actionType) => {
    if (actionType === 'delete') {
      setShowConfirmDialog('delete');
    } else {
      action();
      setShowConfirmDialog(null);
    }
  };

  const confirmDelete = () => {
    onBulkDelete();
    setShowConfirmDialog(null);
  };

  if (!isVisible || selectedCount === 0) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-card border border-border rounded-lg shadow-floating p-4 min-w-[320px]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleSelectToggle}
                className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-foreground transition-spring"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={handleSelectToggle}
                    className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                  />
                  {selectedCount > 0 && selectedCount < totalNotifications && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-2 h-2 bg-primary rounded-sm"></div>
                    </div>
                  )}
                </div>
                <span>
                  {selectedCount} of {totalNotifications} selected
                </span>
              </button>
            </div>
            
            <button
              onClick={onDeselectAll}
              className="text-muted-foreground hover:text-foreground transition-spring p-1"
              aria-label="Clear selection"
            >
              <Icon name="X" size={16} />
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              iconName="Check"
              onClick={() => handleBulkAction(onBulkMarkAsRead, 'markRead')}
            >
              Mark as read
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="Archive"
              onClick={() => handleBulkAction(onBulkArchive, 'archive')}
            >
              Archive
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="Trash2"
              onClick={() => handleBulkAction(onBulkDelete, 'delete')}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog === 'delete' && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-lg shadow-modal max-w-md w-full p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-destructive/10 rounded-full flex items-center justify-center">
                <Icon name="AlertTriangle" size={20} className="text-destructive" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  Delete Notifications
                </h3>
                <p className="text-sm text-muted-foreground">
                  This action cannot be undone.
                </p>
              </div>
            </div>
            
            <p className="text-sm text-foreground mb-6">
              Are you sure you want to delete {selectedCount} notification{selectedCount !== 1 ? 's' : ''}? 
              This will permanently remove them from your account.
            </p>
            
            <div className="flex items-center justify-end space-x-3">
              <Button
                variant="ghost"
                onClick={() => setShowConfirmDialog(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={confirmDelete}
                iconName="Trash2"
              >
                Delete {selectedCount} notification{selectedCount !== 1 ? 's' : ''}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BulkActions;