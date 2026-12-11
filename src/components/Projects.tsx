import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Section from './Section';
import { portfolioData, type ProjectMedia } from '@/data/portfolio';
import { Github, ChevronDown, Trophy, ExternalLink, PlayCircle, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

function Media({ media, compact }: { media: ProjectMedia; compact?: boolean }) {
  if (media.type === 'video') {
    if (compact) {
      // Collapsed card: show the poster only, so the page doesn't load every video up front.
      return (
        <div className="relative w-full h-full">
          <img src={media.poster} alt={media.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
          <PlayCircle className="absolute inset-0 m-auto text-white/90 drop-shadow-lg" size={36} aria-hidden="true" />
        </div>
      );
    }
    return (
      <video
        src={media.src}
        poster={media.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={media.alt}
        className="w-full rounded-xl border border-slate-200 dark:border-slate-800"
      />
    );
  }
  const contain = media.fit === 'contain';
  return (
    <img
      src={media.src}
      alt={media.alt}
      loading="lazy"
      decoding="async"
      className={cn(
        compact ? 'w-full h-full' : 'w-full max-h-[480px] rounded-xl border border-slate-200 dark:border-slate-800',
        contain ? 'object-contain bg-white p-2' : 'object-cover'
      )}
    />
  );
}

export default function Projects() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Section id="projects" title="Projects" subtitle="Selected work in wearable sensing, activity recognition, spatial computing, and applied machine learning.">
      <div className="grid gap-6">
        {portfolioData.projects.map((project, i) => {
          const isExpanded = expandedIndex === i;
          const panelId = `project-panel-${i}`;
          const { code, paper, demo } = project.links;

          return (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 3) * 0.08 }}
              className={cn(
                'group glass rounded-2xl border transition-all duration-300 overflow-hidden',
                isExpanded
                  ? 'border-primary/50 shadow-xl shadow-primary/5'
                  : 'border-slate-200 dark:border-slate-800/50 hover:border-primary/30'
              )}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpandedIndex(isExpanded ? null : i)}
                className="w-full text-left p-5 md:p-6 flex flex-col sm:flex-row gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2 rounded-2xl"
              >
                {project.media && (
                  <div className="sm:w-56 md:w-64 shrink-0 aspect-video rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                    <Media media={project.media} compact />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0" aria-hidden="true">
                      <ChevronDown size={20} className={cn('transition-transform', isExpanded && 'rotate-180')} />
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{project.shortDesc}</p>

                  <p className="mt-3 flex items-start gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    <Trophy size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{project.result}</span>
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-400">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 md:px-8 pb-8 pt-6 border-t border-slate-100 dark:border-slate-800/50 space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Problem</h4>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.problem}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">What I Did</h4>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{project.approach}</p>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Result</h4>
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                          <Trophy size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                          <p className="text-sm font-medium">{project.result}</p>
                        </div>
                      </div>

                      {project.media && (
                        <div>
                          <Media media={project.media} />
                        </div>
                      )}

                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Tech Stack</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span key={t} className="px-3 py-1 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {project.note && (
                        <p className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                          <Users size={16} aria-hidden="true" /> {project.note}
                        </p>
                      )}

                      {(code || paper || demo) && (
                        <div className="pt-2 flex flex-wrap gap-3">
                          {code && (
                            <a href={code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold text-sm transition-transform hover:scale-105 active:scale-95">
                              <Github size={18} aria-hidden="true" /> Code
                            </a>
                          )}
                          {paper && (
                            <a href={paper} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm transition-colors hover:border-primary hover:text-primary">
                              <ExternalLink size={18} aria-hidden="true" /> Paper
                            </a>
                          )}
                          {demo && (
                            <a href={demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-sm transition-colors hover:border-primary hover:text-primary">
                              <PlayCircle size={18} aria-hidden="true" /> Live Demo
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
