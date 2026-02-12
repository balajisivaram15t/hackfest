import SessionCard from './SessionCard';

export default function RecommendationsPanel({ sessions, profile, tracks, onSelect, onToggleSchedule, isInSchedule }) {
  return (
    <div>
      <div className="reco-panel">
        <div className="reco-header">
          <div>
            <div className="reco-title">
              <div className="icon">🎯</div>
              Recommended For You
            </div>
            <div className="reco-subtitle">
              AI-matched sessions based on your profile, skills, and interests
            </div>
          </div>
        </div>

        <div className="reco-profile">
          <div className="user-avatar" style={{ width: 44, height: 44, fontSize: '0.95rem' }}>
            {profile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="reco-profile-info">
            <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{profile.name}</div>
            <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{profile.role} · {profile.department}</div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
              {profile.skills.map(skill => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>

        {profile.calendarConflicts.length > 0 && (
          <div style={{
            padding: '10px 14px',
            background: 'rgba(239, 68, 68, 0.08)',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            borderRadius: '10px',
            marginBottom: '1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: 4
          }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#ef4444' }}>
              📅 Calendar Conflicts Detected
            </div>
            {profile.calendarConflicts.map((c, i) => (
              <div key={i} style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                {c.time} — {c.endTime}: <strong style={{ color: '#f1f5f9' }}>{c.title}</strong>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 4 }}>
          Top {sessions.length} Sessions for Your Profile
        </h3>
        <p style={{ fontSize: '0.82rem', color: '#64748b' }}>
          Ranked by relevance to your role as {profile.role} with expertise in {profile.skills.slice(0, 3).join(', ')}
        </p>
      </div>

      <div className="reco-sessions">
        {sessions.map((session, index) => (
          <div key={session.id} style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              top: -8,
              left: -8,
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: index < 3 ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 700,
              zIndex: 2,
              border: '2px solid #0f0f1a'
            }}>
              #{index + 1}
            </div>
            <SessionCard
              session={session}
              tracks={tracks}
              onSelect={() => onSelect(session)}
              onToggleSchedule={() => onToggleSchedule(session)}
              isScheduled={isInSchedule(session.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
