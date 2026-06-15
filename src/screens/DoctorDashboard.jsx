import React, { useEffect, useState } from 'react';
import { ChevronLeft, User, Video, FileText, Calendar } from 'lucide-react';
import useHealthData from '../hooks/useHealthData';
import Toast from '../components/Toast';

const fallbackPatients = [
  { id: 1, name: 'Alexander (You)', status: 'Stable', age: 34, hr: '72 BPM', risk: 'Low' },
  { id: 2, name: 'Sarah Connor', status: 'Elevated HR', age: 45, hr: '98 BPM', risk: 'Medium' },
  { id: 3, name: 'Bruce Wayne', status: 'Arrhythmia Warning', age: 42, hr: '105 BPM', risk: 'High' },
];

export default function DoctorDashboard({ onBack }) {
  const { fetchDoctors, fetchAppointments, error: dbError } = useHealthData();
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    async function loadDoctorData() {
      const docs = await fetchDoctors();
      const apps = await fetchAppointments();
      if (docs) setDoctors(docs);
      if (apps) setAppointments(apps);
    }

    loadDoctorData();
  }, [fetchDoctors, fetchAppointments]);

  useEffect(() => {
    if (dbError) {
      setToast({ message: dbError, type: 'error' });
    }
  }, [dbError]);

  return (
    <div className="doctor-screen">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* Header */}
      <div className="header">
        <button className="back-btn glass-card" onClick={onBack}>
          <ChevronLeft size={20} />
        </button>
        <h1>Doctor Portal</h1>
        <div style={{ width: 40 }} />
      </div>

      {/* Appointments List */}
      <div className="section-title">
        <h3>My Appointments</h3>
      </div>

      <div className="appointments-list">
        {appointments.length > 0 ? (
          appointments.map(app => (
            <div key={app.id} className="app-card glass-card">
              <div className="app-info">
                <Calendar size={18} color="var(--primary)" />
                <div>
                  <h4>Dr. {app.doctors?.name || 'Medical Specialist'}</h4>
                  <p>{app.doctors?.specialty || 'General Cardiology'}</p>
                </div>
              </div>
              <div className="app-time">
                <span>Time:</span>
                <strong>{new Date(app.appointment_time).toLocaleString()}</strong>
              </div>
            </div>
          ))
        ) : (
          <div className="no-data glass-card">No scheduled medical appointments found.</div>
        )}
      </div>

      {/* Patient List */}
      <div className="section-title">
        <h3>Active Monitoring Patients</h3>
      </div>

      <div className="patients-list">
        {fallbackPatients.map(patient => (
          <div key={patient.id} className="patient-card glass-card">
            <div className="patient-header">
              <div className="patient-avatar">
                <User size={18} />
              </div>
              <div className="patient-info">
                <h4>{patient.name}</h4>
                <p>Age: {patient.age} | Vitals Connected</p>
              </div>
              <span className={`status-badge ${patient.risk.toLowerCase()}`}>
                {patient.risk}
              </span>
            </div>
            
            <div className="patient-vitals">
              <div className="vital">
                <span>Heart Rate</span>
                <strong>{patient.hr}</strong>
              </div>
              <div className="vital">
                <span>ECG Analysis</span>
                <strong style={{ color: patient.risk === 'High' ? 'var(--critical)' : 'inherit' }}>
                  {patient.status}
                </strong>
              </div>
            </div>

            <div className="patient-actions">
              <button className="btn-action glass-card">
                <Video size={16} />
                <span>Consult</span>
              </button>
              <button className="btn-action glass-card">
                <FileText size={16} />
                <span>Reports</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .doctor-screen {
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
        
        .appointments-list { display: flex; flex-direction: column; gap: 12px; }
        .app-card { padding: 16px; display: flex; flex-direction: column; gap: 10px; }
        .app-info { display: flex; align-items: center; gap: 12px; }
        .app-info h4 { font-size: 15px; font-weight: 700; }
        .app-info p { font-size: 12px; color: var(--text-secondary); margin: 2px 0 0 0; }
        .app-time { display: flex; justify-content: space-between; font-size: 13px; border-top: 1px solid var(--glass-border); padding-top: 8px; }
        
        .no-data { padding: 16px; text-align: center; font-size: 13px; color: var(--text-secondary); }

        .patients-list { display: flex; flex-direction: column; gap: 16px; }
        .patient-card { padding: 20px; display: flex; flex-direction: column; gap: 16px; }
        .patient-header { display: flex; align-items: center; gap: 12px; position: relative; }
        .patient-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(10, 132, 255, 0.1);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .patient-info h4 { font-size: 16px; font-weight: 700; margin: 0; }
        .patient-info p { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
        
        .status-badge {
          position: absolute;
          right: 0;
          top: 0;
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
        }
        .status-badge.low { background: rgba(52, 199, 89, 0.1); color: var(--success); }
        .status-badge.medium { background: rgba(255, 159, 10, 0.1); color: var(--warning); }
        .status-badge.high { background: rgba(255, 59, 48, 0.1); color: var(--critical); }

        .patient-vitals {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 16px;
          background: rgba(255, 255, 255, 0.03);
          padding: 12px;
          border-radius: 12px;
        }
        .vital { display: flex; flex-direction: column; gap: 4px; }
        .vital span { font-size: 11px; color: var(--text-secondary); }
        .vital strong { font-size: 14px; }

        .patient-actions { display: flex; gap: 12px; }
        .btn-action {
          flex: 1;
          padding: 10px;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
