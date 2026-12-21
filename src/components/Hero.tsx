'use client';
import { useLanguage } from './Language';
import MobileHero from './MobileHero';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="poster hero mobile-hero" aria-label={t.intro}>
      <div className="proof" aria-hidden="true"><i/><i/><i/><i/></div>
      <p data-reveal className="hero-eyebrow mobile-hero-eyebrow mono">
        <span className="desktop-byline">bladerunvfx — {t.editing}</span><MobileHero/>
      </p>
      <div className="mobile-hero-visual">
        <svg className="engraving" aria-hidden="true" viewBox="0 0 1200 440" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth=".75">
          {Array.from({ length: 32 }, (_, i) => (
            <path key={i} d={`M0 ${280-i*3} C220 ${-290+i*20} 270 ${760-i*24} 600 220 C930 ${-320+i*24} 980 ${730-i*28} 1200 ${160+i*3}`}/>
          ))}
        </svg>
        <h1 data-reveal className="hero-title mobile-motion-title">{t.motion}</h1>
        <i className="spark" aria-hidden="true"/>
        <div aria-hidden="true" data-reveal="fade" className="hero-backdrop mobile-edit-background">EDIT</div>
      </div>
      <div data-reveal className="mobile-hero-caption">
        <p className="mobile-hero-tagline">{t.tagline}</p>
      </div>
    </section>
  );
}
