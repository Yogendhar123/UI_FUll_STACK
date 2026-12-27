import { useEffect } from 'react';

type SpaceLoaderProps = { onComplete: () => void };

export function SpaceLoader({ onComplete }: SpaceLoaderProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 2200);
    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="space-loader" role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="space-loader__nebula space-loader__nebula--one" />
      <div className="space-loader__nebula space-loader__nebula--two" />
      <div className="space-loader__stars" aria-hidden="true">
        {Array.from({ length: 34 }, (_, index) => (
          <i key={index} className={`space-loader__star space-loader__star--${index % 6}`} />
        ))}
      </div>
      <div className="space-loader__content">
        <div className="space-loader__orbit" aria-hidden="true">
          <span className="space-loader__orbit-ring space-loader__orbit-ring--outer" />
          <span className="space-loader__orbit-ring space-loader__orbit-ring--inner" />
          <span className="space-loader__core"><span /></span>
          <span className="space-loader__satellite" />
        </div>
        <p className="space-loader__eyebrow">PORTFOLIO EXPERIENCE</p>
        <h1 className="space-loader__title">YOGENDHAR<span>.</span></h1>
        <p className="space-loader__subtitle">Building ideas into digital experiences</p>
        <div className="space-loader__progress" aria-hidden="true"><span /></div>
        <p className="space-loader__status">Launching your experience<span className="space-loader__dots">...</span></p>
      </div>
      <span className="space-loader__corner">FULL STACK <b>✦</b> AI ENGINEERING</span>
    </div>
  );
}
