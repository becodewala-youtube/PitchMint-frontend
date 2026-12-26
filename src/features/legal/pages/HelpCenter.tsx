import { useState } from 'react';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  MessageSquare,
  Search,
  Zap,
} from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import LegalEditorialShell from '../components/LegalEditorialShell';
import {
  LegalHelpIcon,
  LegalMailIcon,
  RealisticChatBubbleIcon,
  RealisticClockIcon,
} from '../components/LegalIcons';
import { ShimmerLink, ShinyLink } from '../components/LegalPrimitives';

const FAQS = [
  {
    category: 'Getting Started',
    question: 'How do I submit my first startup idea?',
    answer:
      "Navigate to the 'Submit Idea' page, describe your startup concept in detail, and click 'Analyze Idea'. Our AI will provide comprehensive validation including market demand, competition analysis, and monetization potential.",
  },
  {
    category: 'Credits & Billing',
    question: 'How do credits work?',
    answer:
      'Credits are used to access AI-powered features. Free users get 3 credits monthly. Each feature (idea validation, pitch deck generation, etc.) costs 1-2 credits. Purchased credits never expire.',
  },
  {
    category: 'Credits & Billing',
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit cards, debit cards, UPI, and net banking through our secure Razorpay payment gateway. All transactions are processed in Indian Rupees (INR).',
  },
  {
    category: 'AI Features',
    question: 'How accurate is the AI analysis?',
    answer:
      'Our AI uses advanced language models trained on extensive business data. While highly sophisticated, results should be used as guidance alongside your own research and professional advice.',
  },
  {
    category: 'AI Features',
    question: "Can I regenerate AI content if I'm not satisfied?",
    answer:
      'Yes! You can regenerate any AI content (pitch decks, analysis, etc.) by clicking the regenerate button. Each regeneration costs 1 credit.',
  },
  {
    category: 'Getting Started',
    question: 'What makes a good startup idea description?',
    answer:
      "Be specific about the problem you're solving, your target market, and how your solution is unique. Include potential revenue streams and mention any existing alternatives.",
  },
  {
    category: 'Credits & Billing',
    question: 'Can I get a refund for unused credits?',
    answer:
      'Yes, we offer refunds for unused credits within 7 days of purchase. Contact our support team with your refund request.',
  },
] as const;

const CATEGORY_FILTERS = ['All', 'Getting Started', 'Credits & Billing', 'AI Features'] as const;

const CATEGORY_BADGE_STYLES: Record<string, string> = {
  'Getting Started': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Credits & Billing': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'AI Features': 'bg-[#7c3aed]/10 text-[#a78bfa] border-[#7c3aed]/25',
};

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      faq.question.toLowerCase().includes(query) ||
      faq.answer.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <LegalEditorialShell
      eyebrow="Knowledge Base"
      title="Help Center"
      subtitle="Find answers and get support for your startup journey, credits, and AI deliverables."
      icon={<LegalHelpIcon className="w-6 h-6" />}
      backFallbackUrl={ROUTES.PROTECTED.DASHBOARD}
      contentMaxWidthClass="max-w-4xl"
      rightUtility={
        <ShinyLink to={ROUTES.PUBLIC.CONTACT}>
          <MessageSquare className="w-3.5 h-3.5 text-[#a78bfa]" />
          Contact Support
        </ShinyLink>
      }
    >
      <div className="space-y-6">
        {/* Search & Category Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Search for help articles"
              placeholder="Search for help articles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenFaq(null);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-[13px] rounded-xl bg-[#141414] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setOpenFaq(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#7c3aed]/15 text-[#a78bfa] border-[#7c3aed]/35'
                      : 'bg-[#0a0a0a] text-gray-400 border-white/10 hover:text-white hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Accordion */}
        <section>
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center">
              <RealisticChatBubbleIcon className="w-5 h-5" />
            </div>
            <h2 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2.5">
            {filteredFaqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const badgeStyle =
                CATEGORY_BADGE_STYLES[faq.category] ??
                'bg-[#141414] text-gray-300 border-white/10';
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border transition-colors ${
                    isOpen ? 'border-[#7c3aed]/40' : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border mb-2 ${badgeStyle}`}
                      >
                        {faq.category === 'Getting Started' && (
                          <Zap className="w-3 h-3" aria-hidden="true" />
                        )}
                        {faq.category === 'Credits & Billing' && (
                          <CreditCard className="w-3 h-3" aria-hidden="true" />
                        )}
                        {faq.category === 'AI Features' && (
                          <Brain className="w-3 h-3" aria-hidden="true" />
                        )}
                        {faq.category}
                      </span>
                      <span className="block text-[14px] font-semibold text-white">{faq.question}</span>
                    </div>
                    <span
                      className={`w-8 h-8 rounded-lg bg-[#141414] border border-white/10 flex items-center justify-center flex-shrink-0 text-gray-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
                      <div className="p-3.5 rounded-xl bg-[#141414] border border-white/5">
                        <p className="text-[13px] text-gray-300 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="rounded-2xl bg-[#0a0a0a]/95 border border-white/10 p-10 text-center">
              <div className="w-10 h-10 rounded-xl bg-[#141414] border border-white/10 flex items-center justify-center mx-auto mb-3">
                <Search className="w-4 h-4 text-gray-400" aria-hidden="true" />
              </div>
              <h3 className="text-[16px] font-semibold text-white mb-1">No results found</h3>
              <p className="text-[13px] text-gray-400 mb-4">
                Try a different search term or contact support
              </p>
              {(searchQuery || activeCategory !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium bg-[#141414] border border-white/10 text-gray-200 hover:border-white/20 cursor-pointer"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </section>

        {/* Still Need Help? */}
        <section className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="text-[17px] font-semibold text-white">Still Need Help?</h2>
              <p className="text-[13px] text-gray-400 mt-0.5">
                Our support team is here to help you succeed with your startup journey.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#141414] border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center mb-3">
                  <LegalMailIcon className="w-5 h-5" />
                </div>
                <h3 className="text-[14px] font-semibold text-white mb-1">Email Support</h3>
                <p className="text-[12px] text-gray-400">Get detailed help via email</p>
              </div>
              <div>
                <ShimmerLink href="mailto:antik8795@gmail.com">
                  Send Email
                  <ArrowRight className="w-3.5 h-3.5" />
                </ShimmerLink>
              </div>
            </div>

            <div className="rounded-xl bg-[#141414] border border-white/10 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center mb-3">
                  <RealisticClockIcon className="w-5 h-5" />
                </div>
                <h3 className="text-[14px] font-semibold text-white mb-1">Response Time</h3>
                <p className="text-[12px] text-gray-400">We typically respond within</p>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  24 hours
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LegalEditorialShell>
  );
};

export default HelpCenter;
