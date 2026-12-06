import { Rocket, Sparkles } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import NumberTicker from '@/shared/components/ui/NumberTicker';
import LegalEditorialShell from '../components/LegalEditorialShell';
import {
  LegalBoltIcon,
  LegalCompassIcon,
  LegalDocumentIcon,
  RealisticGlobeIcon,
  RealisticHeartIcon,
  RealisticTargetIcon,
} from '../components/LegalIcons';
import {
  LegalCtaCard,
  LegalSectionCard,
  ShimmerLink,
  ShinyLink,
} from '../components/LegalPrimitives';

const STATS = [
  { value: 100, suffix: '+', label: 'Ideas Validated' },
  { value: 5, suffix: '+', label: 'Entrepreneurs Helped' },
  { value: 95, suffix: '%', label: 'Satisfaction Rate' },
  { value: 5, suffix: '+', label: 'Countries Served' },
] as const;

const VALUES = [
  {
    icon: RealisticTargetIcon,
    title: 'Mission-Driven',
    description:
      'Empowering entrepreneurs to validate their ideas and bring innovation to market faster.',
  },
  {
    icon: RealisticHeartIcon,
    title: 'Entrepreneur-First',
    description:
      "Built by entrepreneurs, for entrepreneurs. We understand your journey because we've lived it.",
  },
  {
    icon: LegalBoltIcon,
    title: 'Innovation',
    description:
      'Leveraging cutting-edge AI technology to provide insights that were once available only to large corporations.',
  },
  {
    icon: RealisticGlobeIcon,
    title: 'Global Impact',
    description:
      'Supporting startups worldwide, from solo founders to growing teams, across every industry.',
  },
] as const;

const About = () => {
  return (
    <LegalEditorialShell
      eyebrow="Company"
      title="About PitchMint"
      subtitle="Empowering entrepreneurs to turn ideas into reality with AI-powered validation."
      icon={<LegalCompassIcon className="w-6 h-6" />}
      contentMaxWidthClass="max-w-5xl"
      metaChips={
        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#a78bfa]">
          Built for Founders
        </span>
      }
    >
      <div className="space-y-6">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-4 sm:p-5"
            >
              <div className="text-2xl sm:text-[28px] font-bold tracking-tight text-white tabular-nums">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-[12px] font-medium text-gray-400 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <LegalSectionCard id="our-story" number="01" title="Our Story" icon={LegalDocumentIcon} accent>
          <div className="space-y-3 text-[13px] text-gray-300 leading-relaxed">
            <p>
              PitchMint was born from a simple observation: countless brilliant startup ideas fail
              not because they lack potential, but because founders lack access to professional
              validation and investor-ready materials.
            </p>
            <p>
              As entrepreneurs ourselves, we experienced the frustration of spending weeks creating
              pitch decks, conducting market research, and preparing for investor meetings. We knew
              there had to be a better way.
            </p>
            <p>
              Today, PitchMint combines advanced AI technology with deep business expertise to give
              every entrepreneur access to the tools and insights that were once available only to
              well-funded startups with advisory teams.
            </p>
          </div>
        </LegalSectionCard>

        {/* Our Values */}
        <LegalSectionCard id="our-values" number="02" title="Our Values" icon={LegalCompassIcon}>
          <p className="text-[12px] text-gray-400 mb-4 -mt-1">What drives us every day</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="rounded-xl bg-[#141414] border border-white/10 p-4 hover:border-white/20 transition-colors flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-semibold text-white mb-1">{value.title}</h3>
                  <p className="text-[12px] text-gray-400 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </LegalSectionCard>

        {/* Join Our Mission */}
        <LegalCtaCard
          title="Join Our Mission"
          description="Whether you're a first-time founder or a serial entrepreneur, we're here to support your journey from idea to launch."
          actions={
            <>
              <ShimmerLink to={ROUTES.AUTH.SIGNUP}>
                <Sparkles className="w-3.5 h-3.5 text-[#a78bfa]" />
                Start Validating Free
              </ShimmerLink>
              <ShinyLink to={ROUTES.PUBLIC.CONTACT}>
                <Rocket className="w-3.5 h-3.5 text-gray-300" />
                Contact Us
              </ShinyLink>
            </>
          }
        />
      </div>
    </LegalEditorialShell>
  );
};

export default About;
