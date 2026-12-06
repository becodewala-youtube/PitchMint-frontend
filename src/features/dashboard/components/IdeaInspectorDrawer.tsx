import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Layout,
  Star,
  Users,
  X,
} from 'lucide-react';
import { RealisticDeckIcon, RealisticPitchArenaIcon } from './DashboardIcons';
import type { Idea } from '@/features/ideas/store/ideaSlice';
import ShimmerButton from '@/shared/components/ui/ShimmerButton';
import {
  getIdeaDeliverables,
  getIdeaScores,
  getScoreTone,
} from '../utils/dashboardMetrics';

interface IdeaInspectorDrawerProps {
  idea: Idea | null;
  onClose: () => void;
}

export const IdeaInspectorDrawer = ({ idea, onClose }: IdeaInspectorDrawerProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!idea) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [idea, onClose]);

  const scores = idea ? getIdeaScores(idea) : null;
  const deliverables = idea ? getIdeaDeliverables(idea) : null;
  const tone = scores ? getScoreTone(scores.overall) : null;

  return (
    <AnimatePresence>
      {idea && scores && deliverables && tone && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Idea quick inspector"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-[#0a0a0a] border-l border-white/10 shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl flex items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#a78bfa]">
                  Idea Quick Inspector
                </span>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-gray-500" />
                  <span>{new Date(idea.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close inspector"
                className="p-2 rounded-xl bg-[#141414] border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              <div className="p-4 rounded-2xl bg-[#141414] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                    Overall Viability
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[12px] font-bold border tabular-nums ${tone.pill}`}
                  >
                    <Star className="w-3 h-3 mr-1" />
                    {scores.overall}%
                  </span>
                </div>
                <p className="text-[13px] text-white leading-relaxed">
                  {idea.ideaText}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Validation Dimensions
                </h3>
                {[
                  { label: 'Market Demand', value: scores.marketDemand, color: 'bg-[#7c3aed]' },
                  { label: 'Competition Edge', value: scores.competition, color: 'bg-blue-400' },
                  { label: 'Monetization Feasibility', value: scores.monetization, color: 'bg-emerald-400' },
                ].map((dim) => (
                  <div key={dim.label} className="space-y-1.5">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-gray-300">{dim.label}</span>
                      <span className="font-semibold text-white tabular-nums">{dim.value}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#141414] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${dim.color}`}
                        style={{ width: `${dim.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Deliverables ({deliverables.completedCount}/4 Ready)
                </h3>
                <div className="grid grid-cols-2 gap-2.5 text-[12px]">
                  {[
                    {
                      label: deliverables.deck ? 'View Pitch Deck' : 'Create Pitch Deck',
                      ready: deliverables.deck,
                      icon: RealisticDeckIcon,
                      iconClass: '',
                      route: `/pitch-deck/${idea._id}`,
                    },
                    {
                      label: deliverables.canvas ? 'View Canvas' : 'Build Canvas',
                      ready: deliverables.canvas,
                      icon: Layout,
                      iconClass: 'text-emerald-400',
                      route: `/canvas/${idea._id}`,
                    },
                    {
                      label: deliverables.competitors ? 'View SWOT' : 'Run SWOT',
                      ready: deliverables.competitors,
                      icon: Users,
                      iconClass: 'text-amber-400',
                      route: `/competitors/${idea._id}`,
                    },
                    {
                      label: deliverables.arena ? 'Revisit Arena' : 'Start Practice',
                      ready: deliverables.arena,
                      icon: RealisticPitchArenaIcon,
                      iconClass: '',
                      route: `/pitch-simulator/${idea._id}`,
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="p-3 rounded-xl bg-[#141414] hover:bg-[#1a1a22] border border-white/10 hover:border-[#7c3aed]/40 text-left transition-all cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span className="flex items-center gap-2 text-gray-200 font-medium truncate">
                        <item.icon className={`w-4 h-4 shrink-0 ${item.iconClass}`} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.ready && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-white/10 bg-[#0a0a0a]">
              <ShimmerButton
                onClick={() => navigate(`/idea/${idea._id}`)}
                className="w-full text-[13px] font-semibold"
              >
                <span>Open Full Validation Report</span>
                <ArrowRight className="w-4 h-4" />
              </ShimmerButton>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default IdeaInspectorDrawer;
