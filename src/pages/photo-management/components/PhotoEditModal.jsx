import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';


const PhotoEditModal = ({ photo, isOpen, onClose, onSave }) => {
  const [editedPhoto, setEditedPhoto] = useState(photo || {});
  const [rotation, setRotation] = useState(0);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);

  if (!isOpen || !photo) return null;

  const handleSave = () => {
    const updatedPhoto = {
      ...editedPhoto,
      name: editedPhoto?.name,
      rotation,
      brightness,
      contrast,
      lastModified: new Date()?.toISOString()
    };
    onSave(updatedPhoto);
    onClose();
  };

  const handleRotate = (degrees) => {
    setRotation(prev => (prev + degrees) % 360);
  };

  const resetAdjustments = () => {
    setRotation(0);
    setBrightness(100);
    setContrast(100);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg border border-border max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-foreground">Edit Photo</h2>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            onClick={onClose}
          />
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Photo Preview */}
          <div className="flex-1 p-6">
            <div className="bg-muted rounded-lg p-4 mb-4">
              <div className="aspect-square max-w-md mx-auto relative overflow-hidden rounded-lg">
                <Image
                  src={photo?.imageUrl}
                  alt={photo?.imageAlt}
                  className="w-full h-full object-cover"
                  style={{
                    transform: `rotate(${rotation}deg)`,
                    filter: `brightness(${brightness}%) contrast(${contrast}%)`
                  }}
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex justify-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="RotateCw"
                onClick={() => handleRotate(90)}
              >
                Rotate
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Crop"
              >
                Crop
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Zap"
              >
                Auto Enhance
              </Button>
            </div>
          </div>

          {/* Edit Controls */}
          <div className="w-full lg:w-80 p-6 border-t lg:border-t-0 lg:border-l border-border">
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <h3 className="font-medium text-foreground mb-3">Basic Information</h3>
                <Input
                  label="Name"
                  value={editedPhoto?.name || ''}
                  onChange={(e) => setEditedPhoto(prev => ({ ...prev, name: e?.target?.value }))}
                  placeholder="Enter person's name"
                />
              </div>

              {/* Adjustments */}
              <div>
                <h3 className="font-medium text-foreground mb-3">Adjustments</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Brightness: {brightness}%
                    </label>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e?.target?.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Contrast: {contrast}%
                    </label>
                    <input
                      type="range"
                      min="50"
                      max="150"
                      value={contrast}
                      onChange={(e) => setContrast(Number(e?.target?.value))}
                      className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RotateCcw"
                    onClick={resetAdjustments}
                    fullWidth
                  >
                    Reset Adjustments
                  </Button>
                </div>
              </div>

              {/* Quality Analysis */}
              <div>
                <h3 className="font-medium text-foreground mb-3">Quality Analysis</h3>
                <div className="bg-muted rounded-lg p-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Face Detection:</span>
                    <span className="text-success font-medium">✓ Detected</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Image Quality:</span>
                    <span className="text-warning font-medium">{photo?.qualityScore}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Lighting:</span>
                    <span className="text-success font-medium">Good</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={onClose}
                fullWidth
              >
                Cancel
              </Button>
              <Button
                variant="default"
                onClick={handleSave}
                fullWidth
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoEditModal;