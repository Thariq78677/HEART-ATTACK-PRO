import React from 'react';
import { ShieldCheck, Moon, Activity, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function AIInsights() {
  const factors = [
    { name: 'Blood Pressure', status: 'Optimal', value: '118/75 mmHg', isGood: true },
    { name: 'Avg Heart Rate', status: 'Stable', value: '72 BPM', isGood: true },
    { name: 'Oxygen Saturation', status: 'Excellent', value: '98%', isGood: true },
    { name: 'Sleep Quality', status: 'Needs Improvement', value: '6h 12m', isGood: false },
  ];

  return (
    <div className="insights-screen">
      <div className="header">
        <h1>AI Predictions</h1>
        <p>Predictive health analytics powered by HeartGuard AI</p>
      </div>

      {/* Risk Circle Card */}
      <div className="risk-card glass-card">
        <div className="risk-radial">
          <svg className="radial-svg" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" className="radial-bg" />
            <circle cx="50" cy="50" r="40" className="radial-progress" />
          </svg>
          <div className="risk-text">
            <h2>12%</h2>
            <span>Low Risk</span>
          </div>
        </div>
        <div className="risk-details">
          <h3>Cardiovascular Risk</h3>
          <p>Based on your last 7 days of IoT data, your current cardiovascular event risk is classified as low.</p>
          <div className="confidence">
            <span>Prediction Confidence:</span>
            <strong>94.2%</strong>
          </div>
        </div>
      </div>

      {/* Contributing Factors */}
      <div className="section-title">
        <h3>Contributing Factors</h3>
      </div>
      
      <div className="factors-list">
        {factors.map((factor, index) => (
          <div key={index} className="factor-item glass-card">
            <div className="factor-info">
              <h4>{factor.name}</h4>
              <span>{factor.value}</span>
            </div>
            <div className={`factor-status ${factor.isGood ? 'good' : 'bad'}`}>
              {factor.isGood ? <ArrowDownRight size={16} /> : <ArrowUpRight size={16} />}
              <span>{factor.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* AI Recommendations */}
      <div className="section-title">
        <h3>AI Recommendations</h3>
      </div>

      <div className="recommendations">
        <div className="rec-card glass-card">
          <Moon size={24} color="var(--primary)" />
          <div>
            <h4>Optimize Rest Schedule</h4>
            <p>Your REM sleep was 15% below target. Aim for a consistent sleep time tonight to aid recovery.</p>
          </div>
        </div>
        
        <div className="rec-card glass-card">
          <Activity size={24} color="var(--success)" />
          <div>
            <h4>Active Recovery Zone</h4>
            <p>Your heart rate recovery is excellent. Today is optimal for a moderate-intensity cardio session.</p>
          </div>
        </div>
      </div>

      <style>{`
        .insights-screen {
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
        .risk-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .risk-radial {
          position: relative;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .radial-svg {
          transform: rotate(-90deg);
          width: 100%;
          height: 100%;
        }
        .radial-bg {
          fill: none;
          stroke: var(--glass-border);
          stroke-width: 8;
        }
        .radial-progress {
          fill: none;
          stroke: var(--success);
          stroke-width: 8;
          stroke-dasharray: 251.2;
          stroke-dashoffset: 221; /* (100-12)/100 * 251.2 */
          stroke-linecap: round;
        }
        .risk-text {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .risk-text h2 { font-size: 22px; font-weight: 800; }
        .risk-text span { font-size: 10px; color: var(--text-secondary); text-transform: uppercase; font-weight: 600; }
        .risk-details { flex: 1; }
        .risk-details h3 { font-size: 18px; font-weight: 700; margin-bottom: 6px; }
        .risk-details p { font-size: 12px; color: var(--text-secondary); line-height: 1.5; margin: 0 0 10px 0; }
        .confidence { font-size: 11px; display: flex; gap: 4px; }
        .confidence span { color: var(--text-secondary); }
        .factors-list { display: flex; flex-direction: column; gap: 12px; }
        .factor-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
        }
        .factor-info h4 { font-size: 14px; font-weight: 700; }
        .factor-info span { font-size: 12px; color: var(--text-secondary); }
        .factor-status { display: flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; padding: 4px 8px; border-radius: 100px; }
        .factor-status.good { background: rgba(52, 199, 89, 0.1); color: var(--success); }
        .factor-status.bad { background: rgba(255, 159, 10, 0.1); color: var(--warning); }
        .recommendations { display: flex; flex-direction: column; gap: 12px; }
        .rec-card { display: flex; gap: 16px; padding: 18px; }
        .rec-card h4 { font-size: 15px; font-weight: 700; }
        .rec-card p { font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.5; }
      `}</style>
    </div>
  );
}
