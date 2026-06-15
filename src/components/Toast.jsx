import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`toast-container glass-card ${type}`}>
      <div className="toast-icon">
        {type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
      </div>
      <span className="toast-message">{message}</span>
      <button className="toast-close" onClick={onClose}>
        <X size={14} />
      </button>

      <style>{`
        .toast-container {
          position: fixed;
          top: 60px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 9999;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 18px;
          border-radius: var(--radius-md);
          min-width: 280px;
          max-width: 380px;
          box-shadow: var(--shadow-medium);
          animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .toast-container.success {
          border-left: 4px solid var(--success);
          color: var(--success);
        }
        .toast-container.error {
          border-left: 4px solid var(--critical);
          color: var(--critical);
        }
        .toast-icon {
          display: flex;
          align-items: center;
        }
        .toast-message {
          flex: 1;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .toast-close {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 2px;
          display: flex;
          align-items: center;
          opacity: 0.6;
          transition: 0.2s;
        }
        .toast-close:hover {
          opacity: 1;
        }
        @keyframes slideDown {
          from {
            transform: translate(-50%, -20px);
            opacity: 0;
          }
          to {
            transform: translate(-50%, 0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
