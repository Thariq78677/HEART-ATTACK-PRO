import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function SplashScreen({ onFinish }) {
    useEffect(() => {
        const timer = setTimeout(onFinish, 3000);
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className="splash-screen">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
                className="logo-container"
            >
                <div className="heart-circle">
                    <Heart size={80} fill="var(--primary)" color="var(--primary)" className="animate-heartbeat" />
                </div>
            </motion.div>
            <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                HeartGuard AI
            </motion.h1>
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
            >
                AI-Powered Heart Monitoring & Early Risk Detection
            </motion.p>

            <div className="loader"></div>

            <style>{`
        .splash-screen {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0A84FF 0%, #0056b3 100%);
          color: white;
          text-align: center;
        }
        .heart-circle {
          background: white;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 50px rgba(255, 255, 255, 0.3);
          margin-bottom: 30px;
        }
        h1 { font-size: 32px; font-weight: 800; margin-bottom: 8px; }
        p { font-size: 16px; opacity: 0.8; max-width: 250px; line-height: 1.4; }
        .loader {
          margin-top: 50px;
          width: 40px;
          height: 4px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
          overflow: hidden;
          position: relative;
        }
        .loader::after {
          content: '';
          position: absolute;
          left: -40px;
          width: 40px;
          height: 100%;
          background: white;
          animation: loading 1.5s infinite;
        }
        @keyframes loading {
          0% { left: -40px; }
          100% { left: 100%; }
        }
      `}</style>
        </div>
    );
}
