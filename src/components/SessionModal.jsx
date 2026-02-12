export default function SessionModal({ session, tracks, profile, onClose, onToggleSchedule, isScheduled }) {
  const trackData = tracks.find(t => t.name === session.track);
  const trackColor = trackData?.color || '#6366f1';
  const capacityPercent = Math.round((session.enrolled / session.capacity) * 100);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="track-badge" style={{ color: trackColor, background: `${trackColor}20` }}>
              {session.track}
            </span>
            <span className={`difficulty-badge ${session.difficulty === 'All Levels' ? 'All' : session.difficulty}`} style={{ marginLeft: 8 }}>
              {session.difficulty}
            </span>
            {session.matchScore && (
              <span className={`match-score ${session.matchScore >= 70 ? 'high' : session.matchScore >= 45 ? 'medium' : 'low'}`}
                style={{ position: 'static', marginLeft: 8 }}>
                {session.matchScore}% match
              </span>
            )}
          </div>
          <button className="modal-close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.3 }}>
            {session.title}
          </h2>

          <div className="card-speaker" style={{ marginBottom: '1.25rem' }}>
            <div className="speaker-avatar" style={{ background: `linear-gradient(135deg, ${trackColor}, ${trackColor}aa)`, width: 40, height: 40, fontSize: '0.85rem' }}>
              {session.speaker.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <div className="speaker-name" style={{ fontSize: '0.95rem' }}>{session.speaker}</div>
              <div className="speaker-role">{session.speakerRole}</div>
            </div>
          </div>

          <p className="description">{session.description}</p>

          <div className="modal-tags">
            {session.tags.map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>

          <div className="modal-meta">
            <div className="modal-meta-item">
              <div className="label">Time</div>
              <div className="value">{session.time} — {session.endTime}</div>
            </div>
            <div className="modal-meta-item">
              <div className="label">Duration</div>
              <div className="value">{session.duration} min</div>
            </div>
            <div className="modal-meta-item">
              <div className="label">Room</div>
              <div className="value">{session.room}</div>
            </div>
            <div className="modal-meta-item">
              <div className="label">Capacity</div>
              <div className="value" style={{ color: capacityPercent >= 90 ? '#ef4444' : undefined }}>
                {session.enrolled}/{session.capacity} ({capacityPercent}% full)
              </div>
            </div>
          </div>

          {session.matchScore >= 50 && (
            <div style={{
              padding: '12px',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '10px',
              marginBottom: '1rem'
            }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#34d399', marginBottom: 4 }}>
                🎯 Why this is recommended for you
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.6 }}>
                As a <strong style={{ color: '#f1f5f9' }}>{profile.role}</strong> with skills in{' '}
                <strong style={{ color: '#f1f5f9' }}>{profile.skills.filter(s =>
                  `${session.title} ${session.description} ${session.tags.join(' ')}`.toLowerCase().includes(s.toLowerCase())
                ).join(', ') || profile.skills.slice(0, 2).join(', ')}</strong>,
                this session aligns with your expertise and career growth areas.
              </div>
            </div>
          )}

          {session.conflict && session.conflictDetail && (
            <div className="conflict-badge" style={{ marginBottom: '1rem' }}>
              ⚠️ Calendar Conflict: {session.conflictDetail.title} ({session.conflictDetail.time} — {session.conflictDetail.endTime})
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button
            className={`btn ${isScheduled ? 'btn-added' : 'btn-primary'}`}
            onClick={onToggleSchedule}
          >
            {isScheduled ? '✓ In My Schedule' : '+ Add to My Schedule'}
          </button>
          <button className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
