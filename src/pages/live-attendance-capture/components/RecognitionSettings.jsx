import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';


const RecognitionSettings = ({ 
  settings, 
  onSettingsChange,
  isSessionActive 
}) => {
  const handleSettingChange = (key, value) => {
    onSettingsChange({
      ...settings,
      [key]: value
    });
  };

  const detectionModeOptions = [
    { value: 'continuous', label: 'Continuous Detection' },
    { value: 'interval', label: 'Interval Detection' },
    { value: 'manual', label: 'Manual Trigger' }
  ];

  const qualityOptions = [
    { value: 'high', label: 'High Quality (Slower)' },
    { value: 'medium', label: 'Medium Quality' },
    { value: 'fast', label: 'Fast Detection (Lower Quality)' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recognition Settings</h3>
        <Icon name="Settings" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-6">
        {/* Confidence Threshold */}
        <div>
          <Input
            label="Confidence Threshold"
            type="range"
            min="50"
            max="99"
            value={settings?.confidenceThreshold}
            onChange={(e) => handleSettingChange('confidenceThreshold', parseInt(e?.target?.value))}
            disabled={isSessionActive}
            description={`Current: ${settings?.confidenceThreshold}% - Higher values reduce false positives`}
            className="mb-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Less Strict (50%)</span>
            <span>More Strict (99%)</span>
          </div>
        </div>

        {/* Detection Sensitivity */}
        <div>
          <Input
            label="Detection Sensitivity"
            type="range"
            min="1"
            max="10"
            value={settings?.detectionSensitivity}
            onChange={(e) => handleSettingChange('detectionSensitivity', parseInt(e?.target?.value))}
            disabled={isSessionActive}
            description={`Level ${settings?.detectionSensitivity} - Affects how quickly faces are detected`}
            className="mb-2"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Low Sensitivity</span>
            <span>High Sensitivity</span>
          </div>
        </div>

        {/* Detection Mode */}
        <Select
          label="Detection Mode"
          options={detectionModeOptions}
          value={settings?.detectionMode}
          onChange={(value) => handleSettingChange('detectionMode', value)}
          disabled={isSessionActive}
          description="How often to perform face recognition"
        />

        {/* Processing Quality */}
        <Select
          label="Processing Quality"
          options={qualityOptions}
          value={settings?.processingQuality}
          onChange={(value) => handleSettingChange('processingQuality', value)}
          disabled={isSessionActive}
          description="Balance between accuracy and speed"
        />

        {/* Detection Interval (only show if interval mode) */}
        {settings?.detectionMode === 'interval' && (
          <Input
            label="Detection Interval (seconds)"
            type="number"
            min="1"
            max="60"
            value={settings?.detectionInterval}
            onChange={(e) => handleSettingChange('detectionInterval', parseInt(e?.target?.value))}
            disabled={isSessionActive}
            description="Time between automatic detections"
          />
        )}

        {/* Advanced Options */}
        <div className="space-y-4">
          <h4 className="font-medium text-foreground">Advanced Options</h4>
          
          <Checkbox
            label="Multiple Face Detection"
            description="Detect and recognize multiple faces simultaneously"
            checked={settings?.multipleFaceDetection}
            onChange={(e) => handleSettingChange('multipleFaceDetection', e?.target?.checked)}
            disabled={isSessionActive}
          />

          <Checkbox
            label="Auto-mark Attendance"
            description="Automatically mark attendance when confidence threshold is met"
            checked={settings?.autoMarkAttendance}
            onChange={(e) => handleSettingChange('autoMarkAttendance', e?.target?.checked)}
            disabled={isSessionActive}
          />

          <Checkbox
            label="Show Confidence Scores"
            description="Display confidence percentages on face detection boxes"
            checked={settings?.showConfidenceScores}
            onChange={(e) => handleSettingChange('showConfidenceScores', e?.target?.checked)}
          />

          <Checkbox
            label="Audio Notifications"
            description="Play sound when attendance is marked"
            checked={settings?.audioNotifications}
            onChange={(e) => handleSettingChange('audioNotifications', e?.target?.checked)}
          />
        </div>

        {/* Performance Info */}
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-foreground mb-1">Performance Tips</p>
              <ul className="text-muted-foreground space-y-1">
                <li>• Higher confidence thresholds improve accuracy</li>
                <li>• Fast processing mode works better on slower devices</li>
                <li>• Interval mode conserves system resources</li>
                <li>• Good lighting improves recognition accuracy</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Reset to Defaults */}
        <Button
          variant="outline"
          fullWidth
          onClick={() => onSettingsChange({
            confidenceThreshold: 85,
            detectionSensitivity: 7,
            detectionMode: 'continuous',
            processingQuality: 'medium',
            detectionInterval: 3,
            multipleFaceDetection: true,
            autoMarkAttendance: true,
            showConfidenceScores: true,
            audioNotifications: false
          })}
          disabled={isSessionActive}
          iconName="RotateCcw"
          iconPosition="left"
        >
          Reset to Defaults
        </Button>
      </div>
    </div>
  );
};

export default RecognitionSettings;