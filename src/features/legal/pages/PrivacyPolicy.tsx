import { Shield } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import LegalEditorialShell, { type LegalTocItem } from '../components/LegalEditorialShell';
import {
  LegalShieldIcon,
  RealisticDatabaseIcon,
  RealisticEyeIcon,
  RealisticGlobeIcon,
  RealisticUserBadgeIcon,
  RealisticVaultLockIcon,
} from '../components/LegalIcons';
import {
  LegalBulletList,
  LegalCtaCard,
  LegalSectionCard,
  ShimmerLink,
} from '../components/LegalPrimitives';

const PRIVACY_SECTIONS = [
  {
    id: 'information-we-collect',
    number: '01',
    icon: RealisticEyeIcon,
    tocLabel: 'Data Collection',
    title: 'Information We Collect',
    content: [
      'Personal Information: Name, email address, profile picture when you create an account',
      'Startup Ideas: The business ideas you submit for validation and analysis',
      'Usage Data: How you interact with our platform, features used, and session information',
      "Payment Information: Billing details processed securely through Razorpay (we don't store card details)",
      'Communication Data: Messages, comments, and collaboration data in pitch decks',
    ],
  },
  {
    id: 'how-we-use',
    number: '02',
    icon: RealisticDatabaseIcon,
    tocLabel: 'Usage & Processing',
    title: 'How We Use Your Information',
    content: [
      'Provide AI-powered startup validation and analysis services',
      'Generate personalized pitch decks, business model canvases, and market research',
      'Process payments and manage your credit balance',
      'Send important account notifications and service updates',
      'Improve our AI models and platform functionality',
      'Provide customer support and respond to your inquiries',
    ],
  },
  {
    id: 'data-security',
    number: '03',
    icon: RealisticVaultLockIcon,
    tocLabel: 'Security & Encryption',
    title: 'Data Security',
    content: [
      'All data is encrypted in transit using SSL/TLS protocols',
      'Database encryption at rest for sensitive information',
      'Regular security audits and vulnerability assessments',
      'Secure authentication using JWT tokens with expiration',
      'Payment processing through PCI-compliant Razorpay gateway',
      'Access controls and monitoring for all data operations',
    ],
  },
  {
    id: 'your-rights',
    number: '04',
    icon: RealisticUserBadgeIcon,
    tocLabel: 'Privacy Rights',
    title: 'Your Rights',
    content: [
      'Access: Request a copy of your personal data',
      'Correction: Update or correct inaccurate information',
      'Deletion: Request deletion of your account and associated data',
      'Portability: Export your startup ideas and analysis data',
      'Opt-out: Unsubscribe from marketing communications',
      'Complaint: Contact us about privacy concerns',
    ],
  },
  {
    id: 'data-sharing',
    number: '05',
    icon: RealisticGlobeIcon,
    tocLabel: 'Third-Party Sharing',
    title: 'Data Sharing',
    content: [
      'We do not sell your personal information to third parties',
      "AI analysis is processed using Google's Gemini API (subject to Google's privacy policy)",
      "Payment processing through Razorpay (subject to Razorpay's privacy policy)",
      'Anonymous usage analytics to improve our services',
      'Legal compliance when required by law or regulation',
      'Business transfers only with equivalent privacy protections',
    ],
  },
] as const;

const TOC_ITEMS: LegalTocItem[] = [
  { id: 'overview', number: '00', label: 'Overview' },
  ...PRIVACY_SECTIONS.map(({ id, number, tocLabel }) => ({ id, number, label: tocLabel })),
];

const PrivacyPolicy = () => {
  const updatedLabel = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <LegalEditorialShell
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      subtitle="How we protect and handle your data across PitchMint's AI-powered startup validation platform."
      icon={<LegalShieldIcon className="w-6 h-6" />}
      showPolicySwitcher
      activePolicyPath={ROUTES.PUBLIC.PRIVACY}
      tocItems={TOC_ITEMS}
      metaChips={
        <>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#141414] border border-white/10 text-gray-300">
            Last updated: {updatedLabel}
          </span>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#7c3aed]/10 border border-[#7c3aed]/25 text-[#a78bfa]">
            {PRIVACY_SECTIONS.length} Sections
          </span>
        </>
      }
    >
      <LegalSectionCard
        id="overview"
        number="00"
        title="Our Commitment to Your Privacy"
        icon={LegalShieldIcon}
        accent
      >
        <p className="text-[13px] text-gray-300 leading-relaxed">
          At PitchMint, we are committed to protecting your privacy and ensuring the security of
          your personal information. This Privacy Policy explains how we collect, use, and
          safeguard your data when you use our AI-powered startup validation platform. By using
          PitchMint, you agree to the practices described in this policy.
        </p>
      </LegalSectionCard>

      {PRIVACY_SECTIONS.map((section) => (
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
        title="Questions About Privacy?"
        description="If you have any questions or concerns about our privacy practices, reach out to our privacy team."
        actions={
          <ShimmerLink href="mailto:privacy@pitchmint.com">
            <Shield className="w-3.5 h-3.5 text-[#a78bfa]" />
            Contact Privacy Team
          </ShimmerLink>
        }
      />
    </LegalEditorialShell>
  );
};

export default PrivacyPolicy;
