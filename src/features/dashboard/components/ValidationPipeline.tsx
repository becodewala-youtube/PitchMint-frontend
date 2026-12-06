import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Plus,
  Search,
  Star,
} from 'lucide-react';
import type { Idea } from '@/features/ideas/store/ideaSlice';
import ShinyButton from '@/shared/components/ui/ShinyButton';
import {
  getIdeaDeliverables,
  getIdeaScores,
  getScoreTone,
} from '../utils/dashboardMetrics';
import { ROUTES } from '@/app/router/routes.config';

interface ValidationPipelineProps {
  ideas: Idea[];
  selectedIdeaId: string | null;
  onInspectIdea: (idea: Idea) => void;
}

type PipelineFilter = 'all' | 'top' | 'gaps';

export const ValidationPipeline = ({
  ideas,
  selectedIdeaId,
  onInspectIdea,
}: ValidationPipelineProps) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<PipelineFilter>('all');

  const filteredIdeas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ideas
      .filter((idea) => {
        if (q && !idea.ideaText.toLowerCase().includes(q)) return false;
        const scores = getIdeaScores(idea);
        const deliv = getIdeaDeliverables(idea);
        if (filter === 'top') return scores.overall >= 80;
        if (filter === 'gaps') return deliv.completedCount < 4;
        return true;
      })
      .slice(0, 5);
  }, [ideas, searchQuery, filter]);

  const renderDeliverablePill = (
    ready: boolean,
    label: string,
    destination: string
  ) => (
    <button
      key={label}
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        navigate(destination);
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
        ready
          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
          : 'border border-dashed border-amber-500/35 text-amber-300/90 hover:border-[#7c3aed] hover:text-white bg-amber-500/[0.04]'
      }`}
    >
      {ready ? <Check className="w-2.5 h-2.5" /> : <Plus className="w-2.5 h-2.5" />}
      <span>{label}</span>
    </button>
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.22, ease: 'easeOut' }}
      className="mb-8"
      aria-label="Recent Ideas"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-[20px] font-medium text-white tracking-tighter">
            Recent Ideas
          </h2>
          <p className="text-[13px] text-gray-400 mt-0.5">
            Track validation scores, inspect full concepts, or jump directly to missing deliverables
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter concepts..."
              aria-label="Filter recent ideas"
              className="pl-8 pr-3 py-1.5 rounded-xl bg-[#141414] border border-white/10 text-[12px] text-white placeholder-gray-500 focus:outline-none focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed] w-44"
            />
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-[#141414] p-0.5 text-[11px]">
            {(
              [
                ['all', 'All'],
                ['top', '80%+'],
                ['gaps', 'Missing Assets'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                  filter === key
                    ? 'bg-[#22222c] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <ShinyButton onClick={() => navigate(ROUTES.PROTECTED.SAVED_IDEAS)}>
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </ShinyButton>
        </div>
      </div>

      <div className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
        {filteredIdeas.length === 0 ? (
          <div className="py-10 px-6 text-center text-[13px] text-gray-400">
            No ideas match your current filter.{' '}
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilter('all');
              }}
              className="text-[#a78bfa] hover:underline font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/[0.02] border-b border-white/10">
                <tr>
                  <th className="px-5 py-3.5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Idea
                  </th>
                  <th className="hidden md:table-cell px-4 py-3.5 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Deliverables
                  </th>
                  <th className="hidden lg:table-cell px-4 py-3.5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Sub-Scores
                  </th>
                  <th className="hidden sm:table-cell px-4 py-3.5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="hidden sm:table-cell px-5 py-3.5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-4 py-3.5 w-8" />
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredIdeas.map((idea) => {
                  const scores = getIdeaScores(idea);
                  const deliv = getIdeaDeliverables(idea);
                  const tone = getScoreTone(scores.overall);
                  const isSelected = selectedIdeaId === idea._id;
                  const formattedDate = new Date(idea.createdAt).toLocaleDateString();

                  return (
                    <tr
                      key={idea._id}
                      onClick={() => onInspectIdea(idea)}
                      className={`group cursor-pointer transition-colors hover:bg-white/[0.03] ${
                        isSelected ? 'bg-[#7c3aed]/[0.06]' : ''
                      }`}
                    >
                      <td className="py-4 px-5 max-w-md">
                        <div className="flex flex-col gap-1.5">
                          <p className="text-[13.5px] font-medium text-white group-hover:text-[#a78bfa] transition-colors line-clamp-1">
                            {idea.ideaText}
                          </p>
                          <div className="flex flex-wrap items-center gap-2 sm:hidden">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold border tabular-nums ${tone.pill}`}
                            >
                              <Star className="w-2.5 h-2.5 mr-1" />
                              {scores.overall}%
                            </span>
                            <span className="text-[11px] text-gray-400 tabular-nums">
                              {formattedDate}
                            </span>
                            <span className="text-[11px] text-gray-500">
                              {deliv.completedCount}/4 ready
                            </span>
                          </div>
                          <p className="hidden sm:block text-[11px] text-gray-500">
                            {deliv.completedCount}/4 assets ready · Click to inspect details
                          </p>
                        </div>
                      </td>

                      <td className="hidden md:table-cell px-4 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {renderDeliverablePill(deliv.deck, 'Deck', `/pitch-deck/${idea._id}`)}
                          {renderDeliverablePill(deliv.canvas, 'Canvas', `/canvas/${idea._id}`)}
                          {renderDeliverablePill(deliv.competitors, 'SWOT', `/competitors/${idea._id}`)}
                          {renderDeliverablePill(deliv.arena, 'Arena', `/pitch-simulator/${idea._id}`)}
                        </div>
                      </td>

                      <td className="hidden lg:table-cell px-4 py-4 text-right text-[11px] text-gray-400 tabular-nums whitespace-nowrap">
                        M {scores.marketDemand}% · C {scores.competition}% · $ {scores.monetization}%
                      </td>

                      <td className="hidden sm:table-cell px-4 py-4 text-right">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold border tabular-nums ${tone.pill}`}
                        >
                          <Star className="w-3 h-3 mr-1" />
                          {scores.overall}%
                        </span>
                      </td>

                      <td className="hidden sm:table-cell px-5 py-4 text-right">
                        <span className="inline-flex items-center justify-end text-[12px] text-gray-400 tabular-nums whitespace-nowrap">
                          <Calendar className="w-3.5 h-3.5 mr-1.5 text-gray-500" />
                          {formattedDate}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-right">
                        <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-all duration-200 group-hover:translate-x-0.5 inline-block" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default ValidationPipeline;
