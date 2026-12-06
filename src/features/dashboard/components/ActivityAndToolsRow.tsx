import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  MessageSquare,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  RealisticBrainIcon,
  RealisticCrownIcon,
  RealisticDeckIcon,
  RealisticPitchArenaIcon,
  RealisticStopwatchIcon,
} from './DashboardIcons';
import type { HistoryItem } from '../store/historySlice';
import { ROUTES } from '@/app/router/routes.config';

interface ActivityAndToolsRowProps {
  history: HistoryItem[];
  historyLoading: boolean;
  isPremium: boolean;
  onOpenUpgrade: () => void;
}

const SERVICE_META: Record<
  HistoryItem['serviceType'],
  { label: string; icon: typeof Brain; dot: string }
> = {
  idea_validation: { label: 'Idea Validation', icon: Brain, dot: 'bg-[#a78bfa]' },
  competitor_analysis: { label: 'Competitor SWOT', icon: Users, dot: 'bg-blue-400' },
  pitch_simulator: { label: 'Pitch Arena', icon: MessageSquare, dot: 'bg-emerald-400' },
  market_research: { label: 'Market Research', icon: TrendingUp, dot: 'bg-amber-400' },
  investor_matching: { label: 'Investor Match', icon: Target, dot: 'bg-rose-400' },
};

export const ActivityAndToolsRow = ({
  history,
  historyLoading,
  isPremium,
  onOpenUpgrade,
}: ActivityAndToolsRowProps) => {
  const navigate = useNavigate();

  const quickTools = [
    {
      title: 'Submit New Idea',
      subtitle: 'Instant AI scoring',
      icon: RealisticBrainIcon,
      badge: 'Popular',
      onClick: () => navigate(ROUTES.PROTECTED.SUBMIT_IDEA),
    },
    {
      title: 'View Saved Ideas',
      subtitle: 'Decks & canvases',
      icon: RealisticDeckIcon,
      badge: null,
      onClick: () => navigate(ROUTES.PROTECTED.SAVED_IDEAS),
    },
    {
      title: 'Pitch Arena',
      subtitle: 'Rehearse VC Q&A',
      icon: RealisticPitchArenaIcon,
      badge: null,
      onClick: () => navigate(ROUTES.PROTECTED.PITCH_SIMULATOR),
    },
    {
      title: 'Investor Directory',
      subtitle: isPremium ? 'Browse curated VCs' : 'Unlock VC contacts',
      icon: RealisticCrownIcon,
      badge: isPremium ? 'Unlocked' : 'Pro',
      onClick: () => (isPremium ? navigate(ROUTES.PROTECTED.INVESTORS) : onOpenUpgrade()),
    },
  ];

  return (
    <section
      aria-label="Recent activity and quick actions"
      className="grid grid-cols-1 lg:grid-cols-12 gap-5"
    >
      {/* Left 7 Cols: Recent Activity Feed */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease: 'easeOut' }}
        className="lg:col-span-7 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#141418] border border-white/10 flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]">
              <RealisticStopwatchIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-white tracking-tight">
                Recent Activity
              </h2>
              <p className="text-[11px] text-gray-400">Latest AI workspace runs</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(ROUTES.PROTECTED.HISTORY)}
            className="text-[12px] font-medium text-[#a78bfa] hover:text-white inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>Full History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {historyLoading && history.length === 0 ? (
          <div className="space-y-2.5">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="h-14 rounded-xl bg-[#141414] border border-white/5 animate-pulse"
              />
            ))}
          </div>
        ) : history.length === 0 ? (
          <div className="py-8 px-4 rounded-xl bg-[#141414] border border-white/5 text-center">
            <p className="text-[12px] text-gray-400">
              No recent tool activity recorded yet. Run a validation, market research, or pitch simulation to populate your timeline.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {history.slice(0, 4).map((item) => {
              const meta = SERVICE_META[item.serviceType] || SERVICE_META.idea_validation;
              return (
                <div
                  key={item._id}
                  onClick={() => navigate(ROUTES.PROTECTED.HISTORY)}
                  className="p-3 rounded-xl bg-[#141414] hover:bg-[#1a1a22] border border-white/5 hover:border-white/15 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${meta.dot}`} />
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-medium text-white truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-gray-400 tabular-nums">
                        {meta.label} · {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/10 text-[11px] text-gray-300 tabular-nums shrink-0">
                    -{item.creditsUsed} cr
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* Right 5 Cols: Quick Actions Launcher */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.32, ease: 'easeOut' }}
        className="lg:col-span-5 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]"
      >
        <div className="mb-4">
          <h2 className="text-[16px] font-semibold text-white tracking-tight">
            Quick Actions
          </h2>
          <p className="text-[11px] text-gray-400">
            Jump straight into any PitchMint AI tool
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {quickTools.map((tool) => (
            <button
              key={tool.title}
              type="button"
              onClick={tool.onClick}
              className="group p-3.5 rounded-xl bg-[#141414] hover:bg-[#1a1a22] border border-white/10 hover:border-[#7c3aed]/40 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] group-hover:scale-105 transition-transform">
                  <tool.icon className="w-5 h-5" />
                </div>
                {tool.badge && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      tool.badge === 'Pro'
                        ? 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                        : tool.badge === 'Unlocked'
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-[#7c3aed]/15 text-[#a78bfa] border-[#7c3aed]/25'
                    }`}
                  >
                    {tool.badge}
                  </span>
                )}
              </div>

              <div>
                <div className="text-[13px] font-semibold text-white group-hover:text-[#a78bfa] transition-colors flex items-center justify-between">
                  <span>{tool.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-gray-400 mt-0.5">{tool.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ActivityAndToolsRow;
