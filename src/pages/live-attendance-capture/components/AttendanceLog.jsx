import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const AttendanceLog = ({ 
  attendanceEntries, 
  onManualCorrection,
  onRemoveEntry 
}) => {
  const formatTime = (date) => {
    return new Date(date)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'text-success bg-success/10';
      case 'absent':
        return 'text-error bg-error/10';
      case 'pending':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 75) return 'text-warning';
    return 'text-error';
  };

  if (attendanceEntries?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-8">
        <div className="text-center">
          <Icon name="Clock" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No Recognition Activity</h3>
          <p className="text-muted-foreground">
            Start a session to begin tracking attendance. Recognized faces will appear here in real-time.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Clock" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Real-time Attendance Log</h3>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span>Live Updates</span>
        </div>
      </div>
      {/* Attendance Entries */}
      <div className="max-h-96 overflow-y-auto">
        <div className="divide-y divide-border">
          {attendanceEntries?.map((entry, index) => (
            <div key={entry?.id} className="p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  {/* Profile Image */}
                  <div className="relative">
                    <Image
                      src={entry?.avatar}
                      alt={entry?.avatarAlt}
                      className="w-12 h-12 rounded-full object-cover border-2 border-border"
                    />
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                      entry?.status === 'present' ? 'bg-success' : 
                      entry?.status === 'absent' ? 'bg-error' : 'bg-warning'
                    }`}></div>
                  </div>

                  {/* Person Info */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-medium text-foreground">{entry?.name}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(entry?.status)}`}>
                        {entry?.status?.charAt(0)?.toUpperCase() + entry?.status?.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={14} />
                        <span>{formatTime(entry?.timestamp)}</span>
                      </span>
                      <span className={`flex items-center space-x-1 ${getConfidenceColor(entry?.confidence)}`}>
                        <Icon name="Target" size={14} />
                        <span>{entry?.confidence?.toFixed(1)}%</span>
                      </span>
                      {entry?.isManualCorrection && (
                        <span className="flex items-center space-x-1 text-primary">
                          <Icon name="Edit" size={14} />
                          <span>Manual</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  {entry?.status === 'present' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onManualCorrection(entry?.id, 'absent')}
                      iconName="UserX"
                      className="text-error hover:text-error"
                    >
                      Mark Absent
                    </Button>
                  )}
                  {entry?.status === 'absent' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onManualCorrection(entry?.id, 'present')}
                      iconName="UserCheck"
                      className="text-success hover:text-success"
                    >
                      Mark Present
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveEntry(entry?.id)}
                    iconName="Trash2"
                    className="text-error hover:text-error"
                  />
                </div>
              </div>

              {/* Additional Info */}
              {entry?.notes && (
                <div className="mt-3 p-3 bg-muted/50 rounded-md">
                  <p className="text-sm text-muted-foreground">{entry?.notes}</p>
                </div>
              )}

              {/* Recognition Details */}
              {index === 0 && (
                <div className="mt-3 flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Zap" size={12} />
                    <span>Processing Time: {entry?.processingTime}ms</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>Face Quality: {entry?.faceQuality}</span>
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Footer Actions */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {attendanceEntries?.length} recognition{attendanceEntries?.length !== 1 ? 's' : ''} in this session
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/attendance-records'}
              iconName="FileText"
              iconPosition="left"
            >
              View All Records
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.location.href = '/reports-and-analytics'}
              iconName="Download"
              iconPosition="left"
            >
              Export Data
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceLog;