import React from 'react';
import Header from '../../components/ui/Header';
import MetricCard from './components/MetricCard';
import CameraPreview from './components/CameraPreview';
import RecentActivity from './components/RecentActivity';
import QuickActions from './components/QuickActions';
import SystemStatus from './components/SystemStatus';

const Dashboard = () => {
  const todayStats = {
    totalPresent: 127,
    totalRegistered: 150,
    attendanceRate: 84.7,
    activeSessions: 3
  };

  const systemMetrics = [
    {
      title: "Today\'s Attendance",
      value: `${todayStats?.totalPresent}/${todayStats?.totalRegistered}`,
      subtitle: `${todayStats?.attendanceRate}% attendance rate`,
      icon: "Users",
      color: "primary",
      trend: { type: 'up', value: 5.2 }
    },
    {
      title: "Recognition Accuracy",
      value: "94.2%",
      subtitle: "Average confidence score",
      icon: "ScanFace",
      color: "success",
      trend: { type: 'up', value: 2.1 }
    },
    {
      title: "Active Sessions",
      value: todayStats?.activeSessions,
      subtitle: "Currently running",
      icon: "Clock",
      color: "warning"
    },
    {
      title: "System Status",
      value: "Online",
      subtitle: "All systems operational",
      icon: "CheckCircle",
      color: "success"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Welcome back! Here's an overview of your attendance system performance.
            </p>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {systemMetrics?.map((metric, index) => (
              <MetricCard
                key={index}
                title={metric?.title}
                value={metric?.value}
                subtitle={metric?.subtitle}
                icon={metric?.icon}
                color={metric?.color}
                trend={metric?.trend}
              />
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Camera Preview - Takes up 2 columns on large screens */}
            <div className="lg:col-span-2">
              <CameraPreview />
            </div>

            {/* System Status - Takes up 1 column */}
            <div className="lg:col-span-1">
              <SystemStatus />
            </div>
          </div>

          {/* Secondary Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Activity */}
            <RecentActivity />

            {/* Quick Actions */}
            <QuickActions />
          </div>

          {/* Footer Stats */}
          <div className="mt-8 pt-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-foreground">1,247</p>
                <p className="text-sm text-muted-foreground">Total Photos Stored</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">15,892</p>
                <p className="text-sm text-muted-foreground">Attendance Records</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">99.8%</p>
                <p className="text-sm text-muted-foreground">System Uptime</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;