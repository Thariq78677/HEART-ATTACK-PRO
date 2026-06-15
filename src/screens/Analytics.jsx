import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Download, Share2, FileText, ChevronRight } from 'lucide-react';

const mockData = [
  { name: 'Mon', hr: 72, spo2: 98, temp: 36.6 },
  { name: 'Tue', hr: 75, spo2: 97, temp: 36.8 },
  { name: 'Wed', hr: 80, spo2: 98, temp: 36.5 },
  { name: 'Thu', hr: 70, spo2: 99, temp: 36.6 },
  { name: 'Fri', hr: 68, spo2: 98, temp: 36.7 },
  { name: 'Sat', hr: 74, spo2: 98, temp: 36.6 },
  { name: 'Sun', hr: 72, spo2: 98, temp: 36.6 },
];

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('weekly');

  return (
    <div className="analytics-screen">
      <div className="header">
        <h1>Health Analytics</h1>
        <p>Your heart trends and biometric history</p>
      </div>

      <div className="tabs glass-card">
        {['daily', 'weekly', 'monthly'].map(tab => (
          <button 
            key={tab} 
            className={`tab-btn ${timeframe === tab ? 'active' : ''}`}
            onClick={() => setTimeframe(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Heart Rate Trend Chart */}
      <div className="chart-card glass-card">
        <div className="chart-header">
          <h3>Heart Rate Trend</h3>
          <span>Average: 73 BPM</span>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--critical)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--critical)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" domain={[60, 100]} />
              <Tooltip />
              <Area type="monotone" dataKey="hr" stroke="var(--critical)" fillOpacity={1} fill="url(#colorHr)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* SpO2 Trend Chart */}
      <div className="chart-card glass-card">
        <div className="chart-header">
          <h3>Oxygen Saturation (SpO2)</h3>
          <span>Average: 98%</span>
        </div>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={mockData}>
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" domain={[95, 100]} />
              <Tooltip />
              <Line type="monotone" dataKey="spo2" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Export Section */}
      <div className="export-section">
        <button className="export-btn glass-card">
          <FileText size={20} color="var(--primary)" />
          <div className="btn-text">
            <h4>Export PDF Report</h4>
            <p>Ready for clinical review</p>
          </div>
          <Download size={20} />
        </button>
        <button className="export-btn glass-card">
          <Share2 size={20} color="var(--success)" />
          <div className="btn-text">
            <h4>Share with Physician</h4>
            <p>Send secure direct link</p>
          </div>
          <ChevronRight size={20} />
        </button>
      </div>

      <style>{`
        .analytics-screen {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 24px;
          overflow-y: auto;
          padding-bottom: 100px;
        }
        h1 { font-size: 28px; font-weight: 800; }
        p { color: var(--text-secondary); margin-top: 4px; }
        .tabs { display: flex; padding: 4px; border-radius: 14px; }
        .tab-btn {
          flex: 1;
          padding: 10px;
          border: none;
          background: none;
          color: var(--text-secondary);
          font-weight: 600;
          cursor: pointer;
          border-radius: 10px;
          transition: 0.3s;
        }
        .tab-btn.active {
          background: var(--primary);
          color: white;
        }
        .chart-card { padding: 20px; }
        .chart-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; }
        .chart-header h3 { font-size: 16px; font-weight: 700; }
        .chart-header span { font-size: 12px; color: var(--text-secondary); }
        .chart-container { width: 100%; height: 200px; }
        .export-section { display: flex; flex-direction: column; gap: 12px; }
        .export-btn {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          text-align: left;
          border: none;
          cursor: pointer;
          width: 100%;
        }
        .btn-text { flex: 1; }
        .btn-text h4 { font-size: 15px; font-weight: 700; }
        .btn-text p { font-size: 12px; color: var(--text-secondary); margin: 2px 0 0 0; }
      `}</style>
    </div>
  );
}
