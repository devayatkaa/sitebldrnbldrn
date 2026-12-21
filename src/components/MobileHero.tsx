'use client';
import { useLanguage } from './Language';
export default function MobileHero() {
  const { t } = useLanguage();
  return <span className="mobile-byline">bldrn — {t.editor}</span>;
}
