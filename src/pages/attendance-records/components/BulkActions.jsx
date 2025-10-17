import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActions = ({ selectedRecords, onBulkAction, onClearSelection }) => {
  const [bulkStatus, setBulkStatus] = useState('present');
  const [isProcessing, setIsProcessing] = useState(false);

  const statusOptions = [
    { value: 'present', label: 'Mark as Present' },
    { value: 'absent', label: 'Mark as Absent' },
    { value: 'late', label: 'Mark as Late' }
  ];

  const handleBulkStatusUpdate = async () => {
    setIsProcessing(true);
    try {
      await onBulkAction('updateStatus', { status: bulkStatus, recordIds: selectedRecords });
    } catch (error) {
      console.error('Bulk action failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBulkDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${selectedRecords?.length} record${selectedRecords?.length !== 1 ? 's' : ''}? This action cannot be undone.`)) {
      setIsProcessing(true);
      try {
        await onBulkAction('delete', { recordIds: selectedRecords });
      } catch (error) {
        console.error('Bulk delete failed:', error);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  if (selectedRecords?.length === 0) {
    return null;
  }

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <span className="font-medium text-foreground">
              {selectedRecords?.length} record{selectedRecords?.length !== 1 ? 's' : ''} selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearSelection}
            iconName="X"
            className="text-muted-foreground hover:text-foreground"
          >
            Clear Selection
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Bulk Status Update */}
          <div className="flex items-center space-x-2">
            <Select
              options={statusOptions}
              value={bulkStatus}
              onChange={setBulkStatus}
              className="min-w-[160px]"
            />
            <Button
              onClick={handleBulkStatusUpdate}
              loading={isProcessing}
              iconName="Edit"
              iconPosition="left"
              size="sm"
            >
              Update Status
            </Button>
          </div>

          {/* Bulk Actions */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onBulkAction('export', { recordIds: selectedRecords })}
              iconName="Download"
              iconPosition="left"
            >
              Export Selected
            </Button>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkDelete}
              loading={isProcessing}
              iconName="Trash2"
              iconPosition="left"
            >
              Delete Selected
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;