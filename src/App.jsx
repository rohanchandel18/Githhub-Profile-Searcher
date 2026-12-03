import { useState } from 'react'
import './App.css'

const App = () => {
  const [username, setUsername] = useState("");

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchUser(e) {
    e.preventDefault();

    const trimmedUsername = username.trim();
    if (!trimmedUsername) {
      setUser(null);
      setError("Enter a GitHub username.");
      return;
    }

    setLoading(true);
    setError("");
    setUser(null);

    try {
      const url = `https://api.github.com/users/${encodeURIComponent(trimmedUsername)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `GitHub returned an error (${res.status}).`);
      }

      setUser(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load this GitHub profile.");
    } finally {
      setLoading(false);
    }
  }

  return (
      <main className="app-shell">
        <header className="page-header">
          <span className="eyebrow">GITHUB EXPLORER</span>
          <h1>Find your next inspiration.</h1>
          <p>Discover developers and explore their open-source work.</p>
        </header>

        <form className="search-form" onSubmit={searchUser}>
          <input
            type="search"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-label="GitHub username"
            placeholder="Enter a GitHub username"
          />
          <button type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="notice error-notice" role="alert">{error}</p>}
        {loading && <p className="notice" role="status">Looking up that profile...</p>}
        {user && (
          <section className="profile-card" aria-label={`${user.login}'s profile`}>
            <div className="profile-heading">
              <img className="avatar" src={user.avatar_url} alt={user.name || user.login} />
              <div>
                <h2>{user.name || user.login}</h2>
                <a className="username" href={user.html_url} target="_blank" rel="noreferrer">
                  @{user.login}
                </a>
              </div>
            </div>
            {user.bio && <p className="bio">{user.bio}</p>}
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-value">{user.followers.toLocaleString()}</span>
                <span className="stat-label">Followers</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user.public_repos.toLocaleString()}</span>
                <span className="stat-label">Public repositories</span>
              </div>
            </div>
            <a className="profile-link" href={user.html_url} target="_blank" rel="noreferrer">
              View GitHub profile <span aria-hidden="true">-&gt;</span>
            </a>
          </section>
        )}
        {!user && !error && !loading && (
          <div className="empty-state" aria-hidden="true">
            <span className="empty-icon" />
            <span>Your search starts here</span>
          </div>
        )}
      </main>
  )

}

export default App






