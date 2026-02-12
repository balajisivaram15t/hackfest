export default function Header({ activeView, setActiveView, profile, scheduleCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">⚡</div>
          <div className="logo-text">
            <span>SessionSync</span>
          </div>
        </div>

        <nav className="header-nav">
          <button
            className={`nav-btn ${activeView === 'catalog' ? 'active' : ''}`}
            onClick={() => setActiveView('catalog')}
          >
            📋 All Sessions
          </button>
          <button
            className={`nav-btn ${activeView === 'recommended' ? 'active' : ''}`}
            onClick={() => setActiveView('recommended')}
          >
            🎯 For You
          </button>
          <button
            className={`nav-btn ${activeView === 'schedule' ? 'active' : ''}`}
            onClick={() => setActiveView('schedule')}
          >
            📅 My Schedule {scheduleCount > 0 && `(${scheduleCount})`}
          </button>
        </nav>

        <div className="user-profile">
          <div className="user-avatar">
            {profile.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="user-info">
            <div className="user-name">{profile.name}</div>
            <div className="user-role">{profile.role}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
