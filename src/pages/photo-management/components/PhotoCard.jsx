import React, { useState } from 'react';
import Image from '../../../components/AppImage';

import Button from '../../../components/ui/Button';

const PhotoCard = ({ photo, onEdit, onDelete, onQualityCheck }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getQualityColor = (score) => {
    if (score >= 85) return 'text-success bg-success/10';
    if (score >= 70) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getQualityLabel = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    return 'Poor';
  };

  return (
    <div 
      className="bg-card rounded-lg border border-border overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square">
        <Image
          src={photo?.imageUrl}
          alt={photo?.imageAlt}
          className="w-full h-full object-cover"
        />
        
        {/* Quality Badge */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-md text-xs font-medium ${getQualityColor(photo?.qualityScore)}`}>
          {photo?.qualityScore}%
        </div>

        {/* Action Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center space-x-2 transition-opacity duration-200">
            <Button
              variant="secondary"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(photo)}
              className="bg-white/90 hover:bg-white text-foreground"
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              onClick={() => onDelete(photo)}
              className="bg-white/90 hover:bg-white text-error"
            >
              Delete
            </Button>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1 truncate">{photo?.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">
          Uploaded: {new Date(photo.uploadDate)?.toLocaleDateString()}
        </p>
        
        <div className="flex items-center justify-between">
          <span className={`text-xs px-2 py-1 rounded-md font-medium ${getQualityColor(photo?.qualityScore)}`}>
            {getQualityLabel(photo?.qualityScore)}
          </span>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="Zap"
            onClick={() => onQualityCheck(photo)}
            className="text-muted-foreground hover:text-foreground"
          >
            Analyze
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PhotoCard;