import React, { useState, useEffect } from "react";
import AdminPanel from "./AdminPanel";
import { useLogin } from '../../hooks/useLogin';
import { useAuthContext } from '../../hooks/UseAuthContext';
import logo from '../NavBar/images/logo.png';

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [loginBtnText, setLoginBtnText] = useState('Login');
  const { login, loginError, isLoading } = useLogin();
  const { user } = useAuthContext();

  useEffect(() => {
    if (loginError) {
      setShowErrorMessage(true);
      setTimeout(() => {
        setShowErrorMessage(false);
      }, 3000);
    }
  }, [loginError]);

  useEffect(() => {
    // If user is already in context (from localStorage), skip login screen.
    if (user) {
      setLoginSuccess(true);
    }
  }, [user]);

  const handleLogin = async () => {
    setLoginBtnText('Logging in');
    setShowErrorMessage(false);
    try {
      const result = await login(email.toLowerCase(), password);
      if (result?.success) {
        setLoginSuccess(true);
      } else {
        setLoginSuccess(false);
        setShowErrorMessage(true);
      }
    } catch (error) {
      setLoginSuccess(false);
      setShowErrorMessage(true);
    } finally {
      setLoginBtnText('Login');
    }
  };

  if (loginSuccess) return <AdminPanel />;

  return (
    <div className="admin-login-shell">
      <div className="admin-login-card">
        <div className="admin-login-left">
          <div className="admin-brand">
            <div className="admin-brand-mark">
              <img src={logo} alt="PawFinds logo" />
            </div>
            <div>
              <p className="admin-pill">Admin</p>
              <h2>PawFinds Control</h2>
              <p className="admin-sub">Manage pets, approvals, and adoptions from one place.</p>
            </div>
          </div>
          <ul className="admin-feature-list">
            <li>Approve or reject pet requests in one click</li>
            <li>Track adoption and approved history</li>
            <li>Dashboard insights for pets & users</li>
          </ul>
        </div>

        <div className="admin-login-right">
          <p className="admin-badge">Secure Access</p>
          <h3>Sign in to Admin</h3>
          <div className="admin-field">
            <label>Email</label>
            <input
              type="text"
              placeholder="admin@pawfinds.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="admin-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {showErrorMessage && (
            <p className="error-message">{loginError || 'Login failed'}</p>
          )}
          <button
            className="admin-primary-btn"
            onClick={handleLogin}
            disabled={isLoading}
          >
            {loginBtnText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
