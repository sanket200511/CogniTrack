import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const SessionDetailsModal = ({ isOpen, onClose, session }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !session) return null;

  const formatTime = (time) => {
    return new Date(time)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const mockParticipants = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1630473147136-fedd85b45f25",
    avatarAlt: "Professional headshot of young woman with brown hair and friendly smile",
    status: "present",
    checkInTime: "09:15 AM",
    confidence: 94
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1567601266833-502b29406f53",
    avatarAlt: "Professional headshot of Asian man in dark suit with confident expression",
    status: "present",
    checkInTime: "09:12 AM",
    confidence: 89
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1507532459814-b32f63cf4497",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair and warm smile",
    status: "absent",
    checkInTime: null,
    confidence: null
  },
  {
    id: 4,
    name: "David Thompson",
    avatar: "https://images.unsplash.com/photo-1735181094336-7fa757df9622",
    avatarAlt: "Professional headshot of middle-aged man with beard in casual shirt",
    status: "present",
    checkInTime: "09:18 AM",
    confidence: 92
  },
  {
    id: 5,
    name: "Lisa Wang",
    avatar: "https://images.unsplash.com/photo-1684303243725-8e23818a281c",
    avatarAlt: "Professional headshot of Asian woman with short black hair and glasses",
    status: "late",
    checkInTime: "09:45 AM",
    confidence: 87
  }];


  const mockMetrics = {
    totalRecognitions: 156,
    successfulRecognitions: 148,
    failedRecognitions: 8,
    averageConfidence: 91.2,
    peakAttendanceTime: "09:15 AM",
    sessionDuration: "1h 45m"
  };

  const tabs = [
  { id: 'overview', label: 'Overview', icon: 'BarChart3' },
  { id: 'participants', label: 'Participants', icon: 'Users' },
  { id: 'metrics', label: 'Metrics', icon: 'TrendingUp' }];


  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'text-success bg-success/10';
      case 'absent':
        return 'text-error bg-error/10';
      case 'late':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return 'CheckCircle';
      case 'absent':
        return 'XCircle';
      case 'late':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">{session?.name}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {formatDate(session?.date)} • {formatTime(session?.startTime)} - {formatTime(session?.endTime)}
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="flex space-x-8 px-6">
            {tabs?.map((tab) =>
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
              activeTab === tab?.id ?
              'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`
              }>

                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            )}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'overview' &&
          <div className="space-y-6">
              {/* Session Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Users" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">Total Participants</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{session?.totalParticipants}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm font-medium text-foreground">Present</span>
                  </div>
                  <p className="text-2xl font-bold text-success">{session?.presentCount}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="XCircle" size={16} className="text-error" />
                    <span className="text-sm font-medium text-foreground">Absent</span>
                  </div>
                  <p className="text-2xl font-bold text-error">{session?.totalParticipants - session?.presentCount}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Target" size={16} className="text-accent" />
                    <span className="text-sm font-medium text-foreground">Accuracy</span>
                  </div>
                  <p className="text-2xl font-bold text-accent">{session?.accuracy}%</p>
                </div>
              </div>

              {/* Session Information */}
              <div className="bg-muted/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Session Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Description</p>
                      <p className="text-sm text-foreground">{session?.description || 'No description provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    session?.status === 'active' ? 'bg-success text-success-foreground' :
                    session?.status === 'completed' ? 'bg-muted text-muted-foreground' :
                    session?.status === 'paused' ? 'bg-secondary text-secondary-foreground' :
                    'bg-warning text-warning-foreground'}`
                    }>
                        {session?.status?.charAt(0)?.toUpperCase() + session?.status?.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Created</p>
                      <p className="text-sm text-foreground">
                        {new Date(session.createdAt || Date.now())?.toLocaleDateString('en-US')}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-sm text-foreground">{mockMetrics?.sessionDuration}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }

          {activeTab === 'participants' &&
          <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">Participant List</h3>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" iconName="Download">
                    Export List
                  </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                {mockParticipants?.map((participant) =>
              <div key={participant?.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Image
                    src={participant?.avatar}
                    alt={participant?.avatarAlt}
                    className="w-10 h-10 rounded-full object-cover" />

                      <div>
                        <p className="text-sm font-medium text-foreground">{participant?.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {participant?.checkInTime ? `Checked in at ${participant?.checkInTime}` : 'Not checked in'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      {participant?.confidence &&
                  <span className="text-xs text-muted-foreground">
                          {participant?.confidence}% confidence
                        </span>
                  }
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(participant?.status)}`}>
                        <Icon name={getStatusIcon(participant?.status)} size={12} className="mr-1" />
                        {participant?.status?.charAt(0)?.toUpperCase() + participant?.status?.slice(1)}
                      </span>
                    </div>
                  </div>
              )}
              </div>
            </div>
          }

          {activeTab === 'metrics' &&
          <div className="space-y-6">
              <h3 className="text-lg font-semibold text-foreground">Recognition Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Eye" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">Total Recognitions</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{mockMetrics?.totalRecognitions}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="CheckCircle" size={16} className="text-success" />
                    <span className="text-sm font-medium text-foreground">Successful</span>
                  </div>
                  <p className="text-2xl font-bold text-success">{mockMetrics?.successfulRecognitions}</p>
                </div>
                
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="XCircle" size={16} className="text-error" />
                    <span className="text-sm font-medium text-foreground">Failed</span>
                  </div>
                  <p className="text-2xl font-bold text-error">{mockMetrics?.failedRecognitions}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="text-md font-medium text-foreground mb-3">Performance Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Average Confidence</span>
                      <span className="text-sm font-medium text-foreground">{mockMetrics?.averageConfidence}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Success Rate</span>
                      <span className="text-sm font-medium text-foreground">
                        {Math.round(mockMetrics?.successfulRecognitions / mockMetrics?.totalRecognitions * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Peak Time</span>
                      <span className="text-sm font-medium text-foreground">{mockMetrics?.peakAttendanceTime}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-muted/30 rounded-lg p-4">
                  <h4 className="text-md font-medium text-foreground mb-3">Recognition Timeline</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">09:00 - 09:15</span>
                      <span className="text-foreground">12 recognitions</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">09:15 - 09:30</span>
                      <span className="text-foreground">28 recognitions</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">09:30 - 09:45</span>
                      <span className="text-foreground">8 recognitions</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">09:45 - 10:00</span>
                      <span className="text-foreground">4 recognitions</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button variant="outline" iconName="Download">
            Export Report
          </Button>
          <Button variant="default" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>);

};

export default SessionDetailsModal;