'use client';

import { TeamLanyardRail, type LanyardMember } from '@/components/ui/team-lanyard-rail';
import { useExperience } from '@/context/ExperienceContext';

const TEAM_MEMBERS: LanyardMember[] = [
  {
    id: 'ceo',
    name: 'Jay H Kalathiya',
    role: 'CEO',
    team: 'NO FOUND · Executive',
    image: '/images/team/jay-h-kalathiya-no-found-ceo.jpg',
    bio: 'Leads studio vision, strategic partnerships, and global product direction at NO FOUND.',
    tags: ['Strategy', 'Leadership', 'Vision'],
    tone: 1,
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/jay-h-kalathiya-963280396?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      },
      { label: 'Collaborate', href: '#contact' },
    ],
  },
  {
    id: 'cto',
    name: 'Jaimish Diyora',
    role: 'CTO',
    team: 'NO FOUND · Technology',
    image: '/images/team/jaimish-diyora-no-found-cto.jpg',
    bio: 'Architects production AI systems, real-time WebGL engines, and scalable cloud infrastructure.',
    tags: ['AI Systems', 'WebGL', 'Architecture'],
    tone: 2,
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/jaimish-diyora-6514b526b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      },
      { label: 'Collaborate', href: '#contact' },
    ],
  },
];

export function TeamSection() {
  const { scrollToSection } = useExperience();

  return (
    <TeamLanyardRail
      id="team"
      items={TEAM_MEMBERS}
      autoplay={true}
      eyebrow="[ 05 / THE STUDIO TEAM ]"
      heading="Builders Behind NO FOUND"
      caption="Leadership driving strategy, technology, and culture at NO FOUND. Hover to swing, drag to rearrange, or click any badge to flip."
      className="border-t border-border py-16 sm:py-24"
      action={
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="cursor-pointer rounded-full bg-(--pill-bg) px-6 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-(--pill-text) transition-all duration-300 hover:bg-ring hover:text-white"
        >
          Collaborate With Our Team ↘
        </button>
      }
    />
  );
}
