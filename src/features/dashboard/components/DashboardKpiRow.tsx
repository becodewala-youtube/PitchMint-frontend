import { ArrowUpRight } from 'lucide-react';
import {
  RealisticBrainIcon,
  RealisticCreditsCardIcon,
  RealisticDeckIcon,
  RealisticGoldStarIcon,
} from './DashboardIcons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import NumberTicker from '@/shared/components/ui/NumberTicker';
import type { PortfolioStats } from '../utils/dashboardMetrics';
import { ROUTES } from '@/app/router/routes.config';

interface DashboardKpiRowProps {
  stats: PortfolioStats;
  credits: number;
}

const Sparkline = ({
  id,
  stroke,
  path,
  areaPath,
}: {
  id: string;
  stroke: string;
  path: string;
  areaPath: string;
}) => (
  <svg className="w-20 h-11 shrink-0" viewBox="0 0 100 48" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={stroke} stopOpacity="0.32" />
        <stop offset="100%" stopColor={stroke} stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={areaPath} fill={`url(#${id})`} />
    <path d={path} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const DashboardKpiRow = ({ stats, credits }: DashboardKpiRowProps) => {
  const navigate = useNavigate();
  const completionPct = stats.maxDeliverables
    ? Math.round((stats.completedDeliverables / stats.maxDeliverables) * 100)
    : 0;

  return (
    <section aria-label="Key startup metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
      {/* 1. Total Ideas */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 hover:border-white/20 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 flex items-center justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            <RealisticBrainIcon className="w-4 h-4 shrink-0" />
            <span>Total Ideas</span>
          </div>
          <div className="text-[26px] font-bold tracking-tight text-white mt-1.5 leading-none">
            <NumberTicker value={stats.totalIdeas} />
          </div>
          <p className="text-[11px] text-gray-400 mt-2 whitespace-nowrap">
            {stats.totalIdeas === 0 ? 'Ready to validate' : `${stats.competitorAnalyses} SWOT · ${stats.pitchSimulations} Arena`}
          </p>
        </div>
        <Sparkline
          id="kpi-grad-ideas"
          stroke="#a78bfa"
          path="M2 38 C 24 36, 40 28, 56 22 C 74 16, 86 12, 98 8"
          areaPath="M2 38 C 24 36, 40 28, 56 22 C 74 16, 86 12, 98 8 L98 48 L2 48 Z"
        />
      </motion.div>

      {/* 2. Average Score */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.05, ease: 'easeOut' }}
        className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 hover:border-white/20 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 flex items-center justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            <RealisticGoldStarIcon className="w-4 h-4 shrink-0" />
            <span>Average Score</span>
          </div>
          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="text-[26px] font-bold tracking-tight text-white leading-none">
              <NumberTicker value={stats.avgScore} suffix="%" />
            </span>
            {stats.topScore > 0 && (
              <span className="px-1.5 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 tabular-nums">
                Peak {stats.topScore}%
              </span>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-2 tabular-nums whitespace-nowrap">
            Demand {stats.avgMarketDemand}% · Monetize {stats.avgMonetization}%
          </p>
        </div>
        <Sparkline
          id="kpi-grad-score"
          stroke="#34d399"
          path="M2 28 C 22 25, 42 32, 62 18 C 78 14, 88 16, 98 11"
          areaPath="M2 28 C 22 25, 42 32, 62 18 C 78 14, 88 16, 98 11 L98 48 L2 48 Z"
        />
      </motion.div>

      {/* 3. Pitch Decks & Deliverables */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
        className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 hover:border-white/20 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 flex items-center justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            <RealisticDeckIcon className="w-4 h-4 shrink-0" />
            <span>Pitch Decks</span>
          </div>
          <div className="flex items-baseline gap-1.5 mt-1.5">
            <span className="text-[26px] font-bold tracking-tight text-white leading-none">
              <NumberTicker value={stats.pitchDecks} />
            </span>
            {stats.totalIdeas > 0 && (
              <span className="text-[13px] font-medium text-gray-500 tabular-nums">
                / {stats.totalIdeas}
              </span>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-2 tabular-nums whitespace-nowrap">
            {stats.canvases} Canvases · {completionPct}% ready
          </p>
        </div>
        <Sparkline
          id="kpi-grad-decks"
          stroke="#60a5fa"
          path="M2 36 C 25 32, 46 24, 68 18 C 82 14, 90 11, 98 8"
          areaPath="M2 36 C 25 32, 46 24, 68 18 C 82 14, 90 11, 98 8 L98 48 L2 48 Z"
        />
      </motion.div>

      {/* 4. AI Credits */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
        onClick={() => navigate(ROUTES.PROTECTED.CREDITS)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate(ROUTES.PROTECTED.CREDITS);
          }
        }}
        className="group cursor-pointer rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 hover:border-[#7c3aed]/40 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] transition-all duration-200 flex items-center justify-between gap-3"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
            <RealisticCreditsCardIcon className="w-4 h-4 shrink-0" />
            <span>Active Credits</span>
          </div>
          <div className="text-[26px] font-bold tracking-tight text-white mt-1.5 leading-none">
            <NumberTicker value={credits} />
          </div>
          <p className="text-[11px] text-[#a78bfa] group-hover:text-white transition-colors mt-2 inline-flex items-center gap-1 font-medium whitespace-nowrap">
            <span>Manage &amp; top up</span>
            <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>
        <Sparkline
          id="kpi-grad-credits"
          stroke="#22d3ee"
          path="M2 16 C 28 18, 52 21, 74 23 C 85 24, 92 25, 98 26"
          areaPath="M2 16 C 28 18, 52 21, 74 23 C 85 24, 92 25, 98 26 L98 48 L2 48 Z"
        />
      </motion.div>
    </section>
  );
};

export default DashboardKpiRow;
