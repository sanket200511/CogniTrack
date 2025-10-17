import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionCard = ({ session, onStart, onPause, onResume, onEnd, onEdit, onView }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'scheduled':
        return 'bg-warning text-warning-foreground';
      case 'paused':
        return 'bg-secondary text-secondary-foreground';
      case 'completed':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'Play';
      case 'scheduled':
        return 'Clock';
      case 'paused':
        return 'Pause';
      case 'completed':
        return 'CheckCircle';
      default:
        return 'Circle';
    }
  };

  const formatTime = (time) => {
    return new Date(time)?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-lg font-semibold text-foreground">{session?.name}</h3>
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(session?.status)}`}>
              <Icon name={getStatusIcon(session?.status)} size={12} className="mr-1" />
              {session?.status?.charAt(0)?.toUpperCase() + session?.status?.slice(1)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">{session?.description}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onEdit(session)}
          className="text-muted-foreground hover:text-foreground"
        >
          <Icon name="MoreVertical" size={16} />
        </Button>
      </div>
      {/* Session Details */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Date</p>
          <p className="text-sm font-medium text-foreground">{formatDate(session?.date)}</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Time</p>
          <p className="text-sm font-medium text-foreground">
            {formatTime(session?.startTime)} - {formatTime(session?.endTime)}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Participants</p>
          <p className="text-sm font-medium text-foreground">
            {session?.presentCount}/{session?.totalParticipants}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Accuracy</p>
          <p className="text-sm font-medium text-foreground">{session?.accuracy}%</p>
        </div>
      </div>
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Attendance Progress</span>
          <span>{Math.round((session?.presentCount / session?.totalParticipants) * 100)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(session?.presentCount / session?.totalParticipants) * 100}%` }}
          ></div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {session?.status === 'scheduled' && (
            <Button
              variant="default"
              size="sm"
              onClick={() => onStart(session)}
              iconName="Play"
              iconPosition="left"
            >
              Start Session
            </Button>
          )}
          {session?.status === 'active' && (
            <>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onPause(session)}
                iconName="Pause"
                iconPosition="left"
              >
                Pause
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onEnd(session)}
                iconName="Square"
                iconPosition="left"
              >
                End
              </Button>
            </>
          )}
          {session?.status === 'paused' && (
            <>
              <Button
                variant="default"
                size="sm"
                onClick={() => onResume(session)}
                iconName="Play"
                iconPosition="left"
              >
                Resume
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onEnd(session)}
                iconName="Square"
                iconPosition="left"
              >
                End
              </Button>
            </>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onView(session)}
          iconName="Eye"
          iconPosition="left"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default SessionCard;