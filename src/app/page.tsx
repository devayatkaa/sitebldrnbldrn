'use client';
import { useLanguage } from '../components/Language';
import Header from '../components/Header';
import Hero from '../components/Hero';
import VideoCard from '../components/VideoCard';
import AboutMe from '../components/AboutMe';
import { projects } from '../data/projects';

export default function Home() {
  const { t } = useLanguage();
  return (
    <main>
      <Header />
      <Hero />
      <section id="projects" className="wrap">
        <a className="cut" href="#projects" aria-label={t.toWork}>
          <span className="checker"/><span className="cut-line"/><span className="arrow"/><span className="cut-line"/><span className="checker"/>
        </a>
        <div className="gallery">
          {projects.map(project => <VideoCard key={project.id} project={project} />)}
        </div>
      </section>
      <AboutMe />
    </main>
  );
}
