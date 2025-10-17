import React, { useState, useEffect } from 'react';
import Header from '../components/ui/Header';
import Icon from '../components/AppIcon';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { Checkbox } from '../components/ui/Checkbox';
import { getSettings, updateSettings } from '../services/api';

const Settings = () => {
    const [settings, setSettings] = useState({});
    const [initialLoad, setInitialLoad] = useState(true);
    const [saveLoading, setSaveLoading] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    useEffect(() => {
        // Load initial settings from mock API
        const loadedSettings = getSettings();
        setSettings(loadedSettings);
        setInitialLoad(false);
    }, []);

    useEffect(() => {
        if (saveSuccess) {
            const timer = setTimeout(() => setSaveSuccess(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [saveSuccess]);

    const handleSettingChange = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async (e) => {
        e?.preventDefault();
        setSaveLoading(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500)); 
        
        updateSettings(settings);
        
        setSaveLoading(false);
        setSaveSuccess(true);
    };

    const timezoneOptions = [
        { value: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
        { value: 'America/New_York', label: 'Eastern Time (ET)' },
        { value: 'Europe/London', label: 'Greenwich Mean Time (GMT)' },
    ];
    
    const themeOptions = [
        { value: 'system', label: 'System Default' },
        { value: 'light', label: 'Light' },
        { value: 'dark', label: 'Dark' },
    ];

    if (initialLoad) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <main className="pt-16 max-w-7xl mx-auto px-6 py-8">
                    <div className="flex items-center justify-center p-12">
                        <Icon name="Loader" size={32} className="animate-spin text-primary" />
                    </div>
                </main>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />
            <main className="pt-16">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    {/* Page Header */}
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg">
                            <Icon name="Settings" size={24} className="text-primary" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-foreground">Settings Panel</h1>
                            <p className="text-muted-foreground">Manage your application preferences and system configurations.</p>
                        </div>
                    </div>

                    {/* Success Alert */}
                    {saveSuccess && (
                        <div className="mb-6 p-4 rounded-lg bg-success/10 border border-success text-success font-medium flex items-center space-x-2">
                            <Icon name="CheckCircle" size={20} />
                            <span>Settings saved successfully!</span>
                        </div>
                    )}

                    <form onSubmit={handleSave} className="space-y-10">
                        {/* 1. General Application Settings */}
                        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-foreground mb-4 border-b border-border/50 pb-3">
                                General Settings
                            </h2>
                            <div className="space-y-4 max-w-lg">
                                <Input
                                    label="App Name"
                                    value={settings?.appName}
                                    onChange={(e) => handleSettingChange('appName', e?.target?.value)}
                                    disabled
                                    description="The application branding name (Locked by Admin)."
                                />
                                <Select
                                    label="Theme Preference"
                                    options={themeOptions}
                                    value={settings?.theme}
                                    onChange={(value) => handleSettingChange('theme', value)}
                                />
                                <Select
                                    label="Timezone"
                                    options={timezoneOptions}
                                    value={settings?.timezone}
                                    onChange={(value) => handleSettingChange('timezone', value)}
                                    searchable
                                />
                                <Checkbox
                                    label="Enable Desktop Notifications"
                                    description="Get alerts for new attendance records."
                                    checked={settings?.notifications}
                                    onChange={(e) => handleSettingChange('notifications', e?.target?.checked)}
                                />
                            </div>
                        </div>

                        {/* 2. Recognition Settings */}
                        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-foreground mb-4 border-b border-border/50 pb-3">
                                Facial Recognition Settings
                            </h2>
                            <div className="space-y-6 max-w-lg">
                                <div>
                                    <Input
                                        label={`Recognition Threshold: ${settings?.recognitionThreshold}%`}
                                        type="range"
                                        min="60"
                                        max="95"
                                        step="5"
                                        value={settings?.recognitionThreshold}
                                        onChange={(e) => handleSettingChange('recognitionThreshold', parseInt(e?.target?.value))}
                                        description="Minimum confidence score required to mark attendance."
                                    />
                                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                        <span>60% (Less Strict)</span>
                                        <span>95% (More Strict)</span>
                                    </div>
                                </div>
                                <Checkbox
                                    label="Auto-Enroll New Faces"
                                    description="Automatically add unrecognized faces to the database for later review (High Storage usage)."
                                    checked={settings?.autoEnroll}
                                    onChange={(e) => handleSettingChange('autoEnroll', e?.target?.checked)}
                                />
                            </div>
                        </div>
                        
                        {/* 3. User & Security Settings (Mocked) */}
                        <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
                            <h2 className="text-xl font-semibold text-foreground mb-4 border-b border-border/50 pb-3">
                                Security & Account
                            </h2>
                            <div className="space-y-4 max-w-lg">
                                <Input
                                    label="Current User"
                                    value={settings?.user?.email || 'admin@cognitrack.app'}
                                    disabled
                                    description="Your authenticated email address."
                                />
                                <Input
                                    label="Account Role"
                                    value={settings?.user?.role || 'Administrator'}
                                    disabled
                                />
                                <Button variant="outline" iconName="Key">
                                    Change Password (Mocked)
                                </Button>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end pt-4">
                            <Button
                                type="submit"
                                variant="default"
                                size="lg"
                                loading={saveLoading}
                                iconName="Save"
                            >
                                {saveLoading ? 'Saving...' : 'Save All Changes'}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default Settings;