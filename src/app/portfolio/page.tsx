'use client';
import { LanguageSwitch, useLanguage } from '../../components/Language';
import { useState } from 'react';
import { projects } from '../../data/projects';
import VideoCard from '../../components/VideoCard';

const categories = ['all', ...Array.from(new Set(projects.map(p => p.category)))] as const;

export default function PortfolioPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const filtered = projects.filter(p => filter === 'all' || p.category === filter);

  return (
    <main className="wrap archive">
      <h1 data-reveal className="display">{t.work}</h1>
      <LanguageSwitch/>
      <div className="filters mono">
        {categories.map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} aria-pressed={filter === cat}>
            {t.categories[cat]}
          </button>
        ))}
      </div>
      <div className="gallery" key={filter}>
        {filtered.map(project => <VideoCard key={project.id} project={project} />)}
      </div>
    </main>
  );
}
