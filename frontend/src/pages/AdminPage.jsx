import { useState } from 'react';
import { getCurrentAdmin, logout } from '../data/adminAuth';
import AdminLogin from '../components/AdminLogin';
import ContentManager from '../components/ContentManager';
import '../admin.css';

export default function AdminPage() {
  const [currentAdmin, setCurrentAdmin] = useState(() => getCurrentAdmin());
  const [activeTab, setActiveTab] = useState('content');

  if (!currentAdmin) {
    return <AdminLogin onSuccess={(admin) => setCurrentAdmin(admin)} />;
  }

  const handleLogout = () => {
    logout();
    setCurrentAdmin(null);
  };

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div>
          <span className="admin-header-eyebrow">Selfie Petti Admin</span>
          <h1>Website publishing</h1>
          <p>Every published change is sent to the live MySQL database and media server.</p>
        </div>
        <div className="admin-user-chip">
          {currentAdmin.name || currentAdmin.email}
          <button type="button" className="admin-btn admin-btn-ghost" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <nav className="admin-tabs" aria-label="Admin sections">
        <button type="button" className={`admin-tab ${activeTab === 'content' ? 'active' : ''}`} onClick={() => setActiveTab('content')}>Content & media</button>
        <button type="button" className={`admin-tab ${activeTab === 'help' ? 'active' : ''}`} onClick={() => setActiveTab('help')}>Publishing guide</button>
      </nav>

      {activeTab === 'content' && <ContentManager />}

      {activeTab === 'help' && (
        <div className="admin-container">
          <section className="admin-panel">
            <span className="admin-panel-eyebrow">How publishing works</span>
            <h2>One live source of truth</h2>
            <p style={{ color: '#a3a3ad', lineHeight: 1.7 }}>
              Upload a media file first, then add its returned URL to the matching content item and publish. The database—not this browser—stores the result. If the API is unavailable, the dashboard shows an error and does not claim that the change was saved.
            </p>
          </section>
          <section className="admin-panel">
            <span className="admin-panel-eyebrow">Production checklist</span>
            <h2>Before editing the live site</h2>
            <ol style={{ color: '#a3a3ad', lineHeight: 2 }}>
              <li>Import the latest database schema, including <code>content_items</code>.</li>
              <li>Create a real PHP/MySQL admin account and sign in with that username.</li>
              <li>Set the production API URL in <code>VITE_API_BASE_URL</code>.</li>
              <li>Set the live frontend domain and upload URL in <code>backend/config/local.php</code>.</li>
              <li>Confirm <code>backend/uploads</code> is writable by PHP.</li>
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}
