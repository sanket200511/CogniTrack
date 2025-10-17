import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActions = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 1,
      title: 'Start Attendance Session',
      description: 'Begin a new attendance tracking session',
      icon: 'Play',
      variant: 'default',
      path: '/session-management',
      color: 'bg-primary'
    },
    {
      id: 2,
      title: 'Live Capture',
      description: 'Start live facial recognition capture',
      icon: 'Camera',
      variant: 'outline',
      path: '/live-attendance-capture',
      color: 'bg-accent'
    },
    {
      id: 3,
      title: 'Manage Photos',
      description: 'Add or update reference photos',
      icon: 'Images',
      variant: 'outline',
      path: '/photo-management',
      color: 'bg-success'
    },
    {
      id: 4,
      title: 'Generate Report',
      description: 'Create attendance reports and analytics',
      icon: 'FileText',
      variant: 'outline',
      path: '/reports-and-analytics',
      color: 'bg-warning'
    }
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickActions.map((action) => (
          <div
            key={action.id}
            className="group p-4 rounded-lg border border-border hover:border-primary/20 hover:shadow-md transition-all duration-200 cursor-pointer"
            onClick={() => handleActionClick(action.path)}
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${action.color}/10 group-hover:${action.color}/20 transition-colors`}>
                <div className={`w-6 h-6 ${action.color.replace('bg-', 'text-')} group-hover:scale-110 transition-transform`}>
                  <svg className="w-full h-full" fill="currentColor" viewBox="0 0 24 24">
                    {action.icon === 'Play' && <path d="M8 5v14l11-7z"/>}
                    {action.icon === 'Camera' && (
                      <>
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2v11z"/>
                        <circle cx="12" cy="13" r="4"/>
                      </>
                    )}
                    {action.icon === 'Images' && (
                      <>
                        <path d="M18 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3zM6 5h12a1 1 0 0 1 1 1v8.36l-3.2-2.73a1 1 0 0 0-1.28 0L9 15.64 6.2 13a1 1 0 0 0-1.28 0L3 15.64V6a1 1 0 0 1 1-1z"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                      </>
                    )}
                    {action.icon === 'FileText' && (
                      <>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10,9 9,9 8,9"/>
                      </>
                    )}
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {action.title}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {action.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            Need help getting started?
          </span>
          <Button variant="ghost" size="sm" iconName="HelpCircle" iconPosition="left">
            View Guide
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;