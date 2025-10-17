import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SystemStatus = () => {
  const [systemHealth, setSystemHealth] = useState({
    camera: { status: 'online', lastCheck: new Date() },
    recognition: { status: 'online', lastCheck: new Date() },
    database: { status: 'online', lastCheck: new Date() },
    storage: { status: 'online', lastCheck: new Date() }
  });

  const [systemStats, setSystemStats] = useState({
    uptime: '2d 14h 32m',
    totalPhotos: 1247,
    recognitionRate: 94.2,
    lastBackup: new Date(Date.now() - 3600000) // 1 hour ago
  });

  useEffect(() => {
    // Simulate real-time status updates
    const interval = setInterval(() => {
      setSystemHealth(prev => ({
        ...prev,
        camera: { ...prev?.camera, lastCheck: new Date() },
        recognition: { ...prev?.recognition, lastCheck: new Date() },
        database: { ...prev?.database, lastCheck: new Date() },
        storage: { ...prev?.storage, lastCheck: new Date() }
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'text-success';
      case 'warning': return 'text-warning';
      case 'offline': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return 'CheckCircle';
      case 'warning': return 'AlertTriangle';
      case 'offline': return 'XCircle';
      default: return 'Circle';
    }
  };

  const formatLastCheck = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const systemComponents = [
    {
      name: 'Camera System',
      key: 'camera',
      icon: 'Camera',
      description: 'Webcam connectivity and video feed'
    },
    {
      name: 'Face Recognition',
      key: 'recognition',
      icon: 'ScanFace',
      description: 'AI recognition engine status'
    },
    {
      name: 'Database',
      key: 'database',
      icon: 'Database',
      description: 'Attendance data storage'
    },
    {
      name: 'File Storage',
      key: 'storage',
      icon: 'HardDrive',
      description: 'Photo and backup storage'
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">System Status</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-sm text-success font-medium">All Systems Online</span>
        </div>
      </div>
      {/* System Components Status */}
      <div className="space-y-4 mb-6">
        {systemComponents?.map((component) => {
          const status = systemHealth?.[component?.key];
          return (
            <div key={component?.key} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="flex items-center space-x-3">
                <Icon name={component?.icon} size={20} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium text-foreground">{component?.name}</p>
                  <p className="text-xs text-muted-foreground">{component?.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Icon 
                  name={getStatusIcon(status?.status)} 
                  size={16} 
                  className={getStatusColor(status?.status)} 
                />
                <span className={`text-xs font-medium ${getStatusColor(status?.status)}`}>
                  {status?.status?.charAt(0)?.toUpperCase() + status?.status?.slice(1)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {/* System Statistics */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">System Statistics</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-lg font-bold text-foreground">{systemStats?.uptime}</p>
            <p className="text-xs text-muted-foreground">System Uptime</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-lg font-bold text-foreground">{systemStats?.totalPhotos?.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">Total Photos</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-lg font-bold text-success">{systemStats?.recognitionRate}%</p>
            <p className="text-xs text-muted-foreground">Recognition Rate</p>
          </div>
          <div className="text-center p-3 bg-muted/30 rounded-lg">
            <p className="text-lg font-bold text-foreground">
              {formatLastCheck(systemStats?.lastBackup)}
            </p>
            <p className="text-xs text-muted-foreground">Last Backup</p>
          </div>
        </div>
      </div>
      {/* System Actions */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Last system check: {formatLastCheck(systemHealth?.camera?.lastCheck)}
          </span>
          <button className="text-sm text-primary hover:text-primary/80 font-medium">
            Run Diagnostics
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;