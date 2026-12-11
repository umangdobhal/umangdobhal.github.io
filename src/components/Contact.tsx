import React from 'react';
import Section from './Section';
import { portfolioData } from '@/data/portfolio';
import { Mail } from 'lucide-react';
import { profileLinks } from './ProfileLinks';

const cardClass =
  'flex flex-col items-center gap-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group';
const iconClass =
  'p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-primary group-hover:text-white transition-colors';

export default function Contact() {
  const cards = [
    { name: 'Email', handle: portfolioData.email, href: `mailto:${portfolioData.email}`, Icon: Mail, external: false },
    ...profileLinks.map((l) => ({ ...l, external: true })),
  ];

  return (
    <Section id="contact" title="Get in Touch" subtitle="I'm always open to discussing research collaborations, data science projects, or potential opportunities.">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-8 text-center">
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Feel free to reach out through any of these platforms. I'll do my best to get back to you as soon as possible.
          </p>

          <div className={cards.length > 3 ? 'grid sm:grid-cols-2 lg:grid-cols-3 gap-4' : 'grid sm:grid-cols-3 gap-4'}>
            {cards.map(({ name, handle, href, Icon, external }) => (
              <a
                key={name}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={cardClass}
              >
                <div className={iconClass}>
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{name}</p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white break-all">{handle}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
