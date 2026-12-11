import React from 'react';
import { motion } from 'motion/react';
import { portfolioData } from '@/data/portfolio';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatMonth(date: string) {
  const [year, month] = date.split('-');
  return `${monthNames[Number(month) - 1] ?? month} ${year}`;
}

export default function News() {
  return (
    <section id="news" aria-labelledby="news-heading" className="px-6 md:px-12 lg:px-24 pb-16 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl border border-slate-200 dark:border-slate-800/50 p-6 md:p-8"
        >
          <h2 id="news-heading" className="text-sm font-bold uppercase tracking-widest text-primary mb-5">
            News
          </h2>
          <ul className="space-y-3">
            {portfolioData.news.map((item) => (
              <li key={item.date + item.text} className="flex flex-col sm:flex-row sm:gap-6 gap-0.5">
                <time dateTime={item.date} className="shrink-0 sm:w-24 text-sm font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {formatMonth(item.date)}
                </time>
                <span className="text-slate-700 dark:text-slate-300">{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
