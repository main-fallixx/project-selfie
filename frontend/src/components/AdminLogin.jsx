import { useState } from 'react';
import { login, setupFirstAdmin } from '../data/adminAuth';
import '../admin.css';

export default function AdminLogin({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [setupMode, setSetupMode] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await (setupMode ? setupFirstAdmin(email, password) : login(email, password));
    if (!result.success) {
      setError(result.error);
      if (result.error.includes('No administrator has been configured')) setSetupMode(true);
      return;
    }
    setError('');
    onSuccess(result.admin);
  };

  return (
    <div className="admin-shell admin-login-shell">
      <form className="admin-login-card" onSubmit={handleSubmit}>
        <span className="admin-header-eyebrow">Selfie Petti Admin</span>
        <h1 className="admin-login-title">{setupMode ? 'Create First Admin' : 'Admin Sign In'}</h1>
        <p className="admin-login-subtitle">{setupMode ? 'Create the secure account that will manage this website.' : 'Enter your credentials to access the dashboard.'}</p>

        {error && <div className="admin-login-error">{error}</div>}

        <label className="admin-label">
          Admin username
          <input
            type="email"
            className="admin-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
        </label>
        <label className="admin-label">
          {setupMode ? 'Create password (10+ characters)' : 'Password'}
          <input
            type="password"
            className="admin-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="admin-btn admin-btn-primary admin-login-btn">
          {setupMode ? 'Create Admin & Sign In' : 'Sign In'}
        </button>
      </form>
    </div>
  );
}
