'use client';
import { LanguageSwitch, useLanguage } from './Language';
import { useEffect, useRef, useState } from 'react';
import ContactActions from './ContactActions';

export default function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<'projects' | 'about' | null>(null);
  const skippingProjects = useRef(false);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const projects = document.getElementById('projects');
    const about = document.getElementById('about');
    if (!projects || !about) return;

    const update = () => {
      const marker = Math.max(74, window.innerHeight * .25);
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = window.scrollY <= 1 ? null
        : atEnd || about.getBoundingClientRect().top <= marker ? 'about'
        : projects.getBoundingClientRect().top <= marker ? 'projects' : null;
      if (section === 'projects' && skippingProjects.current) return;
      setActiveSection(section);
    };

    // Skip the intervening gallery when moving directly between the hero and bio.
    // Recheck after scrolling stops, including when a gesture interrupts the jump.
    let settled: number;
    function onScroll() {
      update();
      if (!skippingProjects.current) return;
      clearTimeout(settled);
      settled = window.setTimeout(() => {
        skippingProjects.current = false;
        update();
      }, 120);
    }
    const resize = new ResizeObserver(update);
    resize.observe(projects);
    resize.observe(about);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      clearTimeout(settled);
      resize.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  function scramble() {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
    const word = t.contact;
    let index = 0;
    clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      index++;
      if (label.current) label.current.textContent = word.slice(0,index) + '01+/×—#'.slice(index-1,word.length-1);
      if (index >= word.length) clearInterval(timer.current);
    }, 26);
  }

  useEffect(() => {
    clearInterval(timer.current);
    if (label.current) label.current.textContent = t.contact;
  }, [t.contact]);

  useEffect(() => {
    function close(e: Event) {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && trigger.current?.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        trigger.current.focus();
      }
    }
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', escape);
    return () => {
      clearInterval(timer.current);
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return <header className="site-header">
    <button className="header-enter brand" aria-label="BLDRN" title={t.top} onClick={() => {
      skippingProjects.current = activeSection === 'about';
      window.scrollTo({top:0});
    }}>
      <svg viewBox="0 0 40 24" width="36" aria-hidden="true">
        <path fill="currentColor" fillRule="evenodd" d="M2 0H38V4H35V8H40V16H35V20H38V24H2V20H5V16H0V8H5V4H2ZM6 11H11L13 9L15 11H17L20 8L23 11H25L27 9L29 11H34V13H29L27 15L25 13H23L20 16L17 13H15L13 15L11 13H6Z"/>
      </svg>
    </button>
    <nav className="mono" aria-label={t.nav}>
      <a href="#projects" aria-current={activeSection === 'projects' ? 'location' : undefined}
        onClick={() => { skippingProjects.current = false; }}>{t.portfolio}</a>
      <a href="#about" aria-current={activeSection === 'about' ? 'location' : undefined}
        onClick={event => {
          skippingProjects.current = activeSection === null && !event.ctrlKey && !event.metaKey && !event.shiftKey;
        }}>{t.about}</a>
    </nav>
    <LanguageSwitch/>
    <div className="menu" ref={menu}>
      <button ref={trigger} className="header-enter mono" onMouseEnter={scramble} onClick={() => setOpen(!open)}
        aria-expanded={open} aria-label={t.contact} aria-controls="contact-links">
        <span ref={label}>{t.contact}</span><i className="plus"/>
      </button>
      <div id="contact-links" className="contact-dropdown" hidden={!open}><ContactActions/></div>
    </div>
  </header>;
}
