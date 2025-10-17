import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SearchAndFilter = ({ onSearch, onFilter, totalPhotos, filteredCount }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [qualityFilter, setQualityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const qualityOptions = [
    { value: 'all', label: 'All Quality Levels' },
    { value: 'excellent', label: 'Excellent (85%+)' },
    { value: 'good', label: 'Good (70-84%)' },
    { value: 'poor', label: 'Poor (<70%)' }
  ];

  const dateOptions = [
    { value: 'all', label: 'All Dates' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'name-desc', label: 'Name (Z-A)' },
    { value: 'date', label: 'Upload Date (Newest)' },
    { value: 'date-desc', label: 'Upload Date (Oldest)' },
    { value: 'quality', label: 'Quality (Highest)' },
    { value: 'quality-desc', label: 'Quality (Lowest)' }
  ];

  const handleSearch = (value) => {
    setSearchTerm(value);
    onSearch(value);
  };

  const handleFilterChange = (type, value) => {
    if (type === 'quality') {
      setQualityFilter(value);
    } else if (type === 'date') {
      setDateFilter(value);
    } else if (type === 'sort') {
      setSortBy(value);
    }
    
    onFilter({
      quality: type === 'quality' ? value : qualityFilter,
      date: type === 'date' ? value : dateFilter,
      sort: type === 'sort' ? value : sortBy
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setQualityFilter('all');
    setDateFilter('all');
    setSortBy('name');
    onSearch('');
    onFilter({ quality: 'all', date: 'all', sort: 'name' });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => handleSearch(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Select
            options={qualityOptions}
            value={qualityFilter}
            onChange={(value) => handleFilterChange('quality', value)}
            placeholder="Quality"
            className="w-full sm:w-48"
          />

          <Select
            options={dateOptions}
            value={dateFilter}
            onChange={(value) => handleFilterChange('date', value)}
            placeholder="Date Range"
            className="w-full sm:w-48"
          />

          <Select
            options={sortOptions}
            value={sortBy}
            onChange={(value) => handleFilterChange('sort', value)}
            placeholder="Sort By"
            className="w-full sm:w-48"
          />

          <Button
            variant="outline"
            iconName="RotateCcw"
            onClick={clearFilters}
            className="whitespace-nowrap"
          >
            Clear
          </Button>
        </div>
      </div>
      {/* Results Summary */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>
            Showing {filteredCount} of {totalPhotos} photos
          </span>
          {(searchTerm || qualityFilter !== 'all' || dateFilter !== 'all') && (
            <div className="flex items-center space-x-1">
              <Icon name="Filter" size={14} />
              <span>Filters active</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
          >
            Export List
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
          >
            Bulk Actions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilter;