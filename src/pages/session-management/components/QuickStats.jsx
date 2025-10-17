import React, { useMemo } from 'react';
import Icon from '../../../components/AppIcon';

const QuickStats = ({ sessions }) => {
  const stats = React.useMemo(() => {
    const activeSessions = sessions?.filter(s => s?.status === 'active')?.length;
    const scheduledSessions = sessions?.filter(s => s?.status === 'scheduled')?.length;
    const completedToday = sessions?.filter(s => {
      const today = new Date()?.toDateString();
      const sessionDate = new Date(s.date)?.toDateString();
      return sessionDate === today && s?.status === 'completed';
    })?.length;
    
    const totalParticipants = sessions?.reduce((sum, s) => sum + s?.totalParticipants, 0);
    const totalPresent = sessions?.reduce((sum, s) => sum + s?.presentCount, 0);
    const averageAttendance = totalParticipants > 0 ? Math.round((totalPresent / totalParticipants) * 100) : 0;

    return {
      activeSessions,
      scheduledSessions,
      completedToday,
      averageAttendance
    };
  }, [sessions]);

  const statCards = [
    {
      title: 'Active Sessions',
      value: stats?.activeSessions,
      icon: 'Play',
      color: 'text-success',
      bgColor: 'bg-success/10',
      description: 'Currently running'
    },
    {
      title: 'Scheduled Sessions',
      value: stats?.scheduledSessions,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      description: 'Upcoming sessions'
    },
    {
      title: 'Completed Today',
      value: stats?.completedToday,
      icon: 'CheckCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      description: 'Sessions finished'
    },
    {
      title: 'Average Attendance',
      value: `${stats?.averageAttendance}%`,
      icon: 'TrendingUp',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      description: 'Overall attendance rate'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              <p className="text-sm text-muted-foreground">{stat?.title}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{stat?.description}</p>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;