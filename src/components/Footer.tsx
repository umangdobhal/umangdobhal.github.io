import React from 'react';
import { portfolioData } from '@/data/portfolio';
import { Heart } from 'lucide-react';
import { profileLinks } from './ProfileLinks';

const linkClass = 'text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-primary transition-colors';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-sm text-slate-500 dark:text-slate-400 text-center md:text-left">
          <p>© {currentYear} {portfolioData.name}. All rights reserved.</p>
          <p className="text-xs mt-1">Last updated: {portfolioData.lastUpdated}</p>
        </div>

        <div className="flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
          Built with <Heart size={14} className="text-rose-500 fill-rose-500" aria-label="love" /> in Fukuoka, Japan
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
          {profileLinks.map(({ name, href }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>{name}</a>
          ))}
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>Resume (1 page)</a>
          <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className={linkClass}>CV (full)</a>
        </div>
      </div>
    </footer>
  );
}
