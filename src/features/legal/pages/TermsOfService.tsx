import { Mail } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import LegalEditorialShell, { type LegalTocItem } from '../components/LegalEditorialShell';
import {
  LegalDocumentIcon,
  LegalShieldIcon,
  RealisticCreditCardIcon,
  RealisticScaleIcon,
  RealisticUsersIcon,
  RealisticWarningBadgeIcon,
} from '../components/LegalIcons';
import {
  LegalBulletList,
  LegalCtaCard,
  LegalSectionCard,
  ShimmerLink,
} from '../components/LegalPrimitives';

const TERMS_SECTIONS = [
  {
    id: 'acceptance-of-terms',
    number: '01',
    icon: RealisticUsersIcon,
    tocLabel: 'Acceptance',
    title: 'Acceptance of Terms',
    content: [
      'By accessing and using PitchMint, you accept and agree to be bound by these Terms of Service',
      'If you do not agree to these terms, please do not use our platform',
      'We may update these terms periodically, and continued use constitutes acceptance',
      'You must be at least 18 years old to use PitchMint services',
    ],
  },
  {
    id: 'service-description',
    number: '02',
    icon: LegalDocumentIcon,
    tocLabel: 'Service Scope',
    title: 'Service Description',
    content: [
      'PitchMint provides AI-powered startup idea validation and business planning tools',
      'Services include idea analysis, pitch deck generation, market research, and investor matching',
      'All AI-generated content is for informational purposes and should not replace professional advice',
      'We do not guarantee the accuracy or completeness of AI-generated analysis',
      'Service availability may vary and is subject to maintenance and updates',
    ],
  },
  {
    id: 'payment-and-credits',
    number: '03',
    icon: RealisticCreditCardIcon,
    tocLabel: 'Payment & Credits',
    title: 'Payment and Credits',
    content: [
      'Credits are required to access premium AI-powered features',
      'Free users receive 3 credits monthly; additional credits can be purchased',
      'All payments are processed securely through Razorpay',
      'Purchased credits do not expire but monthly free credits reset each month',
      'Prices are subject to change with 30 days notice to existing users',
      "Refunds are available within 7 days if credits haven't been used",
    ],
  },
  {
    id: 'user-responsibilities',
    number: '04',
    icon: LegalShieldIcon,
    tocLabel: 'Responsibilities',
    title: 'User Responsibilities',
    content: [
      'Provide accurate information when creating your account',
      'Keep your login credentials secure and confidential',
      'Use the platform only for legitimate business purposes',
      'Do not share copyrighted or proprietary information without permission',
      'Respect intellectual property rights of others',
      'Report any security vulnerabilities or misuse to our team',
    ],
  },
  {
    id: 'prohibited-uses',
    number: '05',
    icon: RealisticWarningBadgeIcon,
    tocLabel: 'Prohibited Uses',
    title: 'Prohibited Uses',
    content: [
      'Attempting to reverse engineer or copy our AI algorithms',
      'Using the platform for illegal activities or fraudulent purposes',
      'Sharing account credentials with unauthorized users',
      'Submitting malicious code, viruses, or harmful content',
      'Violating any applicable laws or regulations',
      "Interfering with the platform's security or functionality",
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '06',
    icon: RealisticScaleIcon,
    tocLabel: 'Liability Cap',
    title: 'Limitation of Liability',
    content: [
      "PitchMint is provided 'as is' without warranties of any kind",
      'We are not liable for business decisions made based on our AI analysis',
      'Our liability is limited to the amount paid for services in the past 12 months',
      'We are not responsible for third-party services or external links',
      'Force majeure events are excluded from our liability',
      'Some jurisdictions may not allow liability limitations',
    ],
  },
] as const;

const TOC_ITEMS: LegalTocItem[] = [
  { id: 'overview', number: '00', label: 'Overview' },
  ...TERMS_SECTIONS.map(({ id, number, tocLabel }) => ({ id, number, label: tocLabel })),
];

const TermsOfService = () => {
  const updatedLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <LegalEditorialShell
      eyebrow="Legal & Compliance"
      title="Terms of Service"
      subtitle="Legal terms and conditions for using PitchMint's startup validation tools and credit plans."
      icon={<LegalDocumentIcon className="w-6 h-6" />}
      showPolicySwitcher
      activePolicyPath={ROUTES.PUBLIC.TERMS}
      tocItems={TOC_ITEMS}
      metaChips={
        <>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#141414] border border-white/10 text-gray-300">
            Last updated: {updatedLabel}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#a78bfa]">
            {TERMS_SECTIONS.length} Sections
          </span>
        </>
      }
    >
      <LegalSectionCard id="overview" number="00" title="Welcome to PitchMint" icon={LegalDocumentIcon} accent>
        <p className="text-[13px] text-gray-300 leading-relaxed">
          Welcome to PitchMint! These Terms of Service (&ldquo;Terms&rdquo;) govern your use of our
          AI-powered startup validation platform. Please read these terms carefully before using our
          services. By creating an account or using PitchMint, you agree to be bound by these terms.
        </p>
      </LegalSectionCard>

      {TERMS_SECTIONS.map((section) => (
        <LegalSectionCard
          key={section.id}
          id={section.id}
          number={section.number}
          title={section.title}
          icon={section.icon}
        >
          <LegalBulletList items={[...section.content]} />
        </LegalSectionCard>
      ))}

      <LegalCtaCard
        title="Questions About Terms?"
        description="If you have any questions about these Terms of Service, please reach out to our legal team."
        actions={
          <ShimmerLink href="mailto:legal@pitchmint.com">
            <Mail className="w-3.5 h-3.5 text-[#a78bfa]" />
            Contact Legal Team
          </ShimmerLink>
        }
      />
    </LegalEditorialShell>
  );
};

export default TermsOfService;
