import { useState, useMemo } from 'react';
import { sessions, tracks, timeSlots, mockUserProfile } from './data/sessions';
import Header from './components/Header';
import Hero from './components/Hero';
import Toolbar from './components/Toolbar';
import SessionCard from './components/SessionCard';
import SessionModal from './components/SessionModal';
import RecommendationsPanel from './components/RecommendationsPanel';
import ScheduleView from './components/ScheduleView';

function getMatchScore(session, profile) {
  let score = 0;
  const sessionText = `${session.title} ${session.description} ${session.tags.join(' ')} ${session.track}`.toLowerCase();
  profile.skills.forEach(skill => {
    if (sessionText.includes(skill.toLowerCase())) score += 18;
  });
  profile.interests.forEach(interest => {
    if (session.track === interest) score += 25;
  });
  if (session.difficulty === 'Advanced' && profile.role.includes('Architect')) score += 10;
  if (session.difficulty === 'Beginner') score -= 5;
  return Math.min(Math.max(score, 15), 98);
}

function hasConflict(session, profile) {
  return profile.calendarConflicts.some(c => c.time === session.time);
}

function getConflictDetail(session, profile) {
  return profile.calendarConflicts.find(c => c.time === session.time);
}

export default function App() {
  const [activeView, setActiveView] = useState('catalog');
  const [selectedTrack, setSelectedTrack] = useState('All Tracks');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [mySchedule, setMySchedule] = useState([]);
  const [selectedSession, setSelectedSession] = useState(null);

  const enrichedSessions = useMemo(() => {
    return sessions.map(s => ({
      ...s,
      matchScore: getMatchScore(s, mockUserProfile),
      conflict: hasConflict(s, mockUserProfile),
      conflictDetail: getConflictDetail(s, mockUserProfile)
    }));
  }, []);

  const filteredSessions = useMemo(() => {
    let result = enrichedSessions;
    if (selectedTrack !== 'All Tracks') {
      result = result.filter(s => s.track === selectedTrack);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.title.toLowerCase().includes(q) ||
        s.speaker.toLowerCase().includes(q) ||
        s.tags.some(t => t.toLowerCase().includes(q)) ||
        s.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [enrichedSessions, selectedTrack, searchQuery]);

  const recommendedSessions = useMemo(() => {
    return [...enrichedSessions]
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 6);
  }, [enrichedSessions]);

  const groupedByTime = useMemo(() => {
    const groups = {};
    timeSlots.forEach(slot => {
      groups[slot] = filteredSessions.filter(s => s.time === slot);
    });
    return groups;
  }, [filteredSessions]);

  const toggleSchedule = (session) => {
    setMySchedule(prev => {
      const exists = prev.find(s => s.id === session.id);
      if (exists) return prev.filter(s => s.id !== session.id);
      return [...prev, session].sort((a, b) => {
        const timeA = sessions.findIndex(s => s.time === a.time);
        const timeB = sessions.findIndex(s => s.time === b.time);
        return timeA - timeB;
      });
    });
  };

  const isInSchedule = (sessionId) => mySchedule.some(s => s.id === sessionId);

  return (
    <div className="app">
      <Header
        activeView={activeView}
        setActiveView={setActiveView}
        profile={mockUserProfile}
        scheduleCount={mySchedule.length}
      />

      {activeView === 'catalog' && (
        <>
          <Hero sessionCount={sessions.length} trackCount={tracks.length - 1} />
          <main className="main">
            <Toolbar
              tracks={tracks}
              selectedTrack={selectedTrack}
              setSelectedTrack={setSelectedTrack}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              viewMode={viewMode}
              setViewMode={setViewMode}
              resultCount={filteredSessions.length}
            />

            {viewMode === 'grid' ? (
              <div className="sessions-grid">
                {filteredSessions.map(session => (
                  <SessionCard
                    key={session.id}
                    session={session}
                    tracks={tracks}
                    onSelect={() => setSelectedSession(session)}
                    onToggleSchedule={() => toggleSchedule(session)}
                    isScheduled={isInSchedule(session.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="timeline-view">
                {Object.entries(groupedByTime).map(([time, timeSessions]) => (
                  timeSessions.length > 0 && (
                    <div key={time} className="time-slot-group">
                      <div className="time-slot-label">
                        <div className="time-dot" />
                        <span className="time-text">{time}</span>
                        <div className="time-line" />
                      </div>
                      <div className="time-slot-sessions">
                        {timeSessions.map(session => (
                          <SessionCard
                            key={session.id}
                            session={session}
                            tracks={tracks}
                            onSelect={() => setSelectedSession(session)}
                            onToggleSchedule={() => toggleSchedule(session)}
                            isScheduled={isInSchedule(session.id)}
                          />
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}
          </main>
        </>
      )}

      {activeView === 'recommended' && (
        <main className="main">
          <RecommendationsPanel
            sessions={recommendedSessions}
            profile={mockUserProfile}
            tracks={tracks}
            onSelect={setSelectedSession}
            onToggleSchedule={toggleSchedule}
            isInSchedule={isInSchedule}
          />
        </main>
      )}

      {activeView === 'schedule' && (
        <main className="main">
          <ScheduleView
            schedule={mySchedule}
            tracks={tracks}
            onRemove={toggleSchedule}
            onSelect={setSelectedSession}
          />
        </main>
      )}

      {selectedSession && (
        <SessionModal
          session={selectedSession}
          tracks={tracks}
          profile={mockUserProfile}
          onClose={() => setSelectedSession(null)}
          onToggleSchedule={() => toggleSchedule(selectedSession)}
          isScheduled={isInSchedule(selectedSession.id)}
        />
      )}
    </div>
  );
}
