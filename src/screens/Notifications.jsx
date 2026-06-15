import React, { useEffect, useState } from 'react';
import { ChevronLeft, BatteryCharging, Calendar, ShieldAlert, AlertTriangle } from 'lucide-react';
import useHealthData from '../hooks/useHealthData';

const fallbackNotifications = [
  { id: 1, type: 'critical', title: 'High Heart Rate Alert', desc: 'Heart rate exceeded 120 BPM while resting. Consider resting or deep breathing.', time: '10m ago' },
  { id: 2, type: 'device', title: 'Device Battery Low', desc: 'HeartGuard Pro Watch is at 15%. Plug it in to prevent data gaps.', time: '1h ago' },
  { id: 3, type: 'medication', title: 'Medication Reminder', desc: 'Time for Aspirin 75mg. Take with food.', time: '2h ago' },
  { id: 4, type: 'appointment', title: 'Upcoming Appointment', desc: 'Consultation with Dr. Patel tomorrow at 10:00 AM.', time: '5h ago' },
];

export default function Notifications({ onBack }) {
  const { fetchNotifications } = useHealthData();
  const [list, setList] = useState([]);

  useEffect(() => {
    async function loadNotifications() {
      const data = await fetchNotifications();
      if (data && data.length > 0) {
        const mapped = data.map(n => ({
          id: n.id,
          type: n.category || 'warning',
          title: n.title,
          desc: n.message,
          time: new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
        setList(mapped);
      } else {
        setList(fallbackNotifications);
      }
    }

    loadNotifications();
  }, [fetchNotifications]);

  const getIcon = (type) => {
    switch (type) {
      case 'critical': return <ShieldAlert size={20} color="var(--critical)" />;
      case 'device': return <BatteryCharging size={20} color="var(--primary)" />;
      case 'medication': return <AlertTriangle size={20} color="var(--success)" />;
      default: return <Calendar size={20} color="var(--warning)" />;
    }
  };

  const getBorderColor = (type) => {
    switch (type) {
      case 'critical': return 'var(--critical)';
      case 'device': return 'var(--primary)';
      case 'medication': return 'var(--success)';
      default: return 'var(--warning)';
    }
  };

  return (
    <div className="notifications-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn glass-card" onClick={onBack}>
          <ChevronLeft size={20} />
        </button>
        <h1>Notifications</h1>
        <div style={{ width: 40 }} />
      </div>

      <div className="list">
        {list.map(notif => (
          <div 
            key={notif.id} 
            className="notif-card glass-card"
            style={{ borderLeft: `4px solid ${getBorderColor(notif.type)}` }}
          >
            <div className="notif-icon">
              {getIcon(notif.type)}
            </div>
            <div className="notif-content">
              <div className="notif-header">
                <h4>{notif.title}</h4>
                <span>{notif.time}</span>
              </div>
              <p>{notif.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .notifications-screen {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-bottom: 50px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .back-btn {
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
        h1 { font-size: 20px; font-weight: 700; }
        .list { display: flex; flex-direction: column; gap: 14px; }
        .notif-card {
          display: flex;
          gap: 16px;
          padding: 16px;
          border-radius: var(--radius-md);
        }
        .notif-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .notif-content { flex: 1; }
        .notif-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px; }
        .notif-header h4 { font-size: 15px; font-weight: 700; }
        .notif-header span { font-size: 11px; color: var(--text-secondary); }
        .notif-content p { font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin: 0; }
      `}</style>
    </div>
  );
}
