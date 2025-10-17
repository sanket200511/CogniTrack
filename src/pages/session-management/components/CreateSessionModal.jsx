import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CreateSessionModal = ({ isOpen, onClose, onCreateSession }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    participantGroup: '',
    recognitionThreshold: 85,
    autoStart: false,
    recurring: false,
    recurringType: 'daily'
  });

  const [errors, setErrors] = useState({});

  const participantGroups = [
    { id: 'class-a', name: 'Class A - Computer Science', count: 45 },
    { id: 'class-b', name: 'Class B - Mathematics', count: 38 },
    { id: 'staff', name: 'Teaching Staff', count: 12 },
    { id: 'admin', name: 'Administrative Staff', count: 8 },
    { id: 'custom', name: 'Custom Group', count: 0 }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'Session name is required';
    }
    
    if (!formData?.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData?.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    
    if (!formData?.endTime) {
      newErrors.endTime = 'End time is required';
    }
    
    if (formData?.startTime && formData?.endTime && formData?.startTime >= formData?.endTime) {
      newErrors.endTime = 'End time must be after start time';
    }
    
    if (!formData?.participantGroup) {
      newErrors.participantGroup = 'Please select a participant group';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      const selectedGroup = participantGroups?.find(g => g?.id === formData?.participantGroup);
      
      const sessionData = {
        ...formData,
        id: Date.now()?.toString(),
        status: 'scheduled',
        totalParticipants: selectedGroup?.count || 0,
        presentCount: 0,
        accuracy: 0,
        createdAt: new Date()?.toISOString()
      };
      
      onCreateSession(sessionData);
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        date: '',
        startTime: '',
        endTime: '',
        participantGroup: '',
        recognitionThreshold: 85,
        autoStart: false,
        recurring: false,
        recurringType: 'daily'
      });
      setErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Create New Session</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Configure attendance session settings and participant groups
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Basic Information</h3>
            
            <Input
              label="Session Name"
              type="text"
              name="name"
              value={formData?.name}
              onChange={handleInputChange}
              placeholder="Enter session name"
              error={errors?.name}
              required
            />
            
            <Input
              label="Description"
              type="text"
              name="description"
              value={formData?.description}
              onChange={handleInputChange}
              placeholder="Optional session description"
            />
          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Schedule</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Date"
                type="date"
                name="date"
                value={formData?.date}
                onChange={handleInputChange}
                error={errors?.date}
                required
              />
              
              <Input
                label="Start Time"
                type="time"
                name="startTime"
                value={formData?.startTime}
                onChange={handleInputChange}
                error={errors?.startTime}
                required
              />
              
              <Input
                label="End Time"
                type="time"
                name="endTime"
                value={formData?.endTime}
                onChange={handleInputChange}
                error={errors?.endTime}
                required
              />
            </div>
          </div>

          {/* Participant Group */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Participants</h3>
            
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Select Participant Group</label>
              {errors?.participantGroup && (
                <p className="text-sm text-error">{errors?.participantGroup}</p>
              )}
              
              <div className="grid grid-cols-1 gap-2">
                {participantGroups?.map((group) => (
                  <label
                    key={group?.id}
                    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                      formData?.participantGroup === group?.id
                        ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="participantGroup"
                        value={group?.id}
                        checked={formData?.participantGroup === group?.id}
                        onChange={handleInputChange}
                        className="text-primary focus:ring-primary"
                      />
                      <div>
                        <p className="text-sm font-medium text-foreground">{group?.name}</p>
                        <p className="text-xs text-muted-foreground">{group?.count} participants</p>
                      </div>
                    </div>
                    <Icon name="Users" size={16} className="text-muted-foreground" />
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Recognition Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Recognition Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Recognition Threshold: {formData?.recognitionThreshold}%
                </label>
                <input
                  type="range"
                  name="recognitionThreshold"
                  min="60"
                  max="95"
                  step="5"
                  value={formData?.recognitionThreshold}
                  onChange={handleInputChange}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>60% (Less Strict)</span>
                  <span>95% (More Strict)</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="autoStart"
                  id="autoStart"
                  checked={formData?.autoStart}
                  onChange={handleInputChange}
                  className="rounded border-border text-primary focus:ring-primary"
                />
                <label htmlFor="autoStart" className="text-sm text-foreground">
                  Auto-start session at scheduled time
                </label>
              </div>
            </div>
          </div>

          {/* Recurring Options */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground">Recurring Session</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="recurring"
                  id="recurring"
                  checked={formData?.recurring}
                  onChange={handleInputChange}
                  className="rounded border-border text-primary focus:ring-primary"
                />
                <label htmlFor="recurring" className="text-sm text-foreground">
                  Make this a recurring session
                </label>
              </div>
              
              {formData?.recurring && (
                <div className="ml-6 space-y-2">
                  <label className="text-sm font-medium text-foreground">Repeat</label>
                  <select
                    name="recurringType"
                    value={formData?.recurringType}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-6 border-t border-border">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="default">
              Create Session
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateSessionModal;