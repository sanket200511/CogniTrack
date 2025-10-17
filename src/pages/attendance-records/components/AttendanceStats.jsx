import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Records',
      value: stats?.totalRecords?.toLocaleString(),
      icon: 'FileText',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Present Today',
      value: stats?.presentToday?.toLocaleString(),
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'Absent Today',
      value: stats?.absentToday?.toLocaleString(),
      icon: 'XCircle',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      title: 'Late Arrivals',
      value: stats?.lateToday?.toLocaleString(),
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Attendance Rate',
      value: `${stats?.attendanceRate}%`,
      icon: 'TrendingUp',
      color: stats?.attendanceRate >= 80 ? 'text-success' : stats?.attendanceRate >= 60 ? 'text-warning' : 'text-error',
      bgColor: stats?.attendanceRate >= 80 ? 'bg-success/10' : stats?.attendanceRate >= 60 ? 'bg-warning/10' : 'bg-error/10'
    },
    {
      title: 'Avg. Confidence',
      value: `${stats?.avgConfidence}%`,
      icon: 'Target',
      color: stats?.avgConfidence >= 90 ? 'text-success' : stats?.avgConfidence >= 70 ? 'text-warning' : 'text-error',
      bgColor: stats?.avgConfidence >= 90 ? 'bg-success/10' : stats?.avgConfidence >= 70 ? 'bg-warning/10' : 'bg-error/10'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat?.title}</p>
              <p className="text-2xl font-semibold text-foreground">{stat?.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AttendanceStats;