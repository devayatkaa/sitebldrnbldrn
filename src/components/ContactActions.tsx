'use client';
import { useLanguage } from './Language';
import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';

const email = 'notbladerunnnerr@gmail.com';

export default function ContactActions() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt(t.copy, email);
    }
  }
  return <div className="actions mono">
    <a href="https://t.me/bladerunvfx" target="_blank" rel="noopener noreferrer"><Send size={16}/>{t.telegram}</a>
    <a href={'mailto:' + email}><Mail size={16}/>{t.email}</a>
    <button onClick={copy} aria-label={copied ? t.copied : t.copy}>
      {copied ? <Check size={18}/> : <Copy size={16}/>}
    </button>
  </div>;
}
