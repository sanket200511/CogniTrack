import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import AttendanceTable from './components/AttendanceTable';
import FilterControls from './components/FilterControls';
import AttendanceStats from './components/AttendanceStats';
import ExportControls from './components/ExportControls';
import BulkActions from './components/BulkActions';
import Pagination from './components/Pagination';

import Button from '../../components/ui/Button';

const AttendanceRecords = () => {
  const [attendanceRecords] = useState([
  {
    id: "STU001",
    name: "Emma Johnson",
    photo: "https://images.unsplash.com/photo-1726576040516-2a570b1c5ffe",
    photoAlt: "Professional headshot of young woman with brown hair and warm smile in business attire",
    date: "2025-10-14",
    time: "09:15 AM",
    status: "present",
    confidence: 95,
    session: "Morning Session",
    recognitionTime: 1.2
  },
  {
    id: "STU002",
    name: "Michael Chen",
    photo: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
    photoAlt: "Professional headshot of Asian man with black hair in navy blue suit",
    date: "2025-10-14",
    time: "09:22 AM",
    status: "present",
    confidence: 88,
    session: "Morning Session",
    recognitionTime: 0.9
  },
  {
    id: "STU003",
    name: "Sarah Williams",
    photo: "https://images.unsplash.com/photo-1644023300727-16d75bfd6467",
    photoAlt: "Professional headshot of blonde woman with bright smile in white blouse",
    date: "2025-10-14",
    time: "09:45 AM",
    status: "late",
    confidence: 92,
    session: "Morning Session",
    recognitionTime: 1.5
  },
  {
    id: "STU004",
    name: "David Rodriguez",
    photo: "https://images.unsplash.com/photo-1585066047759-3438c34cf676",
    photoAlt: "Professional headshot of Hispanic man with beard in gray suit jacket",
    date: "2025-10-14",
    time: "Not Recorded",
    status: "absent",
    confidence: 0,
    session: "Morning Session",
    recognitionTime: 0
  },
  {
    id: "STU005",
    name: "Lisa Thompson",
    photo: "https://images.unsplash.com/photo-1631214952361-f560f9964663",
    photoAlt: "Professional headshot of woman with curly hair and glasses in professional attire",
    date: "2025-10-14",
    time: "01:10 PM",
    status: "present",
    confidence: 97,
    session: "Afternoon Session",
    recognitionTime: 0.8
  },
  {
    id: "STU006",
    name: "James Wilson",
    photo: "https://images.unsplash.com/photo-1723607528434-21cde67167c4",
    photoAlt: "Professional headshot of man with brown hair in dark blue shirt",
    date: "2025-10-14",
    time: "01:15 PM",
    status: "present",
    confidence: 85,
    session: "Afternoon Session",
    recognitionTime: 1.1
  },
  {
    id: "STU007",
    name: "Maria Garcia",
    photo: "https://images.unsplash.com/photo-1734456611474-13245d164868",
    photoAlt: "Professional headshot of Latina woman with long dark hair in business suit",
    date: "2025-10-13",
    time: "09:08 AM",
    status: "present",
    confidence: 93,
    session: "Morning Session",
    recognitionTime: 1.0
  },
  {
    id: "STU008",
    name: "Robert Brown",
    photo: "https://images.unsplash.com/photo-1724118135481-50436d913231",
    photoAlt: "Professional headshot of African American man with short hair in white shirt",
    date: "2025-10-13",
    time: "09:30 AM",
    status: "late",
    confidence: 89,
    session: "Morning Session",
    recognitionTime: 1.3
  },
  {
    id: "STU009",
    name: "Jennifer Lee",
    photo: "https://images.unsplash.com/photo-1700560970703-82fd3150d5ac",
    photoAlt: "Professional headshot of Asian woman with shoulder-length black hair in blue blazer",
    date: "2025-10-13",
    time: "Not Recorded",
    status: "absent",
    confidence: 0,
    session: "Morning Session",
    recognitionTime: 0
  },
  {
    id: "STU010",
    name: "Kevin Martinez",
    photo: "https://images.unsplash.com/photo-1663720527180-4c60a78fe3b7",
    photoAlt: "Professional headshot of man with dark hair and beard in casual shirt",
    date: "2025-10-13",
    time: "01:05 PM",
    status: "present",
    confidence: 91,
    session: "Afternoon Session",
    recognitionTime: 0.7
  },
  {
    id: "STU011",
    name: "Amanda Davis",
    photo: "https://images.unsplash.com/photo-1715540668687-de8c693d45da",
    photoAlt: "Professional headshot of woman with red hair and freckles in green top",
    date: "2025-10-12",
    time: "09:12 AM",
    status: "present",
    confidence: 96,
    session: "Morning Session",
    recognitionTime: 0.9
  },
  {
    id: "STU012",
    name: "Christopher Taylor",
    photo: "https://images.unsplash.com/photo-1663720527180-4c60a78fe3b7",
    photoAlt: "Professional headshot of man with light brown hair in checkered shirt",
    date: "2025-10-12",
    time: "09:25 AM",
    status: "present",
    confidence: 87,
    session: "Morning Session",
    recognitionTime: 1.4
  }]
  );

  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    session: 'all',
    confidence: 'all',
    startDate: '',
    endDate: ''
  });

  const [selectedRecords, setSelectedRecords] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(10);

  // Filter and sort records
  const filteredRecords = useMemo(() => {
    let filtered = attendanceRecords?.filter((record) => {
      // Search filter
      if (filters?.search && !record?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) &&
      !record?.id?.toLowerCase()?.includes(filters?.search?.toLowerCase())) {
        return false;
      }

      // Status filter
      if (filters?.status !== 'all' && record?.status !== filters?.status) {
        return false;
      }

      // Session filter
      if (filters?.session !== 'all') {
        const sessionMap = {
          'morning': 'Morning Session',
          'afternoon': 'Afternoon Session',
          'evening': 'Evening Session',
          'weekend': 'Weekend Session',
          'special': 'Special Event'
        };
        if (record?.session !== sessionMap?.[filters?.session]) {
          return false;
        }
      }

      // Confidence filter
      if (filters?.confidence !== 'all') {
        if (filters?.confidence === 'high' && record?.confidence < 90) return false;
        if (filters?.confidence === 'medium' && (record?.confidence < 70 || record?.confidence >= 90)) return false;
        if (filters?.confidence === 'low' && record?.confidence >= 70) return false;
      }

      // Date range filter
      if (filters?.startDate && record?.date < filters?.startDate) return false;
      if (filters?.endDate && record?.date > filters?.endDate) return false;

      return true;
    });

    // Sort records
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.key];
      let bValue = b?.[sortConfig?.key];

      if (sortConfig?.key === 'confidence') {
        aValue = parseInt(aValue);
        bValue = parseInt(bValue);
      }

      if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  }, [attendanceRecords, filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredRecords?.length / recordsPerPage);
  const paginatedRecords = filteredRecords?.slice(
    (currentPage - 1) * recordsPerPage,
    currentPage * recordsPerPage
  );

  // Calculate statistics
  const stats = useMemo(() => {
    const today = new Date()?.toISOString()?.split('T')?.[0];
    const todayRecords = attendanceRecords?.filter((record) => record?.date === today);

    const presentToday = todayRecords?.filter((record) => record?.status === 'present')?.length;
    const absentToday = todayRecords?.filter((record) => record?.status === 'absent')?.length;
    const lateToday = todayRecords?.filter((record) => record?.status === 'late')?.length;

    const attendanceRate = todayRecords?.length > 0 ?
    Math.round((presentToday + lateToday) / todayRecords?.length * 100) :
    0;

    const avgConfidence = attendanceRecords?.length > 0 ?
    Math.round(attendanceRecords?.reduce((sum, record) => sum + record?.confidence, 0) / attendanceRecords?.length) :
    0;

    return {
      totalRecords: attendanceRecords?.length,
      presentToday,
      absentToday,
      lateToday,
      attendanceRate,
      avgConfidence
    };
  }, [attendanceRecords]);

  // Event handlers
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      session: 'all',
      confidence: 'all',
      startDate: '',
      endDate: ''
    });
    setCurrentPage(1);
  };

  const handleSelectRecord = (recordId, isSelected) => {
    setSelectedRecords((prev) =>
    isSelected ?
    [...prev, recordId] :
    prev?.filter((id) => id !== recordId)
    );
  };

  const handleSelectAll = (isSelected) => {
    setSelectedRecords(isSelected ? paginatedRecords?.map((record) => record?.id) : []);
  };

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleEditRecord = (recordId, newStatus) => {
    // In a real app, this would update the backend
    console.log(`Updating record ${recordId} to status: ${newStatus}`);
  };

  const handleExport = async (exportConfig) => {
    // In a real app, this would generate and download the file
    console.log('Exporting with config:', exportConfig);

    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create mock download
    const blob = new Blob(['Mock attendance data'], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-records-${new Date()?.toISOString()?.split('T')?.[0]}.${exportConfig?.format === 'excel' ? 'xlsx' : exportConfig?.format}`;
    document.body?.appendChild(a);
    a?.click();
    document.body?.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleBulkAction = async (action, data) => {
    // In a real app, this would perform the bulk action
    console.log(`Performing bulk action: ${action}`, data);

    if (action === 'delete') {
      setSelectedRecords([]);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSelectedRecords([]);
  };

  const handleRecordsPerPageChange = (newRecordsPerPage) => {
    setRecordsPerPage(newRecordsPerPage);
    setCurrentPage(1);
    setSelectedRecords([]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Attendance Records</h1>
              <p className="text-muted-foreground">
                Comprehensive attendance history with advanced filtering and export capabilities
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => window.location.href = '/live-attendance-capture'}
                iconName="Camera"
                iconPosition="left">

                Live Capture
              </Button>
              <Button
                onClick={() => window.location.href = '/reports-and-analytics'}
                iconName="BarChart3"
                iconPosition="left">

                View Reports
              </Button>
            </div>
          </div>

          {/* Statistics */}
          <AttendanceStats stats={stats} />

          {/* Filter Controls */}
          <FilterControls
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            resultsCount={filteredRecords?.length}
            totalCount={attendanceRecords?.length} />


          {/* Export Controls */}
          <ExportControls
            selectedRecords={selectedRecords}
            onExport={handleExport} />


          {/* Bulk Actions */}
          <BulkActions
            selectedRecords={selectedRecords}
            onBulkAction={handleBulkAction}
            onClearSelection={() => setSelectedRecords([])} />


          {/* Attendance Table */}
          <AttendanceTable
            records={paginatedRecords}
            selectedRecords={selectedRecords}
            onSelectRecord={handleSelectRecord}
            onSelectAll={handleSelectAll}
            onSort={handleSort}
            sortConfig={sortConfig}
            onEditRecord={handleEditRecord} />


          {/* Pagination */}
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalRecords={filteredRecords?.length}
              recordsPerPage={recordsPerPage}
              onPageChange={handlePageChange}
              onRecordsPerPageChange={handleRecordsPerPageChange} />

          </div>
        </div>
      </main>
    </div>);

};

export default AttendanceRecords;