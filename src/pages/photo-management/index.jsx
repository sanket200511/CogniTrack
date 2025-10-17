import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import PhotoCard from './components/PhotoCard';
import BulkUploadArea from './components/BulkUploadArea';
import SearchAndFilter from './components/SearchAndFilter';
import PhotoEditModal from './components/PhotoEditModal';
import StatsOverview from './components/StatsOverview';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const PhotoManagement = () => {
  const [photos, setPhotos] = useState([]);
  const [filteredPhotos, setFilteredPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Mock data for reference photos
  const mockPhotos = [
  {
    id: 1,
    name: "Sarah Johnson",
    imageUrl: "https://images.unsplash.com/photo-1726576040516-2a570b1c5ffe",
    imageAlt: "Professional headshot of young woman with brown hair and warm smile in business attire",
    uploadDate: "2024-10-10T09:30:00Z",
    qualityScore: 92,
    lastModified: "2024-10-10T09:30:00Z",
    fileSize: "2.4 MB",
    dimensions: "1200x1200"
  },
  {
    id: 2,
    name: "Michael Chen",
    imageUrl: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
    imageAlt: "Professional portrait of Asian man with glasses and friendly expression in casual shirt",
    uploadDate: "2024-10-09T14:15:00Z",
    qualityScore: 88,
    lastModified: "2024-10-09T14:15:00Z",
    fileSize: "1.8 MB",
    dimensions: "1024x1024"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    imageUrl: "https://images.unsplash.com/photo-1563220599-bc8cb877de5d",
    imageAlt: "Clear headshot of Hispanic woman with long dark hair and professional appearance",
    uploadDate: "2024-10-08T11:45:00Z",
    qualityScore: 95,
    lastModified: "2024-10-08T11:45:00Z",
    fileSize: "3.1 MB",
    dimensions: "1400x1400"
  },
  {
    id: 4,
    name: "David Thompson",
    imageUrl: "https://images.unsplash.com/photo-1714974528889-d51109fb6ae9",
    imageAlt: "Professional photo of middle-aged man with beard and confident smile in business suit",
    uploadDate: "2024-10-07T16:20:00Z",
    qualityScore: 76,
    lastModified: "2024-10-07T16:20:00Z",
    fileSize: "2.0 MB",
    dimensions: "1100x1100"
  },
  {
    id: 5,
    name: "Lisa Wang",
    imageUrl: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
    imageAlt: "Portrait of young Asian woman with short black hair and bright smile in casual attire",
    uploadDate: "2024-10-06T10:30:00Z",
    qualityScore: 89,
    lastModified: "2024-10-06T10:30:00Z",
    fileSize: "2.2 MB",
    dimensions: "1200x1200"
  },
  {
    id: 6,
    name: "James Wilson",
    imageUrl: "https://images.unsplash.com/photo-1677184460450-c03fba22ee97",
    imageAlt: "Clear headshot of young man with brown hair and friendly expression in casual shirt",
    uploadDate: "2024-10-05T13:10:00Z",
    qualityScore: 82,
    lastModified: "2024-10-05T13:10:00Z",
    fileSize: "1.9 MB",
    dimensions: "1050x1050"
  },
  {
    id: 7,
    name: "Maria Garcia",
    imageUrl: "https://images.unsplash.com/photo-1505499663565-1ec2a8397f5b",
    imageAlt: "Professional portrait of woman with curly hair and warm smile in business attire",
    uploadDate: "2024-10-04T15:45:00Z",
    qualityScore: 91,
    lastModified: "2024-10-04T15:45:00Z",
    fileSize: "2.7 MB",
    dimensions: "1300x1300"
  },
  {
    id: 8,
    name: "Robert Kim",
    imageUrl: "https://images.unsplash.com/photo-1709148910190-e4d26def7f7f",
    imageAlt: "Professional headshot of man with dark hair and confident expression in formal attire",
    uploadDate: "2024-10-03T09:20:00Z",
    qualityScore: 67,
    lastModified: "2024-10-03T09:20:00Z",
    fileSize: "1.6 MB",
    dimensions: "900x900"
  }];


  // Statistics calculation
  const stats = {
    totalPhotos: mockPhotos?.length,
    highQualityPhotos: mockPhotos?.filter((p) => p?.qualityScore >= 85)?.length,
    recognitionReady: mockPhotos?.filter((p) => p?.qualityScore >= 70)?.length,
    needReview: mockPhotos?.filter((p) => p?.qualityScore < 70)?.length,
    newPhotosThisWeek: 3
  };

  useEffect(() => {
    setPhotos(mockPhotos);
    setFilteredPhotos(mockPhotos);
  }, []);

  const handleSearch = (searchTerm) => {
    let filtered = photos?.filter((photo) =>
    photo?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    );
    setFilteredPhotos(filtered);
  };

  const handleFilter = (filters) => {
    let filtered = [...photos];

    // Quality filter
    if (filters?.quality !== 'all') {
      switch (filters?.quality) {
        case 'excellent':
          filtered = filtered?.filter((p) => p?.qualityScore >= 85);
          break;
        case 'good':
          filtered = filtered?.filter((p) => p?.qualityScore >= 70 && p?.qualityScore < 85);
          break;
        case 'poor':
          filtered = filtered?.filter((p) => p?.qualityScore < 70);
          break;
      }
    }

    // Date filter
    if (filters?.date !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      switch (filters?.date) {
        case 'today':
          filtered = filtered?.filter((p) => new Date(p.uploadDate) >= today);
          break;
        case 'week':
          const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
          filtered = filtered?.filter((p) => new Date(p.uploadDate) >= weekAgo);
          break;
        case 'month':
          const monthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
          filtered = filtered?.filter((p) => new Date(p.uploadDate) >= monthAgo);
          break;
      }
    }

    // Sort
    switch (filters?.sort) {
      case 'name':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'name-desc':
        filtered?.sort((a, b) => b?.name?.localeCompare(a?.name));
        break;
      case 'date':
        filtered?.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
        break;
      case 'date-desc':
        filtered?.sort((a, b) => new Date(a.uploadDate) - new Date(b.uploadDate));
        break;
      case 'quality':
        filtered?.sort((a, b) => b?.qualityScore - a?.qualityScore);
        break;
      case 'quality-desc':
        filtered?.sort((a, b) => a?.qualityScore - b?.qualityScore);
        break;
    }

    setFilteredPhotos(filtered);
  };

  const handleUpload = (files) => {
    setIsUploading(true);

    // Simulate upload process
    setTimeout(() => {
      const newPhotos = files?.map((file, index) => ({
        id: photos?.length + index + 1,
        name: `New Person ${photos?.length + index + 1}`,
        imageUrl: URL.createObjectURL(file),
        imageAlt: `Uploaded photo of person ${photos?.length + index + 1}`,
        uploadDate: new Date()?.toISOString(),
        qualityScore: Math.floor(Math.random() * 40) + 60, // Random score 60-100
        lastModified: new Date()?.toISOString(),
        fileSize: `${(file?.size / (1024 * 1024))?.toFixed(1)} MB`,
        dimensions: "1200x1200"
      }));

      const updatedPhotos = [...photos, ...newPhotos];
      setPhotos(updatedPhotos);
      setFilteredPhotos(updatedPhotos);
      setIsUploading(false);
    }, 2000);
  };

  const handleEditPhoto = (photo) => {
    setSelectedPhoto(photo);
    setIsEditModalOpen(true);
  };

  const handleDeletePhoto = (photo) => {
    if (window.confirm(`Are you sure you want to delete ${photo?.name}'s photo?`)) {
      const updatedPhotos = photos?.filter((p) => p?.id !== photo?.id);
      setPhotos(updatedPhotos);
      setFilteredPhotos(updatedPhotos?.filter((p) =>
      filteredPhotos?.some((fp) => fp?.id === p?.id)
      ));
    }
  };

  const handleQualityCheck = (photo) => {
    // Simulate quality analysis
    const newScore = Math.min(100, photo?.qualityScore + Math.floor(Math.random() * 10));
    const updatedPhotos = photos?.map((p) =>
    p?.id === photo?.id ? { ...p, qualityScore: newScore } : p
    );
    setPhotos(updatedPhotos);
    setFilteredPhotos(updatedPhotos?.filter((p) =>
    filteredPhotos?.some((fp) => fp?.id === p?.id)
    ));
  };

  const handleSavePhoto = (updatedPhoto) => {
    const updatedPhotos = photos?.map((p) =>
    p?.id === updatedPhoto?.id ? updatedPhoto : p
    );
    setPhotos(updatedPhotos);
    setFilteredPhotos(updatedPhotos?.filter((p) =>
    filteredPhotos?.some((fp) => fp?.id === p?.id)
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Photo Management
              </h1>
              <p className="text-muted-foreground">
                Upload, organize, and maintain reference images for facial recognition
              </p>
            </div>
            
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <div className="flex items-center bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  iconName="Grid3X3"
                  onClick={() => setViewMode('grid')} />

                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  iconName="List"
                  onClick={() => setViewMode('list')} />

              </div>
              
              <Button
                variant="outline"
                iconName="Settings">

                Settings
              </Button>
            </div>
          </div>

          {/* Statistics Overview */}
          <StatsOverview stats={stats} />

          {/* Bulk Upload Area */}
          <div className="mt-8">
            <BulkUploadArea
              onUpload={handleUpload}
              isUploading={isUploading} />

          </div>

          {/* Search and Filter */}
          <div className="mt-8">
            <SearchAndFilter
              onSearch={handleSearch}
              onFilter={handleFilter}
              totalPhotos={photos?.length}
              filteredCount={filteredPhotos?.length} />

          </div>

          {/* Photos Grid */}
          <div className="mt-8">
            {filteredPhotos?.length === 0 ?
            <div className="text-center py-12">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Images" size={48} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  No photos found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Upload some reference photos to get started with facial recognition.
                </p>
                <Button
                variant="default"
                iconName="Upload">

                  Upload Photos
                </Button>
              </div> :

            <div className={
            viewMode === 'grid' ?
            "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" : "space-y-4"
            }>
                {filteredPhotos?.map((photo) =>
              <PhotoCard
                key={photo?.id}
                photo={photo}
                onEdit={handleEditPhoto}
                onDelete={handleDeletePhoto}
                onQualityCheck={handleQualityCheck} />

              )}
              </div>
            }
          </div>
        </div>
      </main>
      {/* Photo Edit Modal */}
      <PhotoEditModal
        photo={selectedPhoto}
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPhoto(null);
        }}
        onSave={handleSavePhoto} />

    </div>);

};

export default PhotoManagement;