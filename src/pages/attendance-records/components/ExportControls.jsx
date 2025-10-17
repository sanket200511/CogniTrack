import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportControls = ({ selectedRecords, onExport }) => {
  const [exportConfig, setExportConfig] = useState({
    format: 'excel',
    dateRange: 'selected',
    includePhotos: false,
    includeStats: true,
    customStartDate: '',
    customEndDate: '',
    selectedOnly: false
  });

  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'excel', label: 'Excel (.xlsx)' },
    { value: 'csv', label: 'CSV (.csv)' },
    { value: 'pdf', label: 'PDF Report' }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Today Only' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' },
    { value: 'all', label: 'All Records' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onExport(exportConfig);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const updateConfig = (key, value) => {
    setExportConfig(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Download" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Export Records</h3>
        </div>
        {selectedRecords?.length > 0 && (
          <div className="text-sm text-muted-foreground">
            {selectedRecords?.length} record{selectedRecords?.length !== 1 ? 's' : ''} selected
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Export Format */}
        <Select
          label="Export Format"
          options={formatOptions}
          value={exportConfig?.format}
          onChange={(value) => updateConfig('format', value)}
        />

        {/* Date Range */}
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={exportConfig?.dateRange}
          onChange={(value) => updateConfig('dateRange', value)}
        />

        {/* Custom Date Range */}
        {exportConfig?.dateRange === 'custom' && (
          <>
            <Input
              type="date"
              label="Start Date"
              value={exportConfig?.customStartDate}
              onChange={(e) => updateConfig('customStartDate', e?.target?.value)}
            />
            <Input
              type="date"
              label="End Date"
              value={exportConfig?.customEndDate}
              onChange={(e) => updateConfig('customEndDate', e?.target?.value)}
            />
          </>
        )}
      </div>
      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Checkbox
          label="Selected Records Only"
          description="Export only selected records"
          checked={exportConfig?.selectedOnly}
          onChange={(e) => updateConfig('selectedOnly', e?.target?.checked)}
          disabled={selectedRecords?.length === 0}
        />

        <Checkbox
          label="Include Photos"
          description="Embed profile photos in export"
          checked={exportConfig?.includePhotos}
          onChange={(e) => updateConfig('includePhotos', e?.target?.checked)}
          disabled={exportConfig?.format === 'csv'}
        />

        <Checkbox
          label="Include Statistics"
          description="Add summary statistics sheet"
          checked={exportConfig?.includeStats}
          onChange={(e) => updateConfig('includeStats', e?.target?.checked)}
          disabled={exportConfig?.format === 'csv'}
        />

        <div className="flex items-end">
          <Button
            onClick={handleExport}
            loading={isExporting}
            iconName="Download"
            iconPosition="left"
            className="w-full"
          >
            {isExporting ? 'Exporting...' : 'Export Records'}
          </Button>
        </div>
      </div>
      {/* Export Preview */}
      <div className="border-t border-border pt-4">
        <h4 className="text-sm font-medium text-foreground mb-2">Export Preview</h4>
        <div className="text-sm text-muted-foreground space-y-1">
          <div>Format: {formatOptions?.find(opt => opt?.value === exportConfig?.format)?.label}</div>
          <div>Date Range: {dateRangeOptions?.find(opt => opt?.value === exportConfig?.dateRange)?.label}</div>
          {exportConfig?.dateRange === 'custom' && exportConfig?.customStartDate && exportConfig?.customEndDate && (
            <div>Custom Range: {exportConfig?.customStartDate} to {exportConfig?.customEndDate}</div>
          )}
          <div>Records: {exportConfig?.selectedOnly ? `${selectedRecords?.length} selected` : 'All matching filters'}</div>
          <div>
            Options: 
            {exportConfig?.includePhotos && ' Photos,'}
            {exportConfig?.includeStats && ' Statistics,'}
            {!exportConfig?.includePhotos && !exportConfig?.includeStats && ' None'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportControls;