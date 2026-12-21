'use client';
import { useLanguage } from './Language';
import ContactActions from './ContactActions';

export default function AboutMe() {
  const { t } = useLanguage();
  return <section id="about" className="wrap">
    <div className="about-panel" data-tagline={t.tagline} data-reveal>
      <div className="about-portrait">
        <img src="/profile.png" alt={t.name} loading="lazy" width="360" height="360"/>
      </div>
      <div className="about-content">
        <span className="mono">BLADERUNNER</span>
        <h2 className="about-title display">{t.heading}</h2>
        <p>{t.bio}</p>
        <div className="mono">After Effects &nbsp; / &nbsp; Premiere Pro</div>
        <ContactActions/>
      </div>
    </div>
  </section>;
}
