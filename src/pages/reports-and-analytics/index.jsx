import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import AttendanceMetricsCard from './components/AttendanceMetricsCard';
import AttendanceChart from './components/AttendanceChart';
import ReportGenerationPanel from './components/ReportGenerationPanel';
import AnalyticsFilters from './components/AnalyticsFilters';
import SystemPerformanceCard from './components/SystemPerformanceCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ReportsAndAnalytics = () => {
  const [filters, setFilters] = useState({});
  const [currentView, setCurrentView] = useState('overview');

  // Mock data for attendance metrics
  const attendanceMetrics = [
    {
      title: 'Overall Attendance Rate',
      value: '87.5%',
      percentage: 87.5,
      trend: 5.2,
      icon: 'Users',
      color: 'primary'
    },
    {
      title: 'Present Today',
      value: '142',
      percentage: 89.3,
      trend: 3.1,
      icon: 'UserCheck',
      color: 'success'
    },
    {
      title: 'Average Daily Attendance',
      value: '156',
      percentage: 78.0,
      trend: -2.4,
      icon: 'Calendar',
      color: 'accent'
    },
    {
      title: 'Recognition Accuracy',
      value: '96.8%',
      percentage: 96.8,
      trend: 1.8,
      icon: 'Target',
      color: 'success'
    }
  ];

  // Mock data for charts
  const weeklyAttendanceData = [
    { name: 'Mon', value: 165 },
    { name: 'Tue', value: 142 },
    { name: 'Wed', value: 158 },
    { name: 'Thu', value: 171 },
    { name: 'Fri', value: 149 },
    { name: 'Sat', value: 89 },
    { name: 'Sun', value: 67 }
  ];

  const monthlyTrendData = [
    { name: 'Jan', value: 85.2 },
    { name: 'Feb', value: 87.1 },
    { name: 'Mar', value: 89.3 },
    { name: 'Apr', value: 86.7 },
    { name: 'May', value: 88.9 },
    { name: 'Jun', value: 91.2 },
    { name: 'Jul', value: 89.8 },
    { name: 'Aug', value: 87.5 },
    { name: 'Sep', value: 90.1 },
    { name: 'Oct', value: 87.5 }
  ];

  const departmentAttendanceData = [
    { name: 'Engineering', value: 92 },
    { name: 'Marketing', value: 88 },
    { name: 'Sales', value: 85 },
    { name: 'HR', value: 94 },
    { name: 'Finance', value: 90 }
  ];

  const peakHoursData = [
    { name: '8:00', value: 45 },
    { name: '9:00', value: 89 },
    { name: '10:00', value: 23 },
    { name: '11:00', value: 12 },
    { name: '12:00', value: 67 },
    { name: '13:00', value: 78 },
    { name: '14:00', value: 34 },
    { name: '15:00', value: 21 },
    { name: '16:00', value: 56 },
    { name: '17:00', value: 43 }
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In a real app, this would trigger data refetch
    console.log('Filters updated:', newFilters);
  };

  const handleExportData = () => {
    // Mock export functionality
    console.log('Exporting analytics data...');
  };

  const viewOptions = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'trends', label: 'Trends', icon: 'TrendingUp' },
    { id: 'departments', label: 'Departments', icon: 'Building' },
    { id: 'performance', label: 'Performance', icon: 'Activity' }
  ];

  useEffect(() => {
    document.title = 'Reports & Analytics - FaceTrack Attendance';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Reports & Analytics</h1>
              <p className="text-muted-foreground">
                Comprehensive attendance insights and reporting tools for institutional decision-making
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button
                variant="outline"
                onClick={handleExportData}
                iconName="Download"
                iconPosition="left"
              >
                Export Data
              </Button>
              <Button
                variant="default"
                onClick={() => window.location.href = '/dashboard'}
                iconName="LayoutDashboard"
                iconPosition="left"
              >
                Dashboard
              </Button>
            </div>
          </div>

          {/* View Navigation */}
          <div className="flex flex-wrap gap-2 mb-6">
            {viewOptions?.map((view) => (
              <Button
                key={view?.id}
                variant={currentView === view?.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCurrentView(view?.id)}
                iconName={view?.icon}
                iconPosition="left"
              >
                {view?.label}
              </Button>
            ))}
          </div>

          {/* Analytics Filters */}
          <div className="mb-8">
            <AnalyticsFilters onFiltersChange={handleFiltersChange} />
          </div>

          {/* Overview View */}
          {currentView === 'overview' && (
            <div className="space-y-8">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {attendanceMetrics?.map((metric, index) => (
                  <AttendanceMetricsCard
                    key={index}
                    title={metric?.title}
                    value={metric?.value}
                    percentage={metric?.percentage}
                    trend={metric?.trend}
                    icon={metric?.icon}
                    color={metric?.color}
                  />
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AttendanceChart
                  type="bar"
                  data={weeklyAttendanceData}
                  title="Weekly Attendance Overview"
                  height={300}
                />
                <AttendanceChart
                  type="pie"
                  data={departmentAttendanceData}
                  title="Department-wise Attendance"
                  height={300}
                />
              </div>

              {/* Report Generation and System Performance */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <ReportGenerationPanel />
                </div>
                <div>
                  <SystemPerformanceCard />
                </div>
              </div>
            </div>
          )}

          {/* Trends View */}
          {currentView === 'trends' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AttendanceChart
                  type="line"
                  data={monthlyTrendData}
                  title="Monthly Attendance Trends"
                  height={400}
                />
                <AttendanceChart
                  type="bar"
                  data={peakHoursData}
                  title="Peak Attendance Hours"
                  height={400}
                />
              </div>
              
              {/* Trend Analysis Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-card rounded-lg border border-border p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="TrendingUp" size={24} className="text-success" />
                    <h3 className="text-lg font-semibold text-foreground">Positive Trends</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• 5.2% increase in overall attendance</li>
                    <li>• Morning sessions showing improvement</li>
                    <li>• Recognition accuracy up by 1.8%</li>
                  </ul>
                </div>
                
                <div className="bg-card rounded-lg border border-border p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="AlertTriangle" size={24} className="text-warning" />
                    <h3 className="text-lg font-semibold text-foreground">Areas of Concern</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Weekend attendance declining</li>
                    <li>• Sales department below average</li>
                    <li>• Afternoon sessions need attention</li>
                  </ul>
                </div>
                
                <div className="bg-card rounded-lg border border-border p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Icon name="Target" size={24} className="text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">Recommendations</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Implement weekend incentives</li>
                    <li>• Focus on sales team engagement</li>
                    <li>• Optimize afternoon session timing</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Departments View */}
          {currentView === 'departments' && (
            <div className="space-y-8">
              <AttendanceChart
                type="bar"
                data={departmentAttendanceData}
                title="Department-wise Attendance Comparison"
                height={400}
              />
              
              {/* Department Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departmentAttendanceData?.map((dept, index) => (
                  <div key={index} className="bg-card rounded-lg border border-border p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">{dept?.name}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        dept?.value >= 90 ? 'bg-success/10 text-success' :
                        dept?.value >= 85 ? 'bg-primary/10 text-primary': 'bg-warning/10 text-warning'
                      }`}>
                        {dept?.value}%
                      </span>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total Employees</span>
                        <span className="text-foreground font-medium">
                          {Math.floor(Math.random() * 50) + 20}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Avg. Daily Present</span>
                        <span className="text-foreground font-medium">
                          {Math.floor((Math.floor(Math.random() * 50) + 20) * (dept?.value / 100))}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">This Month Trend</span>
                        <span className={`font-medium ${
                          Math.random() > 0.5 ? 'text-success' : 'text-error'
                        }`}>
                          {Math.random() > 0.5 ? '+' : '-'}{(Math.random() * 5)?.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance View */}
          {currentView === 'performance' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SystemPerformanceCard />
                <div className="bg-card rounded-lg border border-border p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Recognition Statistics</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Successful Recognitions</span>
                      <span className="text-foreground font-medium">2,847</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Failed Attempts</span>
                      <span className="text-foreground font-medium">63</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Manual Corrections</span>
                      <span className="text-foreground font-medium">18</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Average Confidence</span>
                      <span className="text-foreground font-medium">94.2%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ReportsAndAnalytics;