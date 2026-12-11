import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import Section from './Section';
import { portfolioData } from '@/data/portfolio';

export default function Honors() {
  return (
    <Section id="honors" title="Honors & Awards">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {portfolioData.honors.map((honor, i) => (
          <motion.div
            key={honor.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 rounded-2xl border border-slate-200 dark:border-slate-800/50 flex gap-4"
          >
            <div className="p-3 h-fit rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 shrink-0">
              <Award size={22} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-primary mb-1">{honor.year}</p>
              <h3 className="font-bold text-slate-900 dark:text-white leading-snug mb-1">{honor.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{honor.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
