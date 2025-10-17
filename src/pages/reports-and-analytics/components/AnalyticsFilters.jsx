import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AnalyticsFilters = ({ onFiltersChange }) => {
  const [filters, setFilters] = useState({
    dateRange: 'last30days',
    customDateFrom: '',
    customDateTo: '',
    department: 'all',
    individual: '',
    sessionType: 'all',
    recognitionAccuracy: 'all'
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'thismonth', label: 'This Month' },
    { value: 'lastmonth', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const departmentOptions = [
    { value: 'all', label: 'All Departments' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' }
  ];

  const sessionTypeOptions = [
    { value: 'all', label: 'All Sessions' },
    { value: 'morning', label: 'Morning Sessions' },
    { value: 'afternoon', label: 'Afternoon Sessions' },
    { value: 'evening', label: 'Evening Sessions' },
    { value: 'weekend', label: 'Weekend Sessions' }
  ];

  const accuracyOptions = [
    { value: 'all', label: 'All Accuracy Levels' },
    { value: 'high', label: 'High (≥95%)' },
    { value: 'medium', label: 'Medium (80-94%)' },
    { value: 'low', label: 'Low (<80%)' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      dateRange: 'last30days',
      customDateFrom: '',
      customDateTo: '',
      department: 'all',
      individual: '',
      sessionType: 'all',
      recognitionAccuracy: 'all'
    };
    setFilters(resetFilters);
    onFiltersChange?.(resetFilters);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.dateRange !== 'last30days') count++;
    if (filters?.department !== 'all') count++;
    if (filters?.individual) count++;
    if (filters?.sessionType !== 'all') count++;
    if (filters?.recognitionAccuracy !== 'all') count++;
    return count;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent/10 rounded-lg">
            <Icon name="Filter" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Analytics Filters</h3>
            <p className="text-sm text-muted-foreground">
              Customize your analytics view
              {getActiveFiltersCount() > 0 && (
                <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                  {getActiveFiltersCount()} active
                </span>
              )}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={20} />
          </Button>
        </div>
      </div>
      {/* Always visible filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Date Range</label>
          <select
            value={filters?.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {dateRangeOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Department</label>
          <select
            value={filters?.department}
            onChange={(e) => handleFilterChange('department', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {departmentOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>

        <Input
          label="Search Individual"
          type="text"
          placeholder="Enter name or ID"
          value={filters?.individual}
          onChange={(e) => handleFilterChange('individual', e?.target?.value)}
        />
      </div>
      {/* Custom date range inputs */}
      {filters?.dateRange === 'custom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 p-4 bg-muted/50 rounded-lg">
          <Input
            label="From Date"
            type="date"
            value={filters?.customDateFrom}
            onChange={(e) => handleFilterChange('customDateFrom', e?.target?.value)}
          />
          <Input
            label="To Date"
            type="date"
            value={filters?.customDateTo}
            onChange={(e) => handleFilterChange('customDateTo', e?.target?.value)}
          />
        </div>
      )}
      {/* Expandable advanced filters */}
      {isExpanded && (
        <div className="space-y-4 pt-4 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Advanced Filters</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Session Type</label>
              <select
                value={filters?.sessionType}
                onChange={(e) => handleFilterChange('sessionType', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {sessionTypeOptions?.map(option => (
                  <option key={option?.value} value={option?.value}>{option?.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Recognition Accuracy</label>
              <select
                value={filters?.recognitionAccuracy}
                onChange={(e) => handleFilterChange('recognitionAccuracy', e?.target?.value)}
                className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {accuracyOptions?.map(option => (
                  <option key={option?.value} value={option?.value}>{option?.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick filter buttons */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Quick Filters</label>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'High Attendance', action: () => handleFilterChange('recognitionAccuracy', 'high') },
                { label: 'This Week', action: () => handleFilterChange('dateRange', 'last7days') },
                { label: 'Engineering Only', action: () => handleFilterChange('department', 'engineering') },
                { label: 'Morning Sessions', action: () => handleFilterChange('sessionType', 'morning') }
              ]?.map((quickFilter, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={quickFilter?.action}
                >
                  {quickFilter?.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsFilters;