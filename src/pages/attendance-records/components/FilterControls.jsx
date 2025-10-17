import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterControls = ({
  filters,
  onFilterChange,
  onClearFilters,
  resultsCount,
  totalCount
}) => {
  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' }
  ];

  const sessionOptions = [
    { value: 'all', label: 'All Sessions' },
    { value: 'morning', label: 'Morning Session (9:00 AM - 12:00 PM)' },
    { value: 'afternoon', label: 'Afternoon Session (1:00 PM - 5:00 PM)' },
    { value: 'evening', label: 'Evening Session (6:00 PM - 9:00 PM)' },
    { value: 'weekend', label: 'Weekend Session' },
    { value: 'special', label: 'Special Event' }
  ];

  const confidenceOptions = [
    { value: 'all', label: 'All Confidence Levels' },
    { value: 'high', label: 'High (90%+)' },
    { value: 'medium', label: 'Medium (70-89%)' },
    { value: 'low', label: 'Low (<70%)' }
  ];

  const hasActiveFilters = 
    filters?.search || 
    filters?.status !== 'all' || 
    filters?.session !== 'all' || 
    filters?.confidence !== 'all' ||
    filters?.startDate || 
    filters?.endDate;

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      {/* Search and Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex-1 max-w-md">
          <Input
            type="search"
            placeholder="Search by name or ID..."
            value={filters?.search}
            onChange={(e) => onFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="text-sm text-muted-foreground">
            Showing {resultsCount?.toLocaleString()} of {totalCount?.toLocaleString()} records
          </div>
          {hasActiveFilters && (
            <Button
              variant="outline"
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
      {/* Filter Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Date Range */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="date"
              label="Start Date"
              value={filters?.startDate}
              onChange={(e) => onFilterChange('startDate', e?.target?.value)}
            />
            <Input
              type="date"
              label="End Date"
              value={filters?.endDate}
              onChange={(e) => onFilterChange('endDate', e?.target?.value)}
            />
          </div>
        </div>

        {/* Status Filter */}
        <Select
          label="Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        {/* Session Filter */}
        <Select
          label="Session"
          options={sessionOptions}
          value={filters?.session}
          onChange={(value) => onFilterChange('session', value)}
        />

        {/* Confidence Filter */}
        <Select
          label="Confidence"
          options={confidenceOptions}
          value={filters?.confidence}
          onChange={(value) => onFilterChange('confidence', value)}
        />
      </div>
      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            
            {filters?.search && (
              <div className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                <Icon name="Search" size={12} />
                <span>Search: "{filters?.search}"</span>
                <button
                  onClick={() => onFilterChange('search', '')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}

            {filters?.status !== 'all' && (
              <div className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                <Icon name="Filter" size={12} />
                <span>Status: {statusOptions?.find(opt => opt?.value === filters?.status)?.label}</span>
                <button
                  onClick={() => onFilterChange('status', 'all')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}

            {filters?.session !== 'all' && (
              <div className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                <Icon name="Clock" size={12} />
                <span>Session: {sessionOptions?.find(opt => opt?.value === filters?.session)?.label}</span>
                <button
                  onClick={() => onFilterChange('session', 'all')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}

            {filters?.confidence !== 'all' && (
              <div className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                <Icon name="Target" size={12} />
                <span>Confidence: {confidenceOptions?.find(opt => opt?.value === filters?.confidence)?.label}</span>
                <button
                  onClick={() => onFilterChange('confidence', 'all')}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}

            {(filters?.startDate || filters?.endDate) && (
              <div className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-md text-xs">
                <Icon name="Calendar" size={12} />
                <span>
                  Date: {filters?.startDate || 'Start'} - {filters?.endDate || 'End'}
                </span>
                <button
                  onClick={() => {
                    onFilterChange('startDate', '');
                    onFilterChange('endDate', '');
                  }}
                  className="ml-1 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;