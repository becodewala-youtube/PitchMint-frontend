import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAppDispatch } from '@/shared/hooks';
import { getSavedIdeas, type Idea } from '@/features/ideas/store/ideaSlice';
import { fetchUserHistory } from '@/features/dashboard/store/historySlice';
import type { RootState } from '@/app/store';
import { ROUTES } from '@/app/router/routes.config';

import DashboardSkeleton from '@/features/dashboard/components/DashboardSkeleton';
import DashboardKpiRow from '@/features/dashboard/components/DashboardKpiRow';
import PortfolioIntelligence from '@/features/dashboard/components/PortfolioIntelligence';
import ValidationPipeline from '@/features/dashboard/components/ValidationPipeline';
import IdeaInspectorDrawer from '@/features/dashboard/components/IdeaInspectorDrawer';
import CommandPaletteModal from '@/features/dashboard/components/CommandPaletteModal';
import ActivityAndToolsRow from '@/features/dashboard/components/ActivityAndToolsRow';
import ShimmerButton from '@/shared/components/ui/ShimmerButton';
import UpgradeModal from '@/features/credits/components/UpgradeModal';

import {
  AlertCircle,
  ArrowRight,
  Crown,
  Plus,
  RefreshCw,
  Search,
  Zap,
} from 'lucide-react';
import {
  RealisticBrainIcon,
  RealisticHeroEmblem,
} from '@/features/dashboard/components/DashboardIcons';
import { motion } from 'framer-motion';
import { computePortfolioStats } from '../utils/dashboardMetrics';

const STARTER_PROMPTS = [
  'B2B SaaS copilot for dental clinic scheduling & recall',
  'AI invoice reconciliation engine for freight brokers',
  'Automated ESG compliance audit platform for SMBs',
];

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { user } = useSelector((state: RootState) => state.auth);
  const { ideas, loading, error } = useSelector((state: RootState) => state.idea);
  const {
    history,
    loading: historyLoading,
    fetchedOnce: historyFetchedOnce,
  } = useSelector((state: RootState) => state.history);

  const [selectedRadarIdeaId, setSelectedRadarIdeaId] = useState<string | null>(null);
  const [inspectedIdea, setInspectedIdea] = useState<Idea | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  useEffect(() => {
    if (ideas.length === 0) {
      dispatch(getSavedIdeas());
    }
  }, [dispatch, ideas.length]);

  useEffect(() => {
    if (!historyFetchedOnce) {
      dispatch(fetchUserHistory());
    }
  }, [dispatch, historyFetchedOnce]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const portfolioStats = useMemo(() => computePortfolioStats(ideas), [ideas]);

  const selectedRadarIdea = useMemo(() => {
    if (ideas.length === 0) return null;
    if (selectedRadarIdeaId) {
      const match = ideas.find((item) => item._id === selectedRadarIdeaId);
      if (match) return match;
    }
    return ideas[0];
  }, [ideas, selectedRadarIdeaId]);

  const handleInspectIdea = (idea: Idea) => {
    setSelectedRadarIdeaId(idea._id);
    setInspectedIdea(idea);
  };

  if (loading) {
    return (
      <div className="px-4 py-6 pt-24 bg-[#000000] min-h-screen">
        <DashboardSkeleton />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#000000] relative overflow-hidden text-white selection:bg-[#7c3aed]/30">
      {/* Subtle Top Radial Violet Glow + Dot Grid Pattern */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16)_0%,rgba(56,189,248,0.04)_45%,transparent_75%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNCkiLz48L3N2Zz4=')] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pt-24 pb-16">
        {/* Command Header */}
        <motion.header
          className="mb-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0e0e13] border border-white/10 flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] shrink-0">
              <RealisticHeroEmblem className="w-7 h-7" />
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-[24px] md:text-[28px] font-semibold tracking-tight text-white">
                  Welcome back, <span>{user?.name}!</span>
                </h1>
                {user?.isPremium ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/25">
                    <Crown className="w-3 h-3" />
                    <span>Pro</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setUpgradeOpen(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#141414] hover:bg-white/[0.08] text-gray-300 border border-white/10 transition-colors cursor-pointer"
                  >
                    <span>Starter</span>
                    <span className="text-[#a78bfa]">· Upgrade</span>
                  </button>
                )}
              </div>
              <p className="text-[12.5px] text-gray-400 font-medium flex items-center gap-1.5 mt-1">
                <Zap className="w-3.5 h-3.5 text-[#7c3aed]" />
                <span>
                  Founder Command Center
                  {ideas.length > 0
                    ? ` · ${portfolioStats.completedDeliverables}/${portfolioStats.maxDeliverables} deliverables ready`
                    : ' · Your startup journey dashboard'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#0a0a0a]/95 hover:bg-[#141414] border border-white/10 hover:border-[#7c3aed]/40 text-[12px] text-gray-400 transition-colors cursor-pointer min-w-[210px]"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-[#a78bfa]" />
                <span>Search tools or ideas...</span>
              </span>
              <kbd className="px-1.5 py-0.5 rounded bg-[#141414] border border-white/10 text-[10px] font-mono text-gray-300">
                {typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent)
                  ? '⌘K'
                  : 'Ctrl+K'}
              </kbd>
            </button>

            <ShimmerButton onClick={() => navigate(ROUTES.PROTECTED.SUBMIT_IDEA)}>
              <Plus className="w-3.5 h-3.5 text-white" />
              <span>Validate New Idea</span>
            </ShimmerButton>
          </div>
        </motion.header>

        {/* Error Banner */}
        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-[13px] text-rose-300">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={() => dispatch(getSavedIdeas())}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-[12px] font-semibold text-rose-200 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {/* KPI Sparkline Row */}
        <DashboardKpiRow stats={portfolioStats} credits={user?.credits ?? 0} />

        {/* Populated Workspace vs Guided Empty State */}
        {ideas.length > 0 ? (
          <>
            <PortfolioIntelligence
              ideas={ideas}
              selectedIdea={selectedRadarIdea}
              stats={portfolioStats}
            />

            <ValidationPipeline
              ideas={ideas}
              selectedIdeaId={selectedRadarIdea?._id ?? null}
              onInspectIdea={handleInspectIdea}
            />

            <ActivityAndToolsRow
              history={history}
              historyLoading={historyLoading}
              isPremium={Boolean(user?.isPremium)}
              onOpenUpgrade={() => setUpgradeOpen(true)}
            />
          </>
        ) : (
          <>
            <motion.section
              className="mb-6 text-center py-12 px-6 bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            >
              <div className="w-14 h-14 rounded-2xl bg-[#14141a] border border-white/10 flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] mx-auto mb-5">
                <RealisticBrainIcon className="w-8 h-8" />
              </div>
              <h2 className="text-[22px] font-semibold text-white tracking-tight mb-2">
                Ready to validate your first idea?
              </h2>
              <p className="text-[13px] text-gray-400 leading-relaxed mb-6 max-w-lg mx-auto">
                Submit your startup idea and get instant AI-powered Market Demand, Competition, and Monetization scoring plus a 10-slide Pitch Deck.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 mb-7">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => navigate(ROUTES.PROTECTED.SUBMIT_IDEA)}
                    className="px-3 py-1.5 rounded-full text-[11.5px] bg-[#141414] hover:bg-[#1a1a24] border border-white/10 hover:border-[#7c3aed]/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
                  >
                    &ldquo;{prompt}&rdquo;
                  </button>
                ))}
              </div>

              <div className="flex justify-center mb-8">
                <ShimmerButton
                  onClick={() => navigate(ROUTES.PROTECTED.SUBMIT_IDEA)}
                  className="text-[13.5px] font-semibold"
                >
                  <Plus className="w-4 h-4 text-[#a78bfa]" />
                  <span>Submit Your First Idea</span>
                  <ArrowRight className="w-4 h-4" />
                </ShimmerButton>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-left pt-7 border-t border-white/10 max-w-4xl mx-auto">
                {[
                  {
                    step: 'STEP 01',
                    title: 'Validate Viability',
                    desc: 'Receive instant scores across Market Demand, Competition Edge, and Monetization.',
                  },
                  {
                    step: 'STEP 02',
                    title: 'Generate Deck & Canvas',
                    desc: 'Turn validated concepts into investor-ready Pitch Decks and Lean Canvases.',
                  },
                  {
                    step: 'STEP 03',
                    title: 'Rehearse & Pitch VCs',
                    desc: 'Practice investor Q&A in Pitch Arena and explore curated VC matches.',
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="p-4 rounded-xl bg-[#141414] border border-white/5"
                  >
                    <span className="text-[10px] font-bold tracking-wider text-[#a78bfa]">
                      {item.step}
                    </span>
                    <h3 className="text-[14px] font-semibold text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="text-[12px] text-gray-400 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.section>

            <ActivityAndToolsRow
              history={history}
              historyLoading={historyLoading}
              isPremium={Boolean(user?.isPremium)}
              onOpenUpgrade={() => setUpgradeOpen(true)}
            />
          </>
        )}
      </div>

      <IdeaInspectorDrawer
        idea={inspectedIdea}
        onClose={() => setInspectedIdea(null)}
      />

      <CommandPaletteModal
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        ideas={ideas}
        isPremium={Boolean(user?.isPremium)}
        onOpenUpgrade={() => setUpgradeOpen(true)}
      />

      <UpgradeModal
        isOpen={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
      />
    </div>
  );
};

export default Dashboard;
