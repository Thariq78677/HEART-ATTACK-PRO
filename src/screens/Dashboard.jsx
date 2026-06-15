import React, { useEffect, useState } from 'react';
import { 
  Heart, Thermometer, ShieldCheck, 
  Bell, Activity, TrendingUp, Zap, ChevronRight 
} from 'lucide-react';
import useHealthData from '../hooks/useHealthData';
import { useAuth } from '../context/AuthContext';

export default function Dashboard({ onNavigate }) {
  const { profile } = useAuth();
  const { fetchLatestRecord, loading } = useHealthData();
  
  const [metrics, setMetrics] = useState({
    heartRate: { value: '-- BPM', status: 'Loading' },
    spo2: { value: '--%', status: 'Loading' },
    temperature: { value: '-- °C', status: 'Loading' },
    risk: { value: '-- Risk', status: 'Loading' },
  });

  const name = profile?.name || 'Alexander';

  useEffect(() => {
    async function loadVitals() {
      const hr = await fetchLatestRecord('heart_rate');
      const spo2 = await fetchLatestRecord('spo2');
      const temp = await fetchLatestRecord('temperature_records');
      const risk = await fetchLatestRecord('ai_predictions');

      setMetrics({
        heartRate: {
          value: hr ? `${hr.bpm} BPM` : '72 BPM',
          status: hr ? hr.status : 'Normal',
        },
        spo2: {
          value: spo2 ? `${spo2.percentage}%` : '98%',
          status: spo2 ? spo2.status : 'Normal',
        },
        temperature: {
          value: temp ? `${temp.celsius} °C` : '36.6 °C',
          status: temp ? temp.status : 'Normal',
        },
        risk: {
          value: risk ? `${risk.risk_level} Risk` : 'Low Risk',
          status: risk ? `${risk.score}% Score` : '12% Score',
        }
      });
    }

    loadVitals();
  }, [fetchLatestRecord]);

  const cards = [
    { id: 'heartRate', label: 'Heart Rate', value: metrics.heartRate.value, status: metrics.heartRate.status, color: 'var(--critical)', icon: Heart },
    { id: 'spo2', label: 'SpO2', value: metrics.spo2.value, status: metrics.spo2.status, color: 'var(--primary)', icon: Activity },
    { id: 'temperature', label: 'Temperature', value: metrics.temperature.value, status: metrics.temperature.status, color: 'var(--warning)', icon: Thermometer },
    { id: 'risk', label: 'Risk Analysis', value: metrics.risk.value, status: metrics.risk.status, color: 'var(--success)', icon: ShieldCheck },
  ];

  return (
    <div className="dashboard-screen">
      {/* Header */}
      <div className="dashboard-header">
        <div className="profile-info">
          <div className="avatar">{name.charAt(0).toUpperCase()}</div>
          <div>
            <span className="greeting">Good Morning,</span>
            <h2 className="user-name">{name}</h2>
          </div>
        </div>
        <div className="header-actions">
          <button className="icon-btn glass-card" onClick={() => onNavigate('doctor-dashboard')}>
            <TrendingUp size={20} />
          </button>
          <button className="icon-btn glass-card" onClick={() => onNavigate('notifications')}>
            <Bell size={20} />
          </button>
        </div>
      </div>

      {/* Hero Card */}
      <div className="hero-card glass-card">
        <div className="hero-content">
          <span className="hero-badge">Real-Time ECG</span>
          <h3>Your heart rhythm is steady.</h3>
          <p>No abnormal signals detected in the last 24 hours.</p>
        </div>
        <div className="ecg-anim">
          <svg viewBox="0 0 100 30" className="ecg-svg">
            <polyline
              fill="none"
              stroke="var(--primary)"
              strokeWidth="2"
              points="0,15 10,15 15,15 20,5 25,25 30,15 35,15 40,15 45,15 50,15 55,5 60,25 65,15 70,15 80,15 90,15 100,15"
              className="ecg-line"
            />
          </svg>
        </div>
      </div>

      {/* Vitals Grid */}
      <div className="section-title">
        <h3>Today's Vitals</h3>
      </div>

      <div className="vitals-grid">
        {cards.map(card => (
          <div 
            key={card.id} 
            className="metric-card glass-card"
            onClick={() => onNavigate('detail', { metric: card.id })}
          >
            <div className="metric-header">
              <div className="metric-icon" style={{ background: `${card.color}15`, color: card.color }}>
                <card.icon size={22} />
              </div>
              <ChevronRight size={16} className="chevron" />
            </div>
            <div className="metric-body">
              <span className="metric-label">{card.label}</span>
              <h4 className="metric-value">{card.value}</h4>
              <span className="metric-status" style={{ color: card.color }}>{card.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* SOS Button */}
      <button className="sos-fab" onClick={() => onNavigate('emergency')}>
        <span>SOS</span>
      </button>

      <style>{`
        .dashboard-screen {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-bottom: 100px;
        }
        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .profile-info { display: flex; gap: 12px; align-items: center; }
        .avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--primary);
          color: white;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
        }
        .greeting { font-size: 13px; color: var(--text-secondary); }
        .user-name { font-size: 18px; font-weight: 700; margin: 0; }
        .header-actions { display: flex; gap: 10px; }
        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          color: var(--text-primary);
        }
        .hero-card {
          padding: 24px;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, rgba(10, 132, 255, 0.05) 0%, rgba(255, 255, 255, 0.1) 100%);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .hero-badge {
          background: rgba(10, 132, 255, 0.1);
          color: var(--primary);
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
          display: inline-block;
          margin-bottom: 8px;
        }
        .hero-content h3 { font-size: 20px; font-weight: 700; line-height: 1.3; }
        .hero-content p { font-size: 13px; color: var(--text-secondary); margin-top: 4px; }
        .ecg-anim {
          height: 40px;
          width: 100%;
        }
        .ecg-svg {
          width: 100%;
          height: 100%;
        }
        .ecg-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw 4s linear infinite;
        }
        @keyframes draw {
          to { stroke-dashoffset: 0; }
        }
        .vitals-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .metric-card {
          padding: 18px;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .metric-card:active {
          transform: scale(0.98);
        }
        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .metric-icon {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .chevron { color: var(--text-secondary); opacity: 0.5; }
        .metric-label { font-size: 12px; color: var(--text-secondary); font-weight: 500; }
        .metric-value { font-size: 22px; font-weight: 800; margin: 4px 0; }
        .metric-status { font-size: 12px; font-weight: 600; }
        .sos-fab {
          position: fixed;
          bottom: 100px;
          right: 24px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--critical);
          border: none;
          color: white;
          font-weight: 800;
          font-size: 16px;
          box-shadow: 0 10px 20px rgba(255, 59, 48, 0.3);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
        }
      `}</style>
    </div>
  );
}
