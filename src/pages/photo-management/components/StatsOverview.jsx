import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Photos',
      value: stats?.totalPhotos,
      icon: 'Images',
      color: 'text-primary bg-primary/10',
      change: `+${stats?.newPhotosThisWeek} this week`
    },
    {
      title: 'High Quality',
      value: stats?.highQualityPhotos,
      icon: 'Star',
      color: 'text-success bg-success/10',
      change: `${Math.round((stats?.highQualityPhotos / stats?.totalPhotos) * 100)}% of total`
    },
    {
      title: 'Recognition Ready',
      value: stats?.recognitionReady,
      icon: 'CheckCircle',
      color: 'text-accent bg-accent/10',
      change: `${Math.round((stats?.recognitionReady / stats?.totalPhotos) * 100)}% ready`
    },
    {
      title: 'Need Review',
      value: stats?.needReview,
      icon: 'AlertTriangle',
      color: 'text-warning bg-warning/10',
      change: stats?.needReview > 0 ? 'Requires attention' : 'All good'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat?.color}`}>
              <Icon name={stat?.icon} size={24} />
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-1">
              {stat?.value?.toLocaleString()}
            </h3>
            <p className="text-sm font-medium text-foreground mb-1">
              {stat?.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {stat?.change}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;