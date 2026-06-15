import React, { useState } from 'react';
import { Phone, MapPin, Share2, FileText, CheckCircle2 } from 'lucide-react';
import useHealthData from '../hooks/useHealthData';
import Toast from '../components/Toast';

export default function Emergency() {
  const { triggerEmergencyAlert, error: dbError } = useHealthData();
  const [sosActive, setSosActive] = useState(false);
  const [timelineStep, setTimelineStep] = useState(0);
  const [toast, setToast] = useState(null);

  const triggerSOS = async () => {
    setSosActive(true);
    
    // 1. Fetch current GPS location (simulated or real browser GPS)
    let latitude = 37.7749;
    let longitude = -122.4194;
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          latitude = position.coords.latitude;
          longitude = position.coords.longitude;
          sendAlert(latitude, longitude);
        },
        () => {
          sendAlert(latitude, longitude); // Fallback to simulated GPS
        }
      );
    } else {
      sendAlert(latitude, longitude);
    }
  };

  const sendAlert = async (lat, lng) => {
    const res = await triggerEmergencyAlert({
      latitude: lat,
      longitude: lng,
      alert_message: 'Emergency SOS button pressed manually by user.',
    });

    if (res.success) {
      setToast({ message: 'Emergency SOS alert broadcasted successfully!', type: 'success' });
      // Simulate timeline sequence
      setTimeout(() => setTimelineStep(1), 1000);
      setTimeout(() => setTimelineStep(2), 2500);
      setTimeout(() => setTimelineStep(3), 4000);
    } else {
      setToast({ message: res.error || 'Failed to dispatch SOS alert', type: 'error' });
      setSosActive(false);
    }
  };

  return (
    <div className="emergency-screen">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <div className="header">
        <h1>Emergency Center</h1>
        <p>Get immediate medical assistance and alert contacts</p>
      </div>

      {/* SOS Button Area */}
      <div className="sos-area">
        {!sosActive ? (
          <button className="large-sos-btn" onClick={triggerSOS}>
            <div className="inner-pulse">
              <span>SOS</span>
              <p>Hold or Tap to Alert</p>
            </div>
          </button>
        ) : (
          <div className="sos-active-card glass-card">
            <div className="alert-spinner"></div>
            <h3>Emergency Mode Active</h3>
            <p>Broadcasting GPS and health metrics to responders...</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="actions-grid">
        <button className="action-card glass-card">
          <Phone size={24} color="var(--critical)" />
          <span>Call Hospital</span>
        </button>
        <button className="action-card glass-card">
          <Phone size={24} color="var(--primary)" />
          <span>Emergency Contact</span>
        </button>
        <button className="action-card glass-card">
          <MapPin size={24} color="var(--success)" />
          <span>Share Location</span>
        </button>
        <button className="action-card glass-card">
          <FileText size={24} color="var(--warning)" />
          <span>Share Health PDF</span>
        </button>
      </div>

      {/* Timeline */}
      {sosActive && (
        <div className="timeline-card glass-card">
          <h3>Emergency Timeline</h3>
          <div className="timeline">
            <div className={`timeline-item ${timelineStep >= 1 ? 'active' : ''}`}>
              <CheckCircle2 size={16} />
              <div>
                <h4>Alert Broadcasted</h4>
                <p>GPS and medical info sent to Supabase dashboard</p>
              </div>
            </div>
            <div className={`timeline-item ${timelineStep >= 2 ? 'active' : ''}`}>
              <CheckCircle2 size={16} />
              <div>
                <h4>Contacts Notified</h4>
                <p>SMS sent to Alexander & Dr. Patel</p>
              </div>
            </div>
            <div className={`timeline-item ${timelineStep >= 3 ? 'active' : ''}`}>
              <CheckCircle2 size={16} />
              <div>
                <h4>Ambulance Dispatched</h4>
                <p>ETA: 8 minutes (Unit #12)</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .emergency-screen {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-bottom: 100px;
        }
        h1 { font-size: 28px; font-weight: 800; color: var(--text-primary); }
        p { color: var(--text-secondary); margin-top: 4px; }
        .sos-area {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px 0;
        }
        .large-sos-btn {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: rgba(255, 59, 48, 0.1);
          border: 4px solid var(--critical);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: sos-glow 2s infinite;
        }
        .inner-pulse {
          width: 160px;
          height: 160px;
          border-radius: 50%;
          background: var(--critical);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .inner-pulse span { font-size: 36px; font-weight: 800; }
        .inner-pulse p { font-size: 10px; opacity: 0.8; text-transform: uppercase; margin-top: 4px; }
        
        @keyframes sos-glow {
          0% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0.4); }
          70% { box-shadow: 0 0 0 30px rgba(255, 59, 48, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 59, 48, 0); }
        }

        .sos-active-card {
          padding: 24px;
          text-align: center;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          border-color: var(--critical);
        }
        .alert-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid rgba(255, 59, 48, 0.2);
          border-top-color: var(--critical);
          border-radius: 50%;
          animation: spin 1s infinite linear;
        }
        @keyframes spin { to { transform: rotate(360deg); } }

        .actions-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }
        .action-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          color: var(--text-primary);
        }
        .timeline-card { padding: 20px; }
        .timeline-card h3 { font-size: 16px; font-weight: 700; margin-bottom: 16px; }
        .timeline { display: flex; flex-direction: column; gap: 16px; }
        .timeline-item { display: flex; gap: 12px; opacity: 0.4; transition: opacity 0.5s; }
        .timeline-item.active { opacity: 1; color: var(--text-primary); }
        .timeline-item h4 { font-size: 14px; font-weight: 700; }
        .timeline-item p { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
      `}</style>
    </div>
  );
}
