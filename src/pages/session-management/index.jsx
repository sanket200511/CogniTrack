import React, { useState, useMemo } from 'react';
import Header from '../../components/ui/Header';
import SessionCard from './components/SessionCard';
import CreateSessionModal from './components/CreateSessionModal';
import SessionDetailsModal from './components/SessionDetailsModal';
import SessionFilters from './components/SessionFilters';
import QuickStats from './components/QuickStats';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const SessionManagement = () => {
  const [sessions, setSessions] = useState([
    {
      id: '1',
      name: 'Computer Science - Morning Lecture',
      description: 'CS101 Introduction to Programming - Morning batch attendance tracking',
      date: '2025-10-14',
      startTime: '09:00',
      endTime: '10:30',
      status: 'active',
      totalParticipants: 45,
      presentCount: 38,
      accuracy: 94,
      createdAt: '2025-10-13T10:00:00Z'
    },
    {
      id: '2',
      name: 'Mathematics - Advanced Calculus',
      description: 'MATH201 Advanced Calculus session for senior students',
      date: '2025-10-14',
      startTime: '11:00',
      endTime: '12:30',
      status: 'scheduled',
      totalParticipants: 32,
      presentCount: 0,
      accuracy: 0,
      createdAt: '2025-10-12T15:30:00Z'
    },
    {
      id: '3',
      name: 'Staff Meeting - Weekly Sync',
      description: 'Weekly staff coordination meeting with department heads',
      date: '2025-10-14',
      startTime: '14:00',
      endTime: '15:00',
      status: 'paused',
      totalParticipants: 12,
      presentCount: 9,
      accuracy: 89,
      createdAt: '2025-10-14T08:00:00Z'
    },
    {
      id: '4',
      name: 'Physics Lab - Quantum Mechanics',
      description: 'PHY301 Quantum Mechanics laboratory session',
      date: '2025-10-13',
      startTime: '10:00',
      endTime: '12:00',
      status: 'completed',
      totalParticipants: 28,
      presentCount: 26,
      accuracy: 96,
      createdAt: '2025-10-12T09:00:00Z'
    },
    {
      id: '5',
      name: 'Chemistry Workshop - Organic Synthesis',
      description: 'CHEM202 Organic Chemistry synthesis workshop for intermediate students',
      date: '2025-10-15',
      startTime: '13:30',
      endTime: '16:00',
      status: 'scheduled',
      totalParticipants: 22,
      presentCount: 0,
      accuracy: 0,
      createdAt: '2025-10-13T16:45:00Z'
    },
    {
      id: '6',
      name: 'English Literature - Shakespeare Study',
      description: 'ENG301 Advanced Shakespeare analysis and discussion session',
      date: '2025-10-13',
      startTime: '15:00',
      endTime: '16:30',
      status: 'completed',
      totalParticipants: 35,
      presentCount: 33,
      accuracy: 92,
      createdAt: '2025-10-12T11:20:00Z'
    }
  ]);

  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    dateFrom: '',
    dateTo: '',
    sortBy: 'date-desc'
  });

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  // Filter and sort sessions
  const filteredSessions = useMemo(() => {
    let filtered = [...sessions];

    // Search filter
    if (filters?.search) {
      filtered = filtered?.filter(session =>
        session?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        session?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase())
      );
    }

    // Status filter
    if (filters?.status !== 'all') {
      filtered = filtered?.filter(session => session?.status === filters?.status);
    }

    // Date range filter
    if (filters?.dateFrom) {
      filtered = filtered?.filter(session => session?.date >= filters?.dateFrom);
    }
    if (filters?.dateTo) {
      filtered = filtered?.filter(session => session?.date <= filters?.dateTo);
    }

    // Sort
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'name-asc':
          return a?.name?.localeCompare(b?.name);
        case 'name-desc':
          return b?.name?.localeCompare(a?.name);
        case 'participants-asc':
          return a?.totalParticipants - b?.totalParticipants;
        case 'participants-desc':
          return b?.totalParticipants - a?.totalParticipants;
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return filtered;
  }, [sessions, filters]);

  const handleCreateSession = (sessionData) => {
    setSessions(prev => [sessionData, ...prev]);
  };

  const handleStartSession = (session) => {
    setSessions(prev => prev?.map(s => 
      s?.id === session?.id ? { ...s, status: 'active' } : s
    ));
  };

  const handlePauseSession = (session) => {
    setSessions(prev => prev?.map(s => 
      s?.id === session?.id ? { ...s, status: 'paused' } : s
    ));
  };

  const handleResumeSession = (session) => {
    setSessions(prev => prev?.map(s => 
      s?.id === session?.id ? { ...s, status: 'active' } : s
    ));
  };

  const handleEndSession = (session) => {
    setSessions(prev => prev?.map(s => 
      s?.id === session?.id ? { ...s, status: 'completed' } : s
    ));
  };

  const handleEditSession = (session) => {
    // For now, just show details modal
    setSelectedSession(session);
    setIsDetailsModalOpen(true);
  };

  const handleViewSession = (session) => {
    setSelectedSession(session);
    setIsDetailsModalOpen(true);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      dateFrom: '',
      dateTo: '',
      sortBy: 'date-desc'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Quick Stats */}
          <QuickStats sessions={sessions} />

          {/* Filters */}
          <SessionFilters
            filters={filters}
            onFiltersChange={setFilters}
            onClearFilters={handleClearFilters}
            onCreateSession={() => setIsCreateModalOpen(true)}
          />

          {/* Sessions Grid */}
          <div className="space-y-6">
            {filteredSessions?.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredSessions?.map((session) => (
                  <SessionCard
                    key={session?.id}
                    session={session}
                    onStart={handleStartSession}
                    onPause={handlePauseSession}
                    onResume={handleResumeSession}
                    onEnd={handleEndSession}
                    onEdit={handleEditSession}
                    onView={handleViewSession}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="flex flex-col items-center space-y-4">
                  <div className="p-4 bg-muted/50 rounded-full">
                    <Icon name="Calendar" size={48} className="text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">No sessions found</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {filters?.search || filters?.status !== 'all' || filters?.dateFrom || filters?.dateTo ?'Try adjusting your filters to see more sessions.' :'Get started by creating your first attendance session.'}
                    </p>
                    <Button
                      variant="default"
                      onClick={() => setIsCreateModalOpen(true)}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Create Session
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bulk Actions */}
          {filteredSessions?.length > 0 && (
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Info" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Showing {filteredSessions?.length} of {sessions?.length} sessions
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" iconName="Download">
                  Export All
                </Button>
                <Button variant="outline" size="sm" iconName="Copy">
                  Duplicate Selected
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      {/* Modals */}
      <CreateSessionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateSession={handleCreateSession}
      />
      <SessionDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={() => setIsDetailsModalOpen(false)}
        session={selectedSession}
      />
    </div>
  );
};

export default SessionManagement;