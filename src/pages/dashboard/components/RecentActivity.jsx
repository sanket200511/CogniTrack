import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const RecentActivity = () => {
  const recentAttendance = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1728694439890-d8ec102e3703",
    avatarAlt: "Professional headshot of young woman with brown hair in white blouse",
    timestamp: new Date(Date.now() - 300000), // 5 minutes ago
    confidence: 94.2,
    status: 'present',
    method: 'facial_recognition'
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
    avatarAlt: "Professional headshot of Asian man with glasses in dark suit",
    timestamp: new Date(Date.now() - 480000), // 8 minutes ago
    confidence: 87.8,
    status: 'present',
    method: 'facial_recognition'
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1630949018486-5582dd02684d",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair in blue blazer",
    timestamp: new Date(Date.now() - 720000), // 12 minutes ago
    confidence: 91.5,
    status: 'present',
    method: 'facial_recognition'
  },
  {
    id: 4,
    name: "David Thompson",
    avatar: "https://images.unsplash.com/photo-1735181094336-7fa757df9622",
    avatarAlt: "Professional headshot of middle-aged man with beard in gray shirt",
    timestamp: new Date(Date.now() - 900000), // 15 minutes ago
    confidence: 89.3,
    status: 'present',
    method: 'facial_recognition'
  },
  {
    id: 5,
    name: "Lisa Wang",
    avatar: "https://images.unsplash.com/photo-1597621969117-1a305d3e0c68",
    avatarAlt: "Professional headshot of Asian woman with short black hair in white top",
    timestamp: new Date(Date.now() - 1200000), // 20 minutes ago
    confidence: 92.7,
    status: 'present',
    method: 'facial_recognition'
  }];


  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return 'Just now';
    if (minutes === 1) return '1 minute ago';
    if (minutes < 60) return `${minutes} minutes ago`;

    const hours = Math.floor(minutes / 60);
    if (hours === 1) return '1 hour ago';
    return `${hours} hours ago`;
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 80) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Activity</h3>
        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {recentAttendance?.map((record) =>
        <div key={record?.id} className="flex items-center space-x-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
            <div className="relative">
              <Image
              src={record?.avatar}
              alt={record?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white flex items-center justify-center">
                <Icon name="Check" size={10} color="white" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-foreground truncate">
                  {record?.name}
                </p>
                <span className="text-xs text-muted-foreground">
                  {formatTimeAgo(record?.timestamp)}
                </span>
              </div>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-success font-medium">Present</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className={`text-xs font-medium ${getConfidenceColor(record?.confidence)}`}>
                  {record?.confidence}% confidence
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Icon name="Camera" size={16} className="text-muted-foreground" />
            </div>
          </div>
        )}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {recentAttendance?.length} recent check-ins
          </span>
          <div className="flex items-center space-x-1 text-success">
            <Icon name="TrendingUp" size={16} />
            <span className="font-medium">All successful</span>
          </div>
        </div>
      </div>
    </div>);

};

export default RecentActivity;