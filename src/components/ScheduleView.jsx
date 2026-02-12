import { tracks as allTracks } from '../data/sessions';

export default function ScheduleView({ schedule, tracks, onRemove, onSelect }) {
  if (schedule.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">📅</div>
        <h3>Your schedule is empty</h3>
        <p>Browse sessions and add them to build your personalized TechConnect agenda.</p>
      </div>
    );
  }

  const totalMinutes = schedule.reduce((acc, s) => acc + s.duration, 0);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  return (
    <div>
      <div className="reco-panel" style={{ marginBottom: '1.5rem' }}>
        <div className="reco-header">
          <div>
            <div className="reco-title">
              <div className="icon">📅</div>
              My TechConnect Schedule
            </div>
            <div className="reco-subtitle">
              {schedule.length} session{schedule.length !== 1 ? 's' : ''} · {hours > 0 ? `${hours}h ` : ''}{mins > 0 ? `${mins}m` : ''} of learning
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {[...new Set(schedule.map(s => s.track))].map(track => {
            const td = allTracks.find(t => t.name === track);
            const count = schedule.filter(s => s.track === track).length;
            return (
              <div key={track} style={{
                padding: '6px 12px',
                background: `${td?.color || '#6366f1'}15`,
                border: `1px solid ${td?.color || '#6366f1'}30`,
                borderRadius: 8,
                fontSize: '0.78rem',
                color: td?.color || '#818cf8'
              }}>
                {track}: {count}
              </div>
            );
          })}
        </div>
      </div>

      <div className="schedule-view">
        {schedule.map(session => {
          const trackData = tracks.find(t => t.name === session.track);
          const trackColor = trackData?.color || '#6366f1';

          return (
            <div key={session.id} className="schedule-item" onClick={() => onSelect(session)} style={{ cursor: 'pointer' }}>
              <div className="schedule-time">
                <div className="time">{session.time}</div>
                <div className="duration">{session.duration} min</div>
              </div>
              <div className="schedule-divider" style={{ '--track-color': trackColor, background: trackColor }} />
              <div className="schedule-info">
                <div className="title">{session.title}</div>
                <div className="detail">{session.speaker} · {session.room}</div>
                <div style={{ marginTop: 4 }}>
                  <span className="track-badge" style={{ color: trackColor, background: `${trackColor}20`, fontSize: '0.65rem' }}>
                    {session.track}
                  </span>
                </div>
              </div>
              <button
                className="schedule-remove"
                onClick={e => { e.stopPropagation(); onRemove(session); }}
                title="Remove from schedule"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
