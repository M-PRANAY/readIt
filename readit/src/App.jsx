import { useEffect, useMemo, useState } from 'react';
import {
  learningTracks,
  sourceNotes,
  systemDesignLessons,
} from './data/systemDesignTopics.js';
import {
  getActiveUser,
  getUserProgress,
  loginUser,
  logoutUser,
  registerUser,
  toggleLessonProgress,
} from './services/progressStore.js';
import { apiNotes } from './services/apiClient.js';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'learn', label: 'System Design' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
  { id: 'login', label: 'Login' },
  { id: 'profile', label: 'Profile' },
];

function App() {
  const [page, setPage] = useState('home');
  const [activeLessonId, setActiveLessonId] = useState(systemDesignLessons[0].id);
  const [user, setUser] = useState(() => getActiveUser());
  const [progress, setProgress] = useState({});
  const [authMode, setAuthMode] = useState('login');
  const [statusMessage, setStatusMessage] = useState('');
  const [isLoadingProgress, setIsLoadingProgress] = useState(false);

  useEffect(() => {
    let isActive = true;

    const loadProgress = async () => {
      if (!user) {
        setProgress({});
        return;
      }

      setIsLoadingProgress(true);
      try {
        const nextProgress = await getUserProgress();
        if (isActive) {
          setProgress(nextProgress);
          setStatusMessage('');
        }
      } catch (error) {
        if (isActive) setStatusMessage(error.message);
      } finally {
        if (isActive) setIsLoadingProgress(false);
      }
    };

    loadProgress();
    return () => {
      isActive = false;
    };
  }, [user]);

  const completedCount = systemDesignLessons.filter(
    (lesson) => progress[lesson.id]?.completedAt,
  ).length;
  const progressPercent = Math.round(
    (completedCount / systemDesignLessons.length) * 100,
  );
  const activeLesson =
    systemDesignLessons.find((lesson) => lesson.id === activeLessonId) ||
    systemDesignLessons[0];

  const handleToggleProgress = async (lessonId) => {
    if (!user) {
      setPage('login');
      return;
    }

    const completed = !progress[lessonId]?.completedAt;
    try {
      const nextProgress = await toggleLessonProgress({ lessonId, completed });
      setProgress(nextProgress);
      setStatusMessage('');
    } catch (error) {
      setStatusMessage(error.message);
    }
  };

  const handleAuth = async (event) => {
    event.preventDefault();
    setStatusMessage('');

    const formData = new FormData(event.currentTarget);
    const username = String(formData.get('username') || '');
    const password = String(formData.get('password') || '');
    const name = String(formData.get('name') || '');

    try {
      const nextUser =
        authMode === 'register'
          ? await registerUser({ name, username, password })
          : await loginUser({ username, password });
      setUser(nextUser);
      setPage('profile');
    } catch (error) {
      if (error.code === 'USER_NOT_FOUND') {
        setAuthMode('register');
      }
      setStatusMessage(error.message);
    }
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setProgress({});
    setPage('home');
  };

  return (
    <div className="app-shell">
      <Header
        page={page}
        setPage={setPage}
        user={user}
        progressPercent={progressPercent}
      />
      {statusMessage && <div className="status-bar">{statusMessage}</div>}
      <main>
        {page === 'home' && (
          <HomePage
            setPage={setPage}
            progressPercent={progressPercent}
            completedCount={completedCount}
          />
        )}
        {page === 'learn' && (
          <LearnPage
            activeLesson={activeLesson}
            setActiveLessonId={setActiveLessonId}
            progress={progress}
            progressPercent={progressPercent}
            completedCount={completedCount}
            handleToggleProgress={handleToggleProgress}
            isLoadingProgress={isLoadingProgress}
            user={user}
          />
        )}
        {page === 'about' && <PlaceholderPage title="About ReadIt" />}
        {page === 'contact' && <PlaceholderPage title="Contact" />}
        {page === 'login' && (
          <LoginPage
            authMode={authMode}
            setAuthMode={setAuthMode}
            user={user}
            handleAuth={handleAuth}
            handleLogout={handleLogout}
            setPage={setPage}
          />
        )}
        {page === 'profile' && (
          <ProfilePage
            user={user}
            setPage={setPage}
            progressPercent={progressPercent}
            completedCount={completedCount}
            progress={progress}
          />
        )}
      </main>
    </div>
  );
}

function Header({ page, setPage, user, progressPercent }) {
  return (
    <header className="topbar">
      <button className="brand" type="button" onClick={() => setPage('home')}>
        <span className="brand-mark">R</span>
        <span>
          <strong>ReadIt</strong>
          <small>Track what you understand</small>
        </span>
      </button>

      <nav aria-label="Primary navigation">
        {navItems.map((item) => (
          <button
            className={page === item.id ? 'active' : ''}
            key={item.id}
            type="button"
            onClick={() => setPage(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="user-pill">
        <span>{user ? user.username : 'Guest'}</span>
        <strong>{progressPercent}%</strong>
      </div>
    </header>
  );
}

function HomePage({ setPage, progressPercent, completedCount }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Read, remember, resume</p>
          <h1>System design reading paths with saved progress.</h1>
          <p>
            Pick a topic, read compact concept notes, mark lessons complete,
            and keep your progress tied to a database-backed login.
          </p>
          <div className="hero-actions">
            <button type="button" onClick={() => setPage('learn')}>
              Start System Design
            </button>
            <button className="ghost-button" type="button" onClick={() => setPage('login')}>
              Login to Track
            </button>
          </div>
        </div>

        <div className="system-map" aria-label="ReadIt system overview">
          <div className="map-node primary">React UI</div>
          <div className="map-line" />
          <div className="map-node">REST API</div>
          <div className="map-line" />
          <div className="map-node accent">Oracle DB</div>
          <div className="progress-tile">
            <span>{progressPercent}%</span>
            <strong>{completedCount} lessons read</strong>
          </div>
        </div>
      </section>

      <section className="tracks-section">
        <div className="section-heading">
          <p className="eyebrow">Choose your shelf</p>
          <h2>Topic tracks</h2>
        </div>
        <div className="track-grid">
          {learningTracks.map((track) => (
            <article className="track-card" key={track.id}>
              <span className={`status ${track.status}`}>{track.status}</span>
              <h3>{track.label}</h3>
              <p>{track.description}</p>
              <small>{track.level}</small>
              <button
                type="button"
                disabled={track.status !== 'active'}
                onClick={() => setPage('learn')}
              >
                {track.status === 'active' ? 'Open track' : 'Coming later'}
              </button>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function LearnPage({
  activeLesson,
  setActiveLessonId,
  progress,
  progressPercent,
  completedCount,
  handleToggleProgress,
  isLoadingProgress,
  user,
}) {
  return (
    <section className="learn-layout">
      <aside className="lesson-sidebar">
        <p className="eyebrow">System Design</p>
        <h2>Reading path</h2>
        <div className="progress-line">
          <span style={{ width: `${progressPercent}%` }} />
        </div>
        <p className="small-copy">
          {isLoadingProgress
            ? 'Loading saved progress...'
            : `${completedCount} of ${systemDesignLessons.length} lessons complete`}
        </p>
        <div className="lesson-list">
          {systemDesignLessons.map((lesson) => (
            <button
              className={activeLesson.id === lesson.id ? 'selected' : ''}
              key={lesson.id}
              type="button"
              onClick={() => setActiveLessonId(lesson.id)}
            >
              <span>{lesson.title}</span>
              <small>
                {progress[lesson.id]?.completedAt ? 'Read' : lesson.duration}
              </small>
            </button>
          ))}
        </div>
      </aside>

      <article className="lesson-panel">
        <div className="lesson-meta">
          <span>{activeLesson.focus}</span>
          <span>{activeLesson.duration}</span>
        </div>
        <h1>{activeLesson.title}</h1>
        <p className="lesson-summary">{activeLesson.summary}</p>
        <div className="note-grid">
          {activeLesson.notes.map((note) => (
            <div className="note-card" key={note}>
              {note}
            </div>
          ))}
        </div>
        <div className="checkpoint">
          <strong>Checkpoint</strong>
          <p>{activeLesson.checkpoint}</p>
        </div>
        <button
          className="complete-button"
          type="button"
          onClick={() => handleToggleProgress(activeLesson.id)}
        >
          {progress[activeLesson.id]?.completedAt
            ? 'Mark as unread'
            : user
              ? 'Mark as read'
              : 'Login to save progress'}
        </button>
      </article>

      <aside className="source-panel">
        <h2>Build notes</h2>
        {sourceNotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
        <h3>API direction</h3>
        {apiNotes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </aside>
    </section>
  );
}

function LoginPage({
  authMode,
  setAuthMode,
  user,
  handleAuth,
  handleLogout,
  setPage,
}) {
  if (user) {
    return (
      <section className="form-page">
        <div className="form-card">
          <p className="eyebrow">Session</p>
          <h1>You are logged in as {user.username}</h1>
          <p>{user.name}</p>
          <button type="button" onClick={() => setPage('profile')}>
            View profile
          </button>
          <button className="ghost-button" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="form-page">
      <form className="form-card" onSubmit={handleAuth}>
        <p className="eyebrow">Database login</p>
        <h1>{authMode === 'register' ? 'Create your ReadIt account.' : 'Log in to ReadIt.'}</h1>
        <div className="mode-switch" role="group" aria-label="Authentication mode">
          <button
            className={authMode === 'login' ? 'active' : ''}
            type="button"
            onClick={() => setAuthMode('login')}
          >
            Login
          </button>
          <button
            className={authMode === 'register' ? 'active' : ''}
            type="button"
            onClick={() => setAuthMode('register')}
          >
            Register
          </button>
        </div>
        {authMode === 'register' && (
          <label>
            Display name
            <input autoFocus name="name" placeholder="Pranay" type="text" />
          </label>
        )}
        <label>
          Username
          <input
            autoComplete="username"
            name="username"
            pattern="[a-zA-Z0-9_]{3,40}"
            placeholder="pranay"
            required
            type="text"
          />
        </label>
        <label>
          Password
          <input
            autoComplete={authMode === 'register' ? 'new-password' : 'current-password'}
            minLength={8}
            name="password"
            placeholder="At least 8 characters"
            required
            type="password"
          />
        </label>
        <button type="submit">
          {authMode === 'register' ? 'Create account' : 'Login'}
        </button>
        <p className="small-copy">
          Credentials are verified through the ReadIt API and stored in Oracle
          as password hashes with salts.
        </p>
      </form>
    </section>
  );
}

function ProfilePage({ user, setPage, progressPercent, completedCount, progress }) {
  const completedLessons = useMemo(
    () =>
      systemDesignLessons.filter((lesson) => progress[lesson.id]?.completedAt),
    [progress],
  );

  if (!user) {
    return (
      <PlaceholderPage
        title="Profile"
        message="Login first to see user information and tracked reading percentage."
        actionLabel="Go to login"
        onAction={() => setPage('login')}
      />
    );
  }

  return (
    <section className="profile-page">
      <div className="profile-card">
        <p className="eyebrow">User information</p>
        <h1>{user.name}</h1>
        <p>@{user.username}</p>
        <div className="profile-stat">
          <strong>{progressPercent}%</strong>
          <span>System design progress</span>
          <small>{completedCount} lessons completed</small>
        </div>
      </div>
      <div className="profile-card wide">
        <h2>Completed lessons</h2>
        {completedLessons.length === 0 ? (
          <p>No lessons completed yet.</p>
        ) : (
          completedLessons.map((lesson) => (
            <div className="completed-row" key={lesson.id}>
              <span>{lesson.title}</span>
              <small>{progress[lesson.id].completedAt.slice(0, 10)}</small>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

function PlaceholderPage({
  title,
  message = 'This page is intentionally empty for now and ready for the next spec pass.',
  actionLabel,
  onAction,
}) {
  return (
    <section className="placeholder-page">
      <p className="eyebrow">Placeholder</p>
      <h1>{title}</h1>
      <p>{message}</p>
      {actionLabel && (
        <button type="button" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </section>
  );
}

export default App;
