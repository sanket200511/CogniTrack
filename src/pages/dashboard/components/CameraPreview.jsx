import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraPreview = () => {
  const [isActive, setIsActive] = useState(false);
  const [recognitionStatus, setRecognitionStatus] = useState('idle');
  const [detectedFaces, setDetectedFaces] = useState([]);
  const videoRef = useRef(null);

  const mockDetectedFaces = [
    {
      id: 1,
      name: "Sarah Johnson",
      confidence: 94.2,
      position: { x: 120, y: 80, width: 100, height: 120 },
      status: 'recognized'
    },
    {
      id: 2,
      name: "Michael Chen",
      confidence: 87.8,
      position: { x: 280, y: 100, width: 95, height: 115 },
      status: 'recognized'
    }
  ];

  const startCamera = async () => {
    try {
      setIsActive(true);
      setRecognitionStatus('active');
      // Simulate face detection after camera starts
      setTimeout(() => {
        setDetectedFaces(mockDetectedFaces);
      }, 2000);
    } catch (error) {
      console.error('Camera access failed:', error);
      setRecognitionStatus('error');
    }
  };

  const stopCamera = () => {
    setIsActive(false);
    setRecognitionStatus('idle');
    setDetectedFaces([]);
  };

  const getStatusColor = () => {
    switch (recognitionStatus) {
      case 'active': return 'text-success';
      case 'error': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusText = () => {
    switch (recognitionStatus) {
      case 'active': return 'Recognition Active';
      case 'error': return 'Camera Error';
      default: return 'Camera Inactive';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Live Camera Feed</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${recognitionStatus === 'active' ? 'bg-success' : 'bg-muted-foreground'}`}></div>
          <span className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </span>
        </div>
      </div>
      <div className="relative bg-muted rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
        {!isActive ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-16 h-16 bg-muted-foreground/20 rounded-full flex items-center justify-center mb-4">
              <Icon name="Camera" size={32} className="text-muted-foreground" />
            </div>
            <h4 className="text-lg font-medium text-foreground mb-2">Camera Preview</h4>
            <p className="text-sm text-muted-foreground mb-6">
              Start the camera to begin facial recognition and attendance tracking
            </p>
            <Button onClick={startCamera} iconName="Play" iconPosition="left">
              Start Camera
            </Button>
          </div>
        ) : (
          <div className="relative w-full h-full bg-gradient-to-br from-blue-900 to-purple-900">
            {/* Simulated video feed background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-800/50 to-purple-800/50"></div>
            
            {/* Face detection overlays */}
            {detectedFaces?.map((face) => (
              <div
                key={face?.id}
                className="absolute border-2 border-success rounded"
                style={{
                  left: `${(face?.position?.x / 640) * 100}%`,
                  top: `${(face?.position?.y / 480) * 100}%`,
                  width: `${(face?.position?.width / 640) * 100}%`,
                  height: `${(face?.position?.height / 480) * 100}%`,
                }}
              >
                <div className="absolute -top-8 left-0 bg-success text-white px-2 py-1 rounded text-xs font-medium">
                  {face?.name} ({face?.confidence}%)
                </div>
              </div>
            ))}

            {/* Recognition info overlay */}
            <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Scanning for faces...</span>
              </div>
            </div>

            {/* Control buttons */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <Button variant="secondary" size="sm" onClick={stopCamera} iconName="Square">
                Stop
              </Button>
              <Button size="sm" iconName="Users">
                Mark Present ({detectedFaces?.length})
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Recognition Statistics */}
      {isActive && (
        <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">{detectedFaces?.length}</p>
            <p className="text-xs text-muted-foreground">Faces Detected</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-success">{detectedFaces?.filter(f => f?.status === 'recognized')?.length}</p>
            <p className="text-xs text-muted-foreground">Recognized</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-foreground">
              {detectedFaces?.length > 0 ? Math.round(detectedFaces?.reduce((acc, f) => acc + f?.confidence, 0) / detectedFaces?.length) : 0}%
            </p>
            <p className="text-xs text-muted-foreground">Avg Confidence</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraPreview;