import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Activity, ShieldCheck, Zap } from 'lucide-react';

const slides = [
    {
        title: 'Real-Time Heart Monitoring',
        description: 'Keep track of your vitals 24/7 with medical-grade accuracy. Your heart health, at a glance.',
        icon: Activity,
        color: '#0A84FF'
    },
    {
        title: 'AI Risk Prediction',
        description: 'Our advanced AI analyzes patterns to predict potential heart issues before they become critical.',
        icon: Zap,
        color: '#FF9F0A'
    },
    {
        title: 'Emergency Alert System',
        description: 'Instant notification to emergency services and your primary doctor when anomalies are detected.',
        icon: ShieldCheck,
        color: '#34C759'
    }
];

export default function OnboardingScreen({ onFinish }) {
    const [current, setCurrent] = useState(0);

    const next = () => {
        if (current < slides.length - 1) setCurrent(current + 1);
        else onFinish();
    };

    const Icon = slides[current].icon;

    return (
        <div className="onboarding">
            <div className="skip-btn" onClick={onFinish}>Skip</div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="slide-content"
                >
                    <div className="illustration-container" style={{ background: `${slides[current].color}20` }}>
                        <div className="circle-bg" style={{ borderColor: slides[current].color }}>
                            <Icon size={100} color={slides[current].color} strokeWidth={1.5} />
                        </div>
                    </div>

                    <h2>{slides[current].title}</h2>
                    <p>{slides[current].description}</p>
                </motion.div>
            </AnimatePresence>

            <div className="footer">
                <div className="dots">
                    {slides.map((_, i) => (
                        <div key={i} className={`dot ${current === i ? 'active' : ''}`} />
                    ))}
                </div>

                <button className="next-btn" onClick={next}>
                    {current === slides.length - 1 ? 'Get Started' : 'Next'}
                    <ChevronRight size={20} />
                </button>
            </div>

            <style>{`
        .onboarding {
          flex: 1;
          padding: 60px 30px;
          display: flex;
          flex-direction: column;
          background: var(--bg-light);
        }
        .skip-btn {
          position: absolute;
          top: 60px;
          right: 30px;
          color: var(--text-secondary);
          font-weight: 600;
          cursor: pointer;
        }
        .slide-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .illustration-container {
          width: 250px;
          height: 250px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 50px;
        }
        .circle-bg {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          border: 2px dashed;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        h2 { font-size: 28px; font-weight: 800; margin-bottom: 20px; color: var(--text-primary); }
        p { font-size: 16px; color: var(--text-secondary); line-height: 1.6; }
        .footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 50px;
        }
        .dots { display: flex; gap: 8px; }
        .dot { width: 8px; height: 8px; border-radius: 4px; background: var(--text-tertiary); transition: 0.3s; }
        .dot.active { width: 24px; background: var(--primary); }
        .next-btn {
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: var(--radius-md);
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          box-shadow: 0 10px 20px rgba(10, 132, 255, 0.2);
        }
      `}</style>
        </div>
    );
}
