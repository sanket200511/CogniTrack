import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkUploadArea = ({ onUpload, isUploading }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e?.dataTransfer?.files);
    handleFiles(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e?.target?.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const imageFiles = files?.filter(file => file?.type?.startsWith('image/'));
    if (imageFiles?.length > 0) {
      onUpload(imageFiles);
      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  return (
    <div className="bg-card rounded-lg border-2 border-dashed border-border p-8">
      <div
        className={`relative transition-colors duration-200 ${
          isDragOver ? 'border-primary bg-primary/5' : ''
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Icon name="Upload" size={32} className="text-muted-foreground" />
            </div>
          </div>
          
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Upload Reference Photos
          </h3>
          
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Drag and drop multiple photos here, or click to browse. Supports JPG, PNG formats. 
            Recommended: Clear, front-facing photos with good lighting.
          </p>

          {isUploading && (
            <div className="mb-4">
              <div className="w-full bg-muted rounded-full h-2 mb-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-muted-foreground">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              variant="default"
              iconName="FolderOpen"
              onClick={() => fileInputRef?.current?.click()}
              disabled={isUploading}
            >
              Browse Files
            </Button>
            
            <Button
              variant="outline"
              iconName="Camera"
              disabled={isUploading}
            >
              Take Photo
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      </div>
      {/* Upload Guidelines */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="flex items-start space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Good Lighting</p>
            <p className="text-muted-foreground">Natural or bright indoor light</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Clear Face</p>
            <p className="text-muted-foreground">Front-facing, no obstructions</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-2">
          <Icon name="CheckCircle" size={16} className="text-success mt-0.5" />
          <div>
            <p className="font-medium text-foreground">High Quality</p>
            <p className="text-muted-foreground">Minimum 300x300 pixels</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkUploadArea;