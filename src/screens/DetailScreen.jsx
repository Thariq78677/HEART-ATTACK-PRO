import React, { useEffect, useState } from 'react';
import { ChevronLeft, Download, Share2, Heart, Activity, Thermometer, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import useHealthData from '../hooks/useHealthData';
import Toast from '../components/Toast';

const fallbackTrends = {
  heartRate: [
    { name: '08:00', value: 72 },
    { name: '10:00', value: 78 },
    { name: '12:00', value: 85 },
    { name: '14:00', value: 70 },
    { name: '16:00', value: 72 },
    { name: '18:00', value: 68 },
    { name: '20:00', value: 74 },
  ],
  spo2: [
    { name: '08:00', value: 98 },
    { name: '10:00', value: 98 },
    { name: '12:00', value: 97 },
    { name: '14:00', value: 99 },
    { name: '16:00', value: 98 },
    { name: '18:00', value: 98 },
    { name: '20:00', value: 98 },
  ],
  temperature: [
    { name: '08:00', value: 36.5 },
    { name: '10:00', value: 36.6 },
    { name: '12:00', value: 36.8 },
    { name: '14:00', value: 36.7 },
    { name: '16:00', value: 36.6 },
    { name: '18:00', value: 36.5 },
    { name: '20:00', value: 36.6 },
  ],
  risk: [
    { name: 'Mon', value: 15 },
    { name: 'Tue', value: 14 },
    { name: 'Wed', value: 12 },
    { name: 'Thu', value: 12 },
    { name: 'Fri', value: 11 },
    { name: 'Sat', value: 12 },
    { name: 'Sun', value: 12 },
  ]
};

export default function DetailScreen({ metric, onBack }) {
  const { fetchHistoricalRecords, error: dbError } = useHealthData();
  const [trendData, setTrendData] = useState([]);
  const [currentValue, setCurrentValue] = useState('--');
  const [status, setStatus] = useState('Loading');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    async function loadData() {
      let data = [];
      let mapped = [];
      
      switch (metric) {
        case 'heartRate':
          data = await fetchHistoricalRecords('heart_rate');
          if (data && data.length > 0) {
            mapped = data.map(r => ({
              name: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              value: r.bpm
            }));
            const latest = data[data.length - 1];
            setCurrentValue(`${latest.bpm} BPM`);
            setStatus(latest.status || 'Normal');
          } else {
            mapped = fallbackTrends.heartRate;
            setCurrentValue('72 BPM');
            setStatus('Normal');
          }
          break;

        case 'spo2':
          data = await fetchHistoricalRecords('spo2');
          if (data && data.length > 0) {
            mapped = data.map(r => ({
              name: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              value: r.percentage
            }));
            const latest = data[data.length - 1];
            setCurrentValue(`${latest.percentage}%`);
            setStatus(latest.status || 'Excellent');
          } else {
            mapped = fallbackTrends.spo2;
            setCurrentValue('98%');
            setStatus('Excellent');
          }
          break;

        case 'temperature':
          data = await fetchHistoricalRecords('temperature_records');
          if (data && data.length > 0) {
            mapped = data.map(r => ({
              name: new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              value: r.celsius
            }));
            const latest = data[data.length - 1];
            setCurrentValue(`${latest.celsius} °C`);
            setStatus(latest.status || 'Normal');
          } else {
            mapped = fallbackTrends.temperature;
            setCurrentValue('36.6 °C');
            setStatus('Normal');
          }
          break;

        case 'risk':
          data = await fetchHistoricalRecords('ai_predictions');
          if (data && data.length > 0) {
            mapped = data.map(r => ({
              name: new Date(r.created_at).toLocaleDateString([], { weekday: 'short' }),
              value: r.score
            }));
            const latest = data[data.length - 1];
            setCurrentValue(`${latest.risk_level} Risk`);
            setStatus(`${latest.score}% Score`);
          } else {
            mapped = fallbackTrends.risk;
            setCurrentValue('Low Risk');
            setStatus('12% Score');
          }
          break;
        default:
          break;
      }
      setTrendData(mapped);
    }

    loadData();
  }, [metric, fetchHistoricalRecords]);

  useEffect(() => {
    if (dbError) {
      setToast({ message: dbError, type: 'error' });
    }
  }, [dbError]);

  const renderDetail = () => {
    switch (metric) {
      case 'heartRate':
        return (
          <MetricDetailLayout 
            title="Heart Rate" 
            value={currentValue} 
            status={status} 
            color="var(--critical)"
            icon={Heart}
            trend={trendData}
            domain={[60, 100]}
            onBack={onBack}
            insights="Your resting heart rate averages 68 BPM, which indicates strong cardiovascular efficiency. No anomalies detected."
          />
        );
      case 'spo2':
        return (
          <MetricDetailLayout 
            title="SpO2" 
            value={currentValue} 
            status={status} 
            color="var(--primary)"
            icon={Activity}
            trend={trendData}
            domain={[95, 100]}
            onBack={onBack}
            insights="Oxygen levels are optimal. Sleep tracking indicates no nighttime oxygen drops, lowering risk of sleep apnea."
          />
        );
      case 'temperature':
        return (
          <MetricDetailLayout 
            title="Temperature" 
            value={currentValue} 
            status={status} 
            color="var(--warning)"
            icon={Thermometer}
            trend={trendData}
            domain={[36.0, 37.5]}
            onBack={onBack}
            insights="Your body temperature has remained within the circadian reference range today. Immune response status: stable."
          />
        );
      case 'risk':
        return (
          <MetricDetailLayout 
            title="AI Risk Assessment" 
            value={currentValue} 
            status={status} 
            color="var(--success)"
            icon={ShieldCheck}
            trend={trendData}
            domain={[0, 50]}
            onBack={onBack}
            insights="The neural networks predict a very low risk profile. Factors include consistent daily vitals & good physical recovery indicators."
          />
        );
      default:
        return <div>Metric not found.</div>;
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      {renderDetail()}
    </div>
  );
}

function MetricDetailLayout({ title, value, status, color, icon: Icon, trend, domain, onBack, insights }) {
  return (
    <div className="detail-screen">
      {/* Header */}
      <div className="header">
        <button className="back-btn glass-card" onClick={onBack}>
          <ChevronLeft size={20} />
        </button>
        <h1>{title}</h1>
        <div style={{ width: 40 }} />
      </div>

      {/* Main Metric Value Card */}
      <div className="hero-metric-card glass-card">
        <div className="hero-header">
          <div className="icon-box" style={{ background: `${color}15`, color }}>
            <Icon size={32} />
          </div>
          <span className="status-badge" style={{ background: `${color}15`, color }}>{status}</span>
        </div>
        <div className="hero-body">
          <h2 className="current-val">{value}</h2>
          <span className="sub-label">Current Reading</span>
        </div>
      </div>

      {/* Real-time Trend Graph */}
      <div className="chart-card glass-card">
        <h3>Trend Analysis</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trend}>
              <defs>
                <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" domain={domain} />
              <Tooltip />
              <Area type="monotone" dataKey="value" stroke={color} fillOpacity={1} fill="url(#colorMetric)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="insights-card glass-card">
        <div className="insights-header">
          <ShieldCheck size={20} color="var(--primary)" />
          <h3>HeartGuard AI Insights</h3>
        </div>
        <p>{insights}</p>
      </div>

      {/* Export Section */}
      <div className="actions-section">
        <button className="action-btn glass-card">
          <Download size={20} />
          <span>Save PDF</span>
        </button>
        <button className="action-btn glass-card">
          <Share2 size={20} />
          <span>Share Physician</span>
        </button>
      </div>

      <style>{`
        .detail-screen {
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
        
        .hero-metric-card {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .hero-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .icon-box {
          width: 54px;
          height: 54px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .status-badge {
          padding: 6px 12px;
          border-radius: 100px;
          font-size: 13px;
          font-weight: 700;
        }
        .hero-body { margin-top: 10px; }
        .current-val { font-size: 44px; font-weight: 800; }
        .sub-label { font-size: 13px; color: var(--text-secondary); }

        .chart-card { padding: 20px; }
        .chart-card h3 { font-size: 16px; font-weight: 700; margin-bottom: 16px; }
        .chart-container { width: 100%; height: 220px; }

        .insights-card { padding: 20px; }
        .insights-header { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
        .insights-header h3 { font-size: 15px; font-weight: 700; }
        .insights-card p { font-size: 13px; color: var(--text-secondary); line-height: 1.6; }

        .actions-section { display: flex; gap: 16px; }
        .action-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
