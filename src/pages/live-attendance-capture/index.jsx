import React, { useState, useEffect, useCallback } from 'react';
import Header from '../../components/ui/Header';
import CameraPreview from './components/CameraPreview';
import SessionControls from './components/SessionControls';
import RecognitionSettings from './components/RecognitionSettings';
import AttendanceLog from './components/AttendanceLog';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LiveAttendanceCapture = () => {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sessionDuration, setSessionDuration] = useState(0);
  const [attendanceEntries, setAttendanceEntries] = useState([]);
  const [sessionStats, setSessionStats] = useState({
    presentCount: 0,
    totalRecognitions: 0,
    uniquePersons: 0,
    averageConfidence: 0
  });

  const [recognitionSettings, setRecognitionSettings] = useState({
    confidenceThreshold: 85,
    detectionSensitivity: 7,
    detectionMode: 'continuous',
    processingQuality: 'medium',
    detectionInterval: 3,
    multipleFaceDetection: true,
    autoMarkAttendance: true,
    showConfidenceScores: true,
    audioNotifications: false
  });

  // Mock attendance data for demonstration
  const mockAttendanceEntries = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1630473147136-fedd85b45f25",
    avatarAlt: "Professional headshot of young woman with brown hair and friendly smile",
    status: "present",
    confidence: 94.2,
    timestamp: new Date(Date.now() - 30000),
    processingTime: 245,
    faceQuality: "Excellent",
    isManualCorrection: false
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
    avatarAlt: "Professional headshot of Asian man with glasses and business attire",
    status: "present",
    confidence: 87.8,
    timestamp: new Date(Date.now() - 120000),
    processingTime: 189,
    faceQuality: "Good",
    isManualCorrection: false
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    avatar: "https://images.unsplash.com/photo-1734456611474-13245d164868",
    avatarAlt: "Professional headshot of Hispanic woman with long dark hair in business suit",
    status: "present",
    confidence: 91.5,
    timestamp: new Date(Date.now() - 180000),
    processingTime: 203,
    faceQuality: "Excellent",
    isManualCorrection: false
  },
  {
    id: 4,
    name: "David Thompson",
    avatar: "https://images.unsplash.com/photo-1735181094336-7fa757df9622",
    avatarAlt: "Professional headshot of middle-aged man with beard and casual shirt",
    status: "present",
    confidence: 76.3,
    timestamp: new Date(Date.now() - 240000),
    processingTime: 312,
    faceQuality: "Fair",
    isManualCorrection: true,
    notes: "Manually corrected due to low lighting conditions"
  }];


  // Session timer effect
  useEffect(() => {
    let interval = null;
    if (isSessionActive && !isPaused) {
      interval = setInterval(() => {
        setSessionDuration((duration) => duration + 1);
      }, 1000);
    } else if (!isSessionActive) {
      setSessionDuration(0);
    }
    return () => clearInterval(interval);
  }, [isSessionActive, isPaused]);

  // Initialize mock data when session starts
  useEffect(() => {
    if (isSessionActive) {
      setAttendanceEntries(mockAttendanceEntries);
      updateSessionStats(mockAttendanceEntries);
    } else {
      setAttendanceEntries([]);
      setSessionStats({
        presentCount: 0,
        totalRecognitions: 0,
        uniquePersons: 0,
        averageConfidence: 0
      });
    }
  }, [isSessionActive]);

  const updateSessionStats = (entries) => {
    const presentEntries = entries?.filter((entry) => entry?.status === 'present');
    const totalConfidence = entries?.reduce((sum, entry) => sum + entry?.confidence, 0);
    const uniqueNames = new Set(entries.map((entry) => entry.name));

    setSessionStats({
      presentCount: presentEntries?.length,
      totalRecognitions: entries?.length,
      uniquePersons: uniqueNames?.size,
      averageConfidence: entries?.length > 0 ? Math.round(totalConfidence / entries?.length) : 0
    });
  };

  const handleStartSession = () => {
    setIsSessionActive(true);
    setIsPaused(false);
    setSessionDuration(0);
  };

  const handlePauseSession = () => {
    setIsPaused(!isPaused);
  };

  const handleEndSession = () => {
    setIsSessionActive(false);
    setIsPaused(false);
    setSessionDuration(0);
  };

  const handleFaceDetected = useCallback((faceData) => {
    if (!recognitionSettings?.autoMarkAttendance) return;

    if (faceData?.confidence >= recognitionSettings?.confidenceThreshold) {
      const newEntry = {
        id: Date.now(),
        name: faceData?.name,
        avatar: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000)}?w=150&h=150&fit=crop&crop=face`,
        avatarAlt: `Professional headshot of ${faceData?.name}`,
        status: 'present',
        confidence: faceData?.confidence,
        timestamp: new Date(),
        processingTime: Math.floor(Math.random() * 200) + 150,
        faceQuality: faceData?.confidence > 90 ? 'Excellent' : faceData?.confidence > 80 ? 'Good' : 'Fair',
        isManualCorrection: false
      };

      setAttendanceEntries((prev) => {
        const updated = [newEntry, ...prev];
        updateSessionStats(updated);
        return updated;
      });

      if (recognitionSettings?.audioNotifications) {
        // Play notification sound (would be implemented with actual audio)
        console.log('Playing notification sound for:', faceData?.name);
      }
    }
  }, [recognitionSettings]);

  const handleManualCorrection = (entryId, newStatus) => {
    setAttendanceEntries((prev) => {
      const updated = prev?.map((entry) =>
      entry?.id === entryId ?
      { ...entry, status: newStatus, isManualCorrection: true } :
      entry
      );
      updateSessionStats(updated);
      return updated;
    });
  };

  const handleRemoveEntry = (entryId) => {
    setAttendanceEntries((prev) => {
      const updated = prev?.filter((entry) => entry?.id !== entryId);
      updateSessionStats(updated);
      return updated;
    });
  };

  const handleSettingsChange = (newSettings) => {
    setRecognitionSettings(newSettings);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                <Icon name="Camera" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Live Attendance Capture</h1>
                <p className="text-muted-foreground">
                  Real-time facial recognition and automatic attendance marking
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                onClick={() => window.location.href = '/photo-management'}
                iconName="Images"
                iconPosition="left">

                Manage Photos
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = '/session-management'}
                iconName="Calendar"
                iconPosition="left">

                Sessions
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Camera Preview - Takes up most space */}
            <div className="xl:col-span-2">
              <CameraPreview
                isSessionActive={isSessionActive && !isPaused}
                onFaceDetected={handleFaceDetected}
                recognitionSettings={recognitionSettings}
                sessionStats={sessionStats} />

            </div>

            {/* Control Panel */}
            <div className="xl:col-span-1 space-y-6">
              <SessionControls
                isSessionActive={isSessionActive}
                isPaused={isPaused}
                sessionDuration={sessionDuration}
                onStartSession={handleStartSession}
                onPauseSession={handlePauseSession}
                onEndSession={handleEndSession}
                sessionStats={sessionStats} />


              <RecognitionSettings
                settings={recognitionSettings}
                onSettingsChange={handleSettingsChange}
                isSessionActive={isSessionActive} />

            </div>

            {/* Attendance Log */}
            <div className="xl:col-span-1">
              <AttendanceLog
                attendanceEntries={attendanceEntries}
                onManualCorrection={handleManualCorrection}
                onRemoveEntry={handleRemoveEntry} />

            </div>
          </div>

          {/* System Status Bar */}
          <div className="mt-8 bg-card rounded-lg border border-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isSessionActive ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`}></div>
                  <span className="text-sm font-medium text-foreground">
                    System Status: {isSessionActive ? 'Active' : 'Standby'}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  OpenCV.js: Ready
                </div>
                <div className="text-sm text-muted-foreground">
                  Camera: {isSessionActive ? 'Connected' : 'Standby'}
                </div>
              </div>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>Last Update: {new Date()?.toLocaleTimeString()}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location?.reload()}
                  iconName="RefreshCw"
                  iconPosition="left">

                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>);

};

export default LiveAttendanceCapture;