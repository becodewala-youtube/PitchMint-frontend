import { ArrowRight, CheckCircle2, HelpCircle, Mail } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import LegalEditorialShell, { type LegalTocItem } from '../components/LegalEditorialShell';
import {
  LegalBoltIcon,
  LegalShieldIcon,
  RealisticClockIcon,
  RealisticCloudIcon,
  RealisticDatabaseIcon,
  RealisticGlobeIcon,
  RealisticWifiSignalIcon,
} from '../components/LegalIcons';
import {
  LegalBulletList,
  LegalCtaCard,
  LegalSectionCard,
  ShimmerLink,
  ShinyLink,
} from '../components/LegalPrimitives';

const DELIVERY_FEATURES = [
  {
    icon: LegalBoltIcon,
    title: 'Instant Delivery',
    description: 'All services are delivered instantly upon payment confirmation',
  },
  {
    icon: RealisticCloudIcon,
    title: 'Cloud-Based Services',
    description: 'No physical shipping required — everything is digital and cloud-based',
  },
  {
    icon: RealisticGlobeIcon,
    title: 'Global Availability',
    description: 'Access your services from anywhere in the world, 24/7',
  },
  {
    icon: RealisticWifiSignalIcon,
    title: 'Real-time Access',
    description: 'Credits and features are activated immediately after successful payment',
  },
] as const;

const SERVICE_DELIVERY_SLA = [
  {
    service: 'Credit Purchase',
    delivery: 'Instant',
    description: 'Credits are added to your account immediately after payment verification',
    tone: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    service: 'AI Analysis',
    delivery: '30-60 seconds',
    description: 'Startup idea validation and analysis results delivered in real-time',
    tone: 'bg-[#7c3aed]/10 text-[#a78bfa] border-[#7c3aed]/25',
  },
  {
    service: 'Pitch Deck Generation',
    delivery: '1-2 minutes',
    description: 'Professional pitch decks generated and available for download',
    tone: 'bg-[#7c3aed]/10 text-[#a78bfa] border-[#7c3aed]/25',
  },
  {
    service: 'Market Research',
    delivery: '2-3 minutes',
    description: 'Comprehensive market analysis with TAM/SAM/SOM data',
    tone: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  {
    service: 'Investor Matching',
    delivery: '1-2 minutes',
    description: 'AI-powered investor recommendations based on your criteria',
    tone: 'bg-[#7c3aed]/10 text-[#a78bfa] border-[#7c3aed]/25',
  },
] as const;

const OPTIMAL_REQUIREMENTS = [
  'Stable internet connection (minimum 1 Mbps)',
  'Modern web browser (Chrome, Firefox, Safari, Edge)',
  'JavaScript enabled',
  'Cookies enabled for authentication',
];

const AVAILABILITY_GUARANTEES = [
  '99.9% uptime guarantee',
  '24/7 service availability',
  'Automatic failover and redundancy',
  'Regular maintenance windows (announced in advance)',
];

const TOC_ITEMS: LegalTocItem[] = [
  { id: 'digital-services', number: '01', label: '100% Digital Services' },
  { id: 'delivery-features', number: '02', label: 'Delivery Features' },
  { id: 'service-delivery-times', number: '03', label: 'Service Delivery Times' },
  { id: 'technical-requirements', number: '04', label: 'Technical Requirements' },
];

const ShippingPolicy = () => {
  const updatedLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <LegalEditorialShell
      eyebrow="Delivery Policy"
      title="Service Delivery Policy"
      subtitle="Instant digital service delivery and access"
      icon={<LegalBoltIcon className="w-6 h-6" />}
      showPolicySwitcher
      activePolicyPath={ROUTES.PUBLIC.SHIPPING}
      tocItems={TOC_ITEMS}
      metaChips={
        <>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#141414] border border-white/10 text-gray-300">
            Last updated: {updatedLabel}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            99.9% Uptime SLA
          </span>
        </>
      }
    >
      <LegalSectionCard
        id="digital-services"
        number="01"
        title="100% Digital Services"
        icon={RealisticDatabaseIcon}
        accent
      >
        <p className="text-[13px] text-gray-300 leading-relaxed">
          PitchMint provides exclusively digital services. There are no physical products to ship.
          All features, credits, and AI-generated content are delivered instantly through our
          platform.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="delivery-features" number="02" title="Delivery Features" icon={LegalBoltIcon}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {DELIVERY_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl bg-[#141414] border border-white/10 p-4 hover:border-white/20 transition-colors"
            >
              <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center mb-3">
                <feature.icon className="w-5 h-5" />
              </div>
              <h3 className="text-[13px] font-semibold text-white mb-1">{feature.title}</h3>
              <p className="text-[12px] text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </LegalSectionCard>

      <LegalSectionCard
        id="service-delivery-times"
        number="03"
        title="Service Delivery Times"
        icon={RealisticClockIcon}
      >
        <div className="space-y-2.5">
          {SERVICE_DELIVERY_SLA.map((item) => (
            <div
              key={item.service}
              className="rounded-xl bg-[#141414] border border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <h3 className="text-[13px] font-semibold text-white">{item.service}</h3>
                <p className="text-[12px] text-gray-400 mt-0.5">{item.description}</p>
              </div>
              <span
                className={`inline-flex items-center self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-semibold tabular-nums border flex-shrink-0 ${item.tone}`}
              >
                {item.delivery}
              </span>
            </div>
          ))}
        </div>
      </LegalSectionCard>

      <LegalSectionCard
        id="technical-requirements"
        number="04"
        title="Technical Requirements"
        icon={LegalShieldIcon}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#141414] border border-white/10 p-4">
            <h3 className="text-[13px] font-semibold text-white flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-[#a78bfa]" aria-hidden="true" />
              For Optimal Experience
            </h3>
            <LegalBulletList items={OPTIMAL_REQUIREMENTS} tone="violet" />
          </div>

          <div className="rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 p-4">
            <h3 className="text-[13px] font-semibold text-emerald-400 flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              Service Availability
            </h3>
            <LegalBulletList items={AVAILABILITY_GUARANTEES} tone="emerald" />
          </div>
        </div>
      </LegalSectionCard>

      <LegalCtaCard
        title="Service Issues?"
        description="If you experience any issues with service delivery, our support team is ready to help."
        actions={
          <>
            <ShimmerLink href="mailto:antik8795@gmail.com">
              <Mail className="w-3.5 h-3.5 text-[#a78bfa]" />
              Report Issue
              <ArrowRight className="w-3.5 h-3.5" />
            </ShimmerLink>
            <ShinyLink to={ROUTES.PUBLIC.HELP}>
              <HelpCircle className="w-3.5 h-3.5 text-gray-300" />
              Help Center
            </ShinyLink>
          </>
        }
      />
    </LegalEditorialShell>
  );
};

export default ShippingPolicy;
