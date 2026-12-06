import { ArrowRight, CheckCircle, Mail, MessageSquare, XCircle } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import LegalEditorialShell, { type LegalTocItem } from '../components/LegalEditorialShell';
import { LegalRefundIcon, RealisticClockIcon } from '../components/LegalIcons';
import {
  LegalBulletList,
  LegalCtaCard,
  LegalSectionCard,
  ShimmerLink,
  ShinyLink,
} from '../components/LegalPrimitives';

const ELIGIBLE_ITEMS = [
  'Request made within 7 days of purchase',
  'Credits purchased but not yet used',
  'Technical issues preventing service access',
  'Duplicate charges or billing errors',
  'Service not delivered as promised',
];

const NOT_ELIGIBLE_ITEMS = [
  'Credits already used for AI services',
  'Request made after 7-day window',
  'Dissatisfaction with AI-generated content',
  'Change of mind after using services',
  'Account suspension due to policy violations',
];

const REFUND_STEPS = [
  {
    step: 1,
    title: 'Submit Request',
    description: 'Contact our support team with your refund request and order details',
  },
  {
    step: 2,
    title: 'Review Process',
    description: 'We review your request within 2-3 business days',
  },
  {
    step: 3,
    title: 'Approval Decision',
    description: "You'll receive an email with our decision and next steps",
  },
  {
    step: 4,
    title: 'Refund Processing',
    description: 'Approved refunds are processed within 5-7 business days',
  },
] as const;

const TOC_ITEMS: LegalTocItem[] = [
  { id: 'refund-window', number: '01', label: '7-Day Refund Window' },
  { id: 'refund-eligibility', number: '02', label: 'Refund Eligibility' },
  { id: 'refund-timeline', number: '03', label: 'Refund Process Timeline' },
  { id: 'request-refund', number: '04', label: 'Need a Refund?' },
];

const RefundPolicy = () => {
  const updatedLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <LegalEditorialShell
      eyebrow="Cancellation Policy"
      title="Refund & Cancellation Policy"
      subtitle="Our commitment to fair and transparent refunds"
      icon={<LegalRefundIcon className="w-6 h-6" />}
      showPolicySwitcher
      activePolicyPath={ROUTES.PUBLIC.REFUND}
      tocItems={TOC_ITEMS}
      metaChips={
        <>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#141414] border border-white/10 text-gray-300">
            Last updated: {updatedLabel}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            7-Day Risk-Free Window
          </span>
        </>
      }
    >
      <LegalSectionCard id="refund-window" number="01" title="7-Day Refund Window" icon={RealisticClockIcon} accent>
        <p className="text-[13px] text-gray-300 leading-relaxed">
          We offer a 7-day refund policy for credit purchases. If you&apos;re not satisfied with your
          purchase and haven&apos;t used the credits, you can request a full refund within 7 days of
          purchase. This policy ensures you can try our services risk-free while maintaining fairness
          for our AI processing costs.
        </p>
      </LegalSectionCard>

      <LegalSectionCard id="refund-eligibility" number="02" title="Refund Eligibility">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Eligible for Refund
              </span>
            </div>
            <LegalBulletList items={ELIGIBLE_ITEMS} tone="emerald" />
          </div>

          <div className="rounded-xl bg-rose-500/[0.06] border border-rose-500/20 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                Not Eligible for Refund
              </span>
            </div>
            <LegalBulletList items={NOT_ELIGIBLE_ITEMS} tone="rose" />
          </div>
        </div>
      </LegalSectionCard>

      <LegalSectionCard id="refund-timeline" number="03" title="Refund Process Timeline">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REFUND_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl bg-[#141414] border border-white/10 p-4 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold tabular-nums bg-[#7c3aed]/10 text-[#a78bfa] border border-[#7c3aed]/25 mb-2.5">
                  Step {item.step}
                </span>
                <h3 className="text-[13px] font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-[12px] text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </LegalSectionCard>

      <LegalCtaCard
        id="request-refund"
        title="Need a Refund?"
        description="Contact our support team to initiate a refund request. We're here to help!"
        actions={
          <>
            <ShimmerLink href="mailto:antik8795@gmail.com">
              <Mail className="w-3.5 h-3.5 text-[#a78bfa]" />
              Request Refund
              <ArrowRight className="w-3.5 h-3.5" />
            </ShimmerLink>
            <ShinyLink to={ROUTES.PUBLIC.HELP}>
              <MessageSquare className="w-3.5 h-3.5 text-gray-300" />
              Contact Support
            </ShinyLink>
          </>
        }
      />
    </LegalEditorialShell>
  );
};

export default RefundPolicy;
