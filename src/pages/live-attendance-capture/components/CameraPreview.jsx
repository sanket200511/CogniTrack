import React, { useRef, useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraPreview = ({ 
  isSessionActive, 
  onFaceDetected, 
  recognitionSettings,
  sessionStats 
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [detectedFaces, setDetectedFaces] = useState([]);

  // Mock face detection data for demonstration
  const mockDetectedFaces = [
    {
      id: 1,
      name: "Sarah Johnson",
      confidence: 94.2,
      x: 120,
      y: 80,
      width: 180,
      height: 220,
      status: "recognized",
      timestamp: new Date()
    },
    {
      id: 2,
      name: "Michael Chen",
      confidence: 87.8,
      x: 350,
      y: 120,
      width: 160,
      height: 200,
      status: "recognized",
      timestamp: new Date()
    }
  ];

  useEffect(() => {
    if (isSessionActive) {
      startCamera();
      // Simulate face detection updates
      const interval = setInterval(() => {
        if (Math.random() > 0.7) {
          const randomFaces = mockDetectedFaces?.slice(0, Math.floor(Math.random() * 2) + 1);
          setDetectedFaces(randomFaces);
          randomFaces?.forEach(face => {
            if (onFaceDetected) {
              onFaceDetected(face);
            }
          });
        } else {
          setDetectedFaces([]);
        }
      }, 2000);

      return () => clearInterval(interval);
    } else {
      stopCamera();
    }
  }, [isSessionActive, onFaceDetected]);

  const startCamera = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const mediaStream = await navigator.mediaDevices?.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user'
        }
      });
      
      setStream(mediaStream);
      
      if (videoRef?.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions and refresh the page.');
      console.error('Camera error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream?.getTracks()?.forEach(track => track?.stop());
      setStream(null);
    }
    setDetectedFaces([]);
  };

  const drawFaceOverlays = () => {
    const canvas = canvasRef?.current;
    const video = videoRef?.current;
    
    if (!canvas || !video) return;
    
    const ctx = canvas?.getContext('2d');
    canvas.width = video?.videoWidth;
    canvas.height = video?.videoHeight;
    
    ctx?.clearRect(0, 0, canvas?.width, canvas?.height);
    
    detectedFaces?.forEach(face => {
      const { x, y, width, height, name, confidence, status } = face;
      
      // Draw bounding box
      ctx.strokeStyle = status === 'recognized' ? '#059669' : '#DC2626';
      ctx.lineWidth = 3;
      ctx?.strokeRect(x, y, width, height);
      
      // Draw label background
      const labelText = `${name} (${confidence?.toFixed(1)}%)`;
      ctx.font = '14px Inter, sans-serif';
      const textWidth = ctx?.measureText(labelText)?.width;
      
      ctx.fillStyle = status === 'recognized' ? '#059669' : '#DC2626';
      ctx?.fillRect(x, y - 30, textWidth + 16, 24);
      
      // Draw label text
      ctx.fillStyle = '#FFFFFF';
      ctx?.fillText(labelText, x + 8, y - 12);
      
      // Draw confidence indicator
      if (confidence >= recognitionSettings?.confidenceThreshold) {
        ctx.fillStyle = '#059669';
        ctx?.beginPath();
        ctx?.arc(x + width - 15, y + 15, 8, 0, 2 * Math.PI);
        ctx?.fill();
        
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px Inter, sans-serif';
        ctx?.fillText('✓', x + width - 19, y + 20);
      }
    });
  };

  useEffect(() => {
    if (isSessionActive && detectedFaces?.length > 0) {
      drawFaceOverlays();
    }
  }, [detectedFaces, isSessionActive, recognitionSettings?.confidenceThreshold]);

  if (error) {
    return (
      <div className="relative w-full h-96 bg-muted rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon name="AlertCircle" size={48} className="text-error mx-auto mb-4" />
          <p className="text-error font-medium mb-2">Camera Error</p>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button variant="outline" onClick={startCamera}>
            <Icon name="RefreshCw" size={16} className="mr-2" />
            Retry Camera
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full bg-card rounded-lg border border-border overflow-hidden">
      {/* Camera Status Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/30">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isSessionActive ? 'bg-success animate-pulse' : 'bg-muted-foreground'}`}></div>
          <span className="font-medium text-foreground">
            {isSessionActive ? 'Live Recognition Active' : 'Camera Standby'}
          </span>
        </div>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>Detected: {detectedFaces?.length}</span>
          <span>Threshold: {recognitionSettings?.confidenceThreshold}%</span>
        </div>
      </div>
      {/* Camera Feed Container */}
      <div className="relative aspect-video bg-black">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Icon name="Camera" size={48} className="text-muted-foreground mx-auto mb-4 animate-pulse" />
              <p className="text-muted-foreground">Initializing camera...</p>
            </div>
          </div>
        )}
        
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-cover"
          onLoadedMetadata={() => {
            if (videoRef?.current) {
              videoRef?.current?.play();
            }
          }}
        />
        
        {/* Face Detection Overlay Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ transform: 'scaleX(-1)' }}
        />
        
        {/* Recognition Status Overlay */}
        {isSessionActive && (
          <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="flex items-center space-x-2 text-white text-sm">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Scanning for faces...</span>
            </div>
          </div>
        )}
        
        {/* Session Stats Overlay */}
        {isSessionActive && (
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
            <div className="text-white text-sm space-y-1">
              <div>Present: {sessionStats?.presentCount}</div>
              <div>Total: {sessionStats?.totalRecognitions}</div>
            </div>
          </div>
        )}
        
        {/* No Camera Placeholder */}
        {!stream && !isLoading && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Icon name="Camera" size={64} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground font-medium mb-2">Camera Ready</p>
              <p className="text-sm text-muted-foreground">Start a session to begin recognition</p>
            </div>
          </div>
        )}
      </div>
      {/* Detection Info Footer */}
      <div className="p-4 bg-muted/30 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className="text-muted-foreground">
              Resolution: {stream ? '1280x720' : 'N/A'}
            </span>
            <span className="text-muted-foreground">
              FPS: {isSessionActive ? '30' : '0'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={16} className="text-warning" />
            <span className="text-muted-foreground">
              {isSessionActive ? 'Processing' : 'Idle'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraPreview;