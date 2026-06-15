import React, { useState } from 'react';
import { Mail, Lock, LogIn, User, Calendar, Phone, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

export default function AuthScreen({ onLogin }) {
  const { login, signUp } = useAuth();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Profile Fields for Sign Up
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [phone, setPhone] = useState('');

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (isSignUp) {
      const res = await signUp({ email, password, name, age, gender, phone });
      if (res.success) {
        setToast({ message: 'Registration successful! Welcome to HeartGuard AI.', type: 'success' });
        // After successful sign-up, wait and auto-login/redirect
        setTimeout(() => {
          onLogin({ name, email });
        }, 1500);
      } else {
        setToast({ message: res.error || 'Registration failed. Try again.', type: 'error' });
      }
    } else {
      const res = await login(email, password);
      if (res.success) {
        setToast({ message: 'Welcome back! Logged in successfully.', type: 'success' });
        setTimeout(() => {
          onLogin({ email });
        }, 1000);
      } else {
        setToast({ message: res.error || 'Authentication failed. Verify credentials.', type: 'error' });
      }
    }
    setLoading(false);
  };

  return (
    <div className="auth-screen">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="header">
        <h1>{isSignUp ? 'Create Account' : 'Welcome Back'}</h1>
        <p>{isSignUp ? 'Register to start real-time health tracking' : 'Login to your secure health dashboard'}</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        {isSignUp && (
          <>
            <div className="input-group">
              <User size={20} className="icon" />
              <input 
                type="text" 
                placeholder="Full Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
            
            <div className="input-group">
              <Calendar size={20} className="icon" />
              <input 
                type="number" 
                placeholder="Age" 
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required 
              />
            </div>

            <div className="input-group">
              <Phone size={20} className="icon" />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required 
              />
            </div>

            <div className="select-group">
              <label>Gender</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </>
        )}

        <div className="input-group">
          <Mail size={20} className="icon" />
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
        </div>
        
        <div className="input-group">
          <Lock size={20} className="icon" />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
        </div>

        {!isSignUp && <div className="forgot-pass">Forgot Password?</div>}

        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? 'Processing...' : isSignUp ? 'Sign Up' : 'Sign In'}
          <LogIn size={20} />
        </button>
      </form>

      <div className="divider">
        <span>Or continue with</span>
      </div>

      <div className="social-btns">
        <button className="social-btn glass-card">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22-.04-.63z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
          </svg>
          <span>Google</span>
        </button>
        <button className="social-btn glass-card">
          <span>Apple</span>
        </button>
      </div>

      <div className="footer" onClick={() => setIsSignUp(!isSignUp)}>
        {isSignUp ? 'Already have an account?' : "Don't have an account?"} <span>{isSignUp ? 'Sign In' : 'Sign Up'}</span>
      </div>

      <style>{`
        .auth-screen {
          flex: 1;
          padding: 60px 30px;
          display: flex;
          flex-direction: column;
          background: var(--bg-light);
          overflow-y: auto;
        }
        .header { margin-bottom: 30px; }
        h1 { font-size: 32px; font-weight: 800; color: var(--text-primary); }
        p { color: var(--text-secondary); margin-top: 8px; font-size: 14px; }
        .auth-form { display: flex; flex-direction: column; gap: 16px; }
        .input-group {
          position: relative;
          display: flex;
          align-items: center;
        }
        .input-group .icon {
          position: absolute;
          left: 16px;
          color: var(--text-secondary);
        }
        .select-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .select-group label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-secondary);
          text-transform: uppercase;
        }
        select {
          padding: 16px;
          border-radius: var(--radius-md);
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          color: var(--text-primary);
          outline: none;
          font-size: 15px;
        }
        input {
          width: 100%;
          padding: 16px 16px 16px 48px;
          border-radius: var(--radius-md);
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          color: var(--text-primary);
          font-size: 15px;
          outline: none;
          transition: 0.3s;
        }
        input:focus { border-color: var(--primary); box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.1); }
        .forgot-pass { text-align: right; font-size: 13px; color: var(--primary); font-weight: 600; cursor: pointer; }
        .login-btn {
          margin-top: 10px;
          background: var(--primary);
          color: white;
          border: none;
          padding: 16px;
          border-radius: var(--radius-md);
          font-weight: 700;
          font-size: 16px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          box-shadow: 0 10px 25px rgba(10, 132, 255, 0.2);
        }
        .login-btn:disabled { opacity: 0.6; }
        .divider {
          margin: 30px 0;
          height: 1px;
          background: var(--text-tertiary);
          position: relative;
          opacity: 0.3;
        }
        .divider span {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: var(--bg-light);
          padding: 0 10px;
          color: var(--text-secondary);
          font-size: 13px;
        }
        .social-btns { display: flex; gap: 20px; }
        .social-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px;
          border: 1px solid var(--glass-border);
          cursor: pointer;
          font-weight: 600;
          color: var(--text-primary);
        }
        .footer {
          margin-top: 30px;
          text-align: center;
          color: var(--text-secondary);
          font-size: 14px;
          cursor: pointer;
        }
        .footer span { color: var(--primary); font-weight: 700; }
      `}</style>
    </div>
  );
}
