import React from 'react';
import { Github, Linkedin, GraduationCap } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

/** ORCID "iD" mark (lucide-react has no ORCID icon). */
export function OrcidIcon({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 10v7" />
      <path d="M8 7v.01" />
      <path d="M12 7v10h2a5 5 0 0 0 0-10h-2z" />
    </svg>
  );
}

/** GitHub, LinkedIn, plus Google Scholar and ORCID once their URLs are filled in portfolio.ts. */
export const profileLinks = [
  { name: 'GitHub', handle: 'umangdobhal', href: portfolioData.github, Icon: Github },
  { name: 'LinkedIn', handle: 'umangdobhal', href: portfolioData.linkedin, Icon: Linkedin },
  { name: 'Google Scholar', handle: 'Publications & citations', href: portfolioData.scholar, Icon: GraduationCap },
  { name: 'ORCID', handle: 'Researcher ID', href: portfolioData.orcid, Icon: OrcidIcon },
].filter((l) => l.href);
