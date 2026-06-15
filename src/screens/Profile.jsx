import React, { useState, useEffect } from 'react';
import { User, Shield, Phone, Cpu, FileDown, Settings, Moon, Sun, LogOut, ChevronRight, Save, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

export default function Profile({ onNavigate, toggleTheme, theme, onLogout }) {
  const { profile, updateProfile } = useAuth();
  
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  
  const [isEditing, setIsEditing] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setAge(profile.age || '');
      setPhone(profile.phone || '');
      setGender(profile.gender || '');
    }
  }, [profile]);

  const handleSave = async () => {
    const res = await updateProfile({ name, age: parseInt(age), phone, gender });
    if (res.success) {
      setToast({ message: 'Profile updated successfully!', type: 'success' });
      setIsEditing(false);
    } else {
      setToast({ message: res.error || 'Failed to update profile', type: 'error' });
    }
  };

  return (
    <div className="profile-screen">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="header">
        <h1>My Profile</h1>
      </div>

      {/* User Card */}
      <div className="user-card glass-card">
        <div className="avatar">{name.charAt(0).toUpperCase()}</div>
        <div className="user-details">
          <h2>{name}</h2>
          <p>Age: {age} | Gender: {gender}</p>
        </div>
      </div>

      {/* Edit Form */}
      {isEditing ? (
        <div className="edit-form glass-card">
          <h3>Edit Profile</h3>
          <div className="input-group">
            <label>Name</label>
            <input value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Age</label>
            <input type="number" value={age} onChange={e => setAge(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Phone</label>
            <input value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <div className="input-group">
            <label>Gender</label>
            <input value={gender} onChange={e => setGender(e.target.value)} />
          </div>
          <button className="save-btn" onClick={handleSave}>
            <Save size={18} />
            <span>Save Changes</span>
          </button>
        </div>
      ) : (
        <button className="edit-toggle-btn glass-card" onClick={() => setIsEditing(true)}>
          Edit Profile Information
        </button>
      )}

      {/* Settings Options */}
      <div className="options-list">
        <div className="option-item glass-card" onClick={() => onNavigate('doctor-dashboard')}>
          <div className="option-left">
            <User size={20} color="var(--primary)" />
            <span>Doctor Dashboard</span>
          </div>
          <ChevronRight size={16} />
        </div>

        <div className="option-item glass-card">
          <div className="option-left">
            <Shield size={20} color="var(--success)" />
            <span>Medical History</span>
          </div>
          <ChevronRight size={16} />
        </div>

        <div className="option-item glass-card">
          <div className="option-left">
            <Phone size={20} color="var(--critical)" />
            <span>Emergency Contacts</span>
          </div>
          <ChevronRight size={16} />
        </div>

        <div className="option-item glass-card" onClick={() => onNavigate('pairing')}>
          <div className="option-left">
            <Cpu size={20} color="var(--warning)" />
            <span>Connected Devices</span>
          </div>
          <ChevronRight size={16} />
        </div>

        {/* Dark Mode Toggle */}
        <div className="option-item glass-card" onClick={toggleTheme}>
          <div className="option-left">
            {theme === 'dark' ? <Sun size={20} color="var(--warning)" /> : <Moon size={20} color="var(--text-secondary)" />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </div>
          <div className="toggle-switch">
            <div className={`switch-thumb ${theme === 'dark' ? 'active' : ''}`} />
          </div>
        </div>
      </div>

      {/* Logout */}
      <button className="logout-btn glass-card" onClick={onLogout}>
        <LogOut size={20} />
        <span>Log Out</span>
      </button>

      <style>{`
        .profile-screen {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-bottom: 100px;
        }
        h1 { font-size: 28px; font-weight: 800; }
        .user-card {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .avatar {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          font-weight: 700;
          font-size: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .user-details h2 { font-size: 20px; font-weight: 700; margin: 0; }
        .user-details p { font-size: 13px; color: var(--text-secondary); margin-top: 4px; }
        
        .edit-toggle-btn {
          width: 100%;
          padding: 16px;
          border: none;
          font-weight: 700;
          color: var(--primary);
          cursor: pointer;
        }
        .edit-form {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .edit-form h3 { font-size: 16px; font-weight: 700; }
        .input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .input-group label {
          font-size: 11px;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
        }
        .input-group input {
          padding: 10px 14px;
          border-radius: 8px;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          color: var(--text-primary);
          outline: none;
        }
        .save-btn {
          margin-top: 10px;
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
        }

        .options-list { display: flex; flex-direction: column; gap: 12px; }
        .option-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          cursor: pointer;
        }
        .option-left { display: flex; align-items: center; gap: 14px; }
        .option-left span { font-weight: 600; font-size: 15px; }
        
        .toggle-switch {
          width: 44px;
          height: 24px;
          border-radius: 12px;
          background: var(--text-tertiary);
          position: relative;
          padding: 2px;
        }
        .switch-thumb {
          width: 20px;
          height: 200%;
          max-height: 20px;
          border-radius: 50%;
          background: white;
          transition: transform 0.3s;
        }
        .switch-thumb.active {
          transform: translateX(20px);
          background: var(--primary);
        }
        
        .logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          border: none;
          color: var(--critical);
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
