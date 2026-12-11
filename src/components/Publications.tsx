import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Section from './Section';
import { portfolioData } from '@/data/portfolio';
import { ExternalLink, ChevronDown, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((raw, idx) => {
        const equal = raw.endsWith('*');
        const name = equal ? raw.slice(0, -1) : raw;
        const isMe = name === portfolioData.authorName;
        return (
          <React.Fragment key={raw}>
            <span className={isMe ? 'font-bold text-slate-900 dark:text-white' : undefined}>{name}</span>
            {equal && <sup aria-label="equal contribution">*</sup>}
            {idx < authors.length - 1 && ', '}
          </React.Fragment>
        );
      })}
    </>
  );
}

export default function Publications() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <Section
      id="publications"
      title="Research & Publications"
      darkBg
      subtitle="Publications at ACM UbiComp/ISWC (HASCA 2024–2026), UCAmI 2025, ABC 2026, and more, on wearable activity recognition, time-series modeling, and synthetic sensor data."
    >
      <p className="-mt-6 mb-8 text-sm text-slate-500 dark:text-slate-400">
        <sup>*</sup> Equal contribution
      </p>
      <div className="grid gap-6">
        {portfolioData.publications.map((pub, i) => {
          const isExpanded = expandedIndex === i;
          const panelId = `publication-panel-${i}`;

          return (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i, 3) * 0.08 }}
              className={cn(
                'relative rounded-2xl border transition-all duration-300 overflow-hidden',
                isExpanded
                  ? 'bg-primary/5 border-primary/50 shadow-xl shadow-primary/5'
                  : 'bg-white dark:bg-slate-900/50 border-slate-200 dark:border-slate-800/50 hover:border-primary/30'
              )}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setExpandedIndex(isExpanded ? null : i)}
                className="w-full text-left p-6 md:p-8 cursor-pointer flex items-start justify-between gap-4 focus-visible:outline-2 focus-visible:outline-primary focus-visible:-outline-offset-2 rounded-2xl"
              >
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 rounded bg-primary/10 text-sky-700 dark:text-primary text-[10px] font-bold uppercase tracking-widest">
                      {pub.conference}
                    </span>
                    {pub.highlight && (
                      <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-semibold">
                        {pub.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                    {pub.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-1">
                    <Authors authors={pub.authors} />
                  </p>

                  <p className="text-slate-500 dark:text-slate-400 text-sm italic">
                    {pub.fullConference}
                  </p>
                </div>

                <span className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0" aria-hidden="true">
                  <ChevronDown size={20} className={cn('transition-transform', isExpanded && 'rotate-180')} />
                </span>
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
                    <div className="px-6 md:px-8 pb-8 pt-2 border-t border-primary/10">
                      <div className="space-y-6">
                        <div className="relative">
                          <Quote className="absolute -left-4 -top-2 text-primary/10 w-12 h-12 -z-10" aria-hidden="true" />
                          <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Abstract</h4>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{pub.abstract}</p>
                        </div>

                        <div className="p-5 rounded-xl bg-primary/5 border border-primary/10">
                          <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Key Contributions</h4>
                          <p className="text-slate-700 dark:text-slate-300 font-medium">{pub.contribution}</p>
                        </div>

                        <div className="pt-2">
                          {pub.link ? (
                            <a
                              href={pub.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
                            >
                              <ExternalLink size={18} aria-hidden="true" /> View Publication / DOI
                            </a>
                          ) : (
                            <span className="text-sm text-slate-500 italic">DOI coming soon</span>
                          )}
                        </div>
                      </div>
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
