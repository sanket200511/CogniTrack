import React from 'react';
import Icon from '../../../components/AppIcon';

const SystemPerformanceCard = () => {
  const performanceMetrics = [
    {
      label: 'Recognition Accuracy',
      value: '96.8%',
      status: 'excellent',
      icon: 'Target',
      description: 'Average face recognition accuracy'
    },
    {
      label: 'System Uptime',
      value: '99.9%',
      status: 'excellent',
      icon: 'Activity',
      description: 'System availability this month'
    },
    {
      label: 'Processing Speed',
      value: '0.3s',
      status: 'good',
      icon: 'Zap',
      description: 'Average face detection time'
    },
    {
      label: 'False Positives',
      value: '2.1%',
      status: 'warning',
      icon: 'AlertTriangle',
      description: 'Incorrect identifications'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-success bg-success/10';
      case 'good':
        return 'text-primary bg-primary/10';
      case 'warning':
        return 'text-warning bg-warning/10';
      case 'error':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIndicator = (status) => {
    switch (status) {
      case 'excellent':
        return 'bg-success';
      case 'good':
        return 'bg-primary';
      case 'warning':
        return 'bg-warning';
      case 'error':
        return 'bg-error';
      default:
        return 'bg-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon name="Settings" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">System Performance</h3>
          <p className="text-sm text-muted-foreground">Real-time system metrics and health</p>
        </div>
      </div>
      <div className="space-y-4">
        {performanceMetrics?.map((metric, index) => (
          <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${getStatusColor(metric?.status)}`}>
                <Icon name={metric?.icon} size={16} />
              </div>
              <div>
                <p className="font-medium text-foreground">{metric?.label}</p>
                <p className="text-sm text-muted-foreground">{metric?.description}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="text-lg font-bold text-foreground">{metric?.value}</span>
              <div className={`w-3 h-3 rounded-full ${getStatusIndicator(metric?.status)}`} />
            </div>
          </div>
        ))}
      </div>
      {/* System Health Summary */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
            <span className="text-sm font-medium text-foreground">System Status: Operational</span>
          </div>
          <div className="text-sm text-muted-foreground">
            Last updated: {new Date()?.toLocaleTimeString()}
          </div>
        </div>
        
        <div className="mt-3 bg-success/10 rounded-lg p-3">
          <div className="flex items-start space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
            <div className="text-sm">
              <p className="text-success font-medium">All systems operational</p>
              <p className="text-muted-foreground">
                Face recognition engine is running optimally with high accuracy rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemPerformanceCard;