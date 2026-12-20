import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './GatewayIntro.css';

const EASE = [0.76, 0, 0.24, 1];
const DATA_STREAMS = [
  { value: '0101', left: '8%', top: '58%', delay: 0.05 },
  { value: '0xA7', left: '18%', top: '28%', delay: 0.18 },
  { value: 'CYBER', left: '29%', top: '70%', delay: 0.1 },
  { value: '1100', left: '39%', top: '20%', delay: 0.24 },
  { value: 'VR_01', left: '49%', top: '63%', delay: 0.06 },
  { value: 'A3-1C', left: '60%', top: '34%', delay: 0.21 },
  { value: '1010', left: '71%', top: '68%', delay: 0.13 },
  { value: 'ACCESS', left: '82%', top: '25%', delay: 0.08 },
  { value: '0F:18', left: '92%', top: '55%', delay: 0.27 },
];

export function GatewayIntro() {
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    setIsVisible(true);
    const timeoutId = window.setTimeout(() => setIsVisible(false), 1850);
    return () => window.clearTimeout(timeoutId);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="gateway-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.38, ease: EASE } }}
        >
          <span className="gateway-smoke" aria-hidden="true" />
          <div className="gateway-intro-top" aria-hidden="true">
            <span>V.R / PORTFOLIO</span>
            <span>SECURE ENTRY · 01</span>
          </div>

          <div className="gateway-stage" aria-hidden="true">
            <div className="gateway-data-streams">
              {DATA_STREAMS.map((stream) => (
                <motion.span
                  key={stream.value}
                  className="gateway-data-stream"
                  style={{ left: stream.left, top: stream.top }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: [0, 0.8, 0], y: [28, -72] }}
                  transition={{
                    duration: 1.45,
                    delay: stream.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                >
                  {stream.value}
                </motion.span>
              ))}
            </div>

            <div className="gateway-aperture">
              <span className="gateway-aperture-glow" />
              <span className="gateway-scanline" />
              <span className="gateway-emblem">
                <ShieldCheck size={42} strokeWidth={1.1} />
              </span>
            </div>

            <div className="gateway-frame">
              <motion.div
                className="gateway-door gateway-door--left"
                initial={{ x: '0%', rotateY: 0 }}
                animate={{ x: '-104%', rotateY: -18 }}
                transition={{ delay: 0.35, duration: 1.05, ease: EASE }}
              >
                <span className="gateway-door-panel" />
              </motion.div>
              <motion.div
                className="gateway-door gateway-door--right"
                initial={{ x: '0%', rotateY: 0 }}
                animate={{ x: '104%', rotateY: 18 }}
                transition={{ delay: 0.35, duration: 1.05, ease: EASE }}
              >
                <span className="gateway-door-panel" />
              </motion.div>
            </div>

            <span className="gateway-frame-corner gateway-frame-corner--tl" />
            <span className="gateway-frame-corner gateway-frame-corner--tr" />
            <span className="gateway-frame-corner gateway-frame-corner--bl" />
            <span className="gateway-frame-corner gateway-frame-corner--br" />
          </div>

          <div className="gateway-intro-bottom">
            <div className="gateway-intro-copy">
              <span className="gateway-intro-kicker">WELCOME</span>
              <p className="gateway-intro-name">{PROFILE.name}</p>
              <p className="gateway-intro-status" role="status" aria-live="polite">
                Opening the portfolio
              </p>
            </div>
            <button
              type="button"
              className="gateway-skip"
              onClick={() => setIsVisible(false)}
            >
              Skip intro
            </button>
          </div>
          <span className="gateway-progress" aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
