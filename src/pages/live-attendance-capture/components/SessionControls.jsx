import React from 'react';

import Button from '../../../components/ui/Button';

const SessionControls = ({
  isSessionActive,
  isPaused,
  sessionDuration,
  onStartSession,
  onPauseSession,
  onEndSession,
  sessionStats
}) => {
  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours?.toString()?.padStart(2, '0')}:${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
    }
    return `${minutes?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Session Control</h3>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${
          isSessionActive 
            ? isPaused 
              ? 'bg-warning/10 text-warning' :'bg-success/10 text-success' :'bg-muted text-muted-foreground'
        }`}>
          {isSessionActive ? (isPaused ? 'Paused' : 'Active') : 'Inactive'}
        </div>
      </div>
      {/* Session Timer */}
      <div className="text-center mb-6">
        <div className="text-3xl font-mono font-bold text-foreground mb-2">
          {formatDuration(sessionDuration)}
        </div>
        <p className="text-sm text-muted-foreground">Session Duration</p>
      </div>
      {/* Control Buttons */}
      <div className="space-y-3 mb-6">
        {!isSessionActive ? (
          <Button
            variant="default"
            fullWidth
            onClick={onStartSession}
            iconName="Play"
            iconPosition="left"
            className="h-12"
          >
            Start Recognition Session
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={isPaused ? "default" : "secondary"}
              onClick={onPauseSession}
              iconName={isPaused ? "Play" : "Pause"}
              iconPosition="left"
              className="h-12"
            >
              {isPaused ? 'Resume' : 'Pause'}
            </Button>
            <Button
              variant="destructive"
              onClick={onEndSession}
              iconName="Square"
              iconPosition="left"
              className="h-12"
            >
              End Session
            </Button>
          </div>
        )}
      </div>
      {/* Session Statistics */}
      <div className="space-y-4">
        <h4 className="font-medium text-foreground">Session Statistics</h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-success/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-success mb-1">
              {sessionStats?.presentCount}
            </div>
            <div className="text-sm text-success/80">Present</div>
          </div>
          
          <div className="bg-primary/10 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {sessionStats?.totalRecognitions}
            </div>
            <div className="text-sm text-primary/80">Total Scans</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted rounded-lg p-4 text-center">
            <div className="text-xl font-semibold text-foreground mb-1">
              {sessionStats?.uniquePersons}
            </div>
            <div className="text-sm text-muted-foreground">Unique Persons</div>
          </div>
          
          <div className="bg-muted rounded-lg p-4 text-center">
            <div className="text-xl font-semibold text-foreground mb-1">
              {sessionStats?.averageConfidence}%
            </div>
            <div className="text-sm text-muted-foreground">Avg Confidence</div>
          </div>
        </div>
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="font-medium text-foreground mb-3">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Users"
            iconPosition="left"
            onClick={() => window.location.href = '/attendance-records'}
          >
            View Records
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="BarChart3"
            iconPosition="left"
            onClick={() => window.location.href = '/reports-and-analytics'}
          >
            Analytics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SessionControls;