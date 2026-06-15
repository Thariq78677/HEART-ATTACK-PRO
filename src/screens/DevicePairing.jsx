import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scan, Wifi, Battery, Activity } from 'lucide-react';
import useHealthData from '../hooks/useHealthData';

export default function DevicePairing({ onFinish }) {
  const { fetchConnectedDevices } = useHealthData();
  const [scanning, setScanning] = useState(true);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    async function loadDevices() {
      // 1. Try to fetch connected devices from Supabase
      const data = await fetchConnectedDevices();
      
      if (data && data.length > 0) {
        setDevices(data.map(d => ({
          id: d.id,
          name: d.device_name || 'HeartGuard Pro Watch',
          battery: d.battery_level ? `${d.battery_level}%` : '92%',
          signal: d.signal_strength || 'Strong',
          version: d.firmware_version || 'v2.4.1'
        })));
        setScanning(false);
      } else {
        // Fallback or scan animation if no devices registered in DB
        const timer = setTimeout(() => {
          setDevices([
            { id: 1, name: 'HeartGuard Pro Watch', battery: '92%', signal: 'Strong', version: 'v2.4.1' },
          ]);
          setScanning(false);
        }, 2500);
        return () => clearTimeout(timer);
      }
    }

    loadDevices();
  }, [fetchConnectedDevices]);

  return (
    <div className="pairing-screen">
      <div className="header">
        <h1>Connect Device</h1>
        <p>Scanning for nearby HeartGuard IoT devices</p>
      </div>

      <div className="scan-area">
        <div className={`radar ${scanning ? 'active' : ''}`}>
          <div className="radar-circle circle-1"></div>
          <div className="radar-circle circle-2"></div>
          <div className="radar-circle circle-3"></div>
          <Scan size={40} color={scanning ? 'var(--primary)' : 'var(--text-secondary)'} />
        </div>
      </div>

      <div className="devices-list">
        <h3>{scanning ? 'Searching...' : 'Available Devices'}</h3>
        
        <AnimatePresence>
          {devices.map(device => (
            <motion.div 
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="device-card glass-card"
            >
              <div className="device-info">
                <div className="icon-box">
                  <Activity color="var(--primary)" />
                </div>
                <div>
                  <h4>{device.name}</h4>
                  <p>Firmware {device.version}</p>
                </div>
              </div>
              
              <div className="device-stats">
                <div className="stat">
                  <Battery size={14} />
                  <span>{device.battery}</span>
                </div>
                <div className="stat">
                  <Wifi size={14} />
                  <span>{device.signal}</span>
                </div>
              </div>

              <button className="connect-btn" onClick={onFinish}>
                Connect
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <style>{`
        .pairing-screen {
          flex: 1;
          padding: 60px 30px;
          display: flex;
          flex-direction: column;
          background: var(--bg-light);
        }
        .header { margin-bottom: 40px; }
        h1 { font-size: 28px; font-weight: 800; }
        p { color: var(--text-secondary); margin-top: 5px; }
        .scan-area {
          height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 40px;
        }
        .radar {
          width: 150px;
          height: 150px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .radar-circle {
          position: absolute;
          border: 1px solid var(--primary);
          border-radius: 50%;
          opacity: 0;
        }
        .radar.active .circle-1 { animation: radar-wave 3s infinite; }
        .radar.active .circle-2 { animation: radar-wave 3s 1s infinite; }
        .radar.active .circle-3 { animation: radar-wave 3s 2s infinite; }
        
        @keyframes radar-wave {
          0% { width: 40px; height: 40px; opacity: 1; }
          100% { width: 250px; height: 250px; opacity: 0; }
        }

        .devices-list h3 { font-size: 14px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 15px; }
        .device-card {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .device-info { display: flex; gap: 15px; align-items: center; }
        .icon-box { background: rgba(10, 132, 255, 0.1); padding: 12px; border-radius: 12px; }
        .device-info h4 { font-size: 18px; margin-bottom: 2px; }
        .device-info p { font-size: 13px; margin: 0; }
        .device-stats { display: flex; gap: 20px; }
        .stat { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-secondary); }
        .connect-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: none;
          background: var(--primary);
          color: white;
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
