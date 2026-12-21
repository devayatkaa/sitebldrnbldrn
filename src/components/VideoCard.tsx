'use client';
import { useLanguage } from './Language';
import { useEffect, useRef } from 'react';
import { Youtube } from 'lucide-react';
import type { Project } from '../data/projects';

export default function VideoCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const video = useRef<HTMLVideoElement>(null);
  const title = t.titles[project.title];
  const linkLabel = t.link(title);
  const youtubeLabel = project.views ? t.views[project.views] : t.watch;
  const link = { href: project.youtubeUrl, target: '_blank', rel: 'noopener noreferrer' };

  useEffect(() => {
    const player = video.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    function sync() {
      if (visible && !document.hidden && !motion.matches) {
        player.play().catch(() => undefined);
      } else player.pause();
    }
    player.pause();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(player);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  return <article className="video-card" data-reveal="video">
    <div className="video-card-preview">
      <video ref={video} src={project.videoUrl} poster={project.poster} muted loop playsInline disablePictureInPicture preload="none"
        aria-label={t.preview + ': ' + title} />
      {project.youtubeUrl && <a {...link} aria-label={linkLabel} className="video-youtube-overlay"><Youtube size={36}/></a>}
    </div>
    <div className="category mono">{t.categories[project.category]}</div>
    <div className="video-card-heading">
      <h3>{project.youtubeUrl ? <a {...link} aria-label={linkLabel}>{title}</a> : title}</h3>
      {project.youtubeUrl && <a {...link} className="video-youtube-caption" aria-label={linkLabel + ': ' + youtubeLabel}>
        <Youtube size={18}/>{youtubeLabel}
      </a>}
    </div>
  </article>;
}
