import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './PortraitFrame.css';

export function PortraitFrame() {
  const [imageState, setImageState] = useState('loading');

  const hasPortrait = Boolean(PROFILE.portraitPath);
  const showPlaceholder = !hasPortrait || imageState === 'error';

  return (
    <figure className="portrait-figure">
      <div className="portrait-frame">
        <div className="portrait-corner portrait-corner--tl" aria-hidden="true" />
        <div className="portrait-corner portrait-corner--tr" aria-hidden="true" />
        <div className="portrait-corner portrait-corner--bl" aria-hidden="true" />
        <div className="portrait-corner portrait-corner--br" aria-hidden="true" />

        {hasPortrait && !showPlaceholder && (
          <img
            src={PROFILE.portraitPath}
            alt={`Portrait of ${PROFILE.name}`}
            className={`portrait-image${imageState === 'loaded' ? ' is-loaded' : ''}`}
            width="720"
            height="900"
            fetchPriority="high"
            decoding="async"
            onLoad={() => setImageState('loaded')}
            onError={() => setImageState('error')}
          />
        )}

        {showPlaceholder && (
          <div
            className="portrait-placeholder"
            role="img"
            aria-label={`Cybersecurity-inspired identity artwork for ${PROFILE.name}`}
          >
            <div className="portrait-placeholder-glow" aria-hidden="true" />
            <div className="portrait-hologram" aria-hidden="true">
              <span className="portrait-orbit portrait-orbit--one" />
              <span className="portrait-orbit portrait-orbit--two" />
              <span className="portrait-orbit-core">
                <ShieldCheck size={52} strokeWidth={1} />
              </span>
            </div>
            <svg
              className="portrait-arch-svg"
              viewBox="0 0 360 450"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="24"
                y="24"
                width="312"
                height="402"
                stroke="currentColor"
                strokeOpacity="0.14"
              />
              <path
                d="M70 426V180C70 119.249 119.249 70 180 70C240.751 70 290 119.249 290 180V426"
                stroke="currentColor"
                strokeOpacity="0.22"
              />
              <circle
                cx="180"
                cy="185"
                r="64"
                stroke="#C7E864"
                strokeOpacity="0.32"
                strokeDasharray="3 5"
              />
              <line
                x1="180"
                y1="24"
                x2="180"
                y2="426"
                stroke="currentColor"
                strokeOpacity="0.07"
              />
              <line
                x1="24"
                y1="225"
                x2="336"
                y2="225"
                stroke="currentColor"
                strokeOpacity="0.07"
              />
            </svg>

            <div className="portrait-placeholder-center">
              <span className="portrait-placeholder-kicker">Cyber Security · KIET</span>
              <span className="portrait-placeholder-monogram">{PROFILE.shortMark}</span>
              <span className="portrait-placeholder-name">{PROFILE.name}</span>
            </div>
          </div>
        )}
      </div>

      <figcaption className="portrait-caption">
        <span>{PROFILE.identity}</span>
        <span className="portrait-caption-year">KAKINADA · INDIA</span>
      </figcaption>
    </figure>
  );
}
