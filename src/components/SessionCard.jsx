export default function SessionCard({ session, tracks, onSelect, onToggleSchedule, isScheduled }) {
  const trackData = tracks.find(t => t.name === session.track);
  const trackColor = trackData?.color || '#6366f1';
  const capacityPercent = Math.round((session.enrolled / session.capacity) * 100);
  const almostFull = capacityPercent >= 90;

  const matchLevel = session.matchScore >= 70 ? 'high' : session.matchScore >= 45 ? 'medium' : 'low';

  return (
    <div
      className={`session-card ${session.conflict ? 'has-conflict' : ''} ${session.matchScore >= 70 ? 'recommended' : ''}`}
      style={{ '--track-color': trackColor }}
      onClick={onSelect}
    >
      {session.matchScore && (
        <div className={`match-score ${matchLevel}`}>
          {session.matchScore}% match
        </div>
      )}

      <div className="card-header">
        <span className="track-badge" style={{ color: trackColor, background: `${trackColor}20` }}>
          {session.track}
        </span>
        <span className={`difficulty-badge ${session.difficulty === 'All Levels' ? 'All' : session.difficulty}`}>
          {session.difficulty}
        </span>
      </div>

      <h3 className="card-title">{session.title}</h3>
      <p className="card-description">{session.description}</p>

      <div className="card-speaker">
        <div className="speaker-avatar" style={{ background: `linear-gradient(135deg, ${trackColor}, ${trackColor}aa)` }}>
          {session.speaker.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="speaker-name">{session.speaker}</div>
          <div className="speaker-role">{session.speakerRole}</div>
        </div>
      </div>

      <div className="card-meta">
        <div className="meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
          </svg>
          {session.time} — {session.endTime}
        </div>
        <div className="meta-item">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          {session.room}
        </div>
        <div className="meta-item" style={{ color: almostFull ? '#ef4444' : undefined }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          {session.enrolled}/{session.capacity}
          {almostFull && ' ⚠️'}
        </div>
        <div className="capacity-bar">
          <div
            className="capacity-fill"
            style={{
              width: `${capacityPercent}%`,
              background: almostFull ? '#ef4444' : trackColor
            }}
          />
        </div>
      </div>

      {session.conflict && session.conflictDetail && (
        <div className="conflict-badge">
          ⚠️ Conflicts with: {session.conflictDetail.title} ({session.conflictDetail.time})
        </div>
      )}

      <div className="card-actions" onClick={e => e.stopPropagation()}>
        <button
          className={`btn ${isScheduled ? 'btn-added' : 'btn-primary'}`}
          onClick={onToggleSchedule}
        >
          {isScheduled ? '✓ Added' : '+ Add to Schedule'}
        </button>
        <button className="btn btn-outline" onClick={onSelect}>
          Details
        </button>
      </div>
    </div>
  );
}
