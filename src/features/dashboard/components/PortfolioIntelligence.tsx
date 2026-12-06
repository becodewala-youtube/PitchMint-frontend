import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, BarChart3, Table2 } from 'lucide-react';
import type { Idea } from '@/features/ideas/store/ideaSlice';
import {
  getIdeaDeliverables,
  getIdeaScores,
  type PortfolioStats,
} from '../utils/dashboardMetrics';

interface PortfolioIntelligenceProps {
  ideas: Idea[];
  selectedIdea: Idea | null;
  stats: PortfolioStats;
}

const AXES = [
  { key: 'market', label: 'Market', angle: 0, lx: 150, ly: 20, anchor: 'middle' as const },
  { key: 'competition', label: 'Comp Edge', angle: 72, lx: 252, ly: 102, anchor: 'start' as const },
  { key: 'monetization', label: 'Monetize', angle: 144, lx: 214, ly: 234, anchor: 'middle' as const },
  { key: 'deck', label: 'Deck', angle: 216, lx: 86, ly: 234, anchor: 'middle' as const },
  { key: 'arena', label: 'Arena', angle: 288, lx: 48, ly: 102, anchor: 'end' as const },
];

function getRadarPoint(angleDeg: number, value: number): string {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const r = (Math.max(10, Math.min(100, value)) / 100) * 92;
  return `${(150 + r * Math.cos(rad)).toFixed(1)},${(130 + r * Math.sin(rad)).toFixed(1)}`;
}

export const PortfolioIntelligence = ({
  ideas,
  selectedIdea,
  stats,
}: PortfolioIntelligenceProps) => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'radar' | 'table'>('radar');

  const focusIdea = selectedIdea || ideas[0];
  if (!focusIdea) return null;

  const focusScores = getIdeaScores(focusIdea);
  const focusDeliv = getIdeaDeliverables(focusIdea);

  const deckPct = stats.totalIdeas ? Math.round((stats.pitchDecks / stats.totalIdeas) * 100) : 0;
  const canvasPct = stats.totalIdeas ? Math.round((stats.canvases / stats.totalIdeas) * 100) : 0;
  const compPct = stats.totalIdeas ? Math.round((stats.competitorAnalyses / stats.totalIdeas) * 100) : 0;
  const arenaPct = stats.totalIdeas ? Math.round((stats.pitchSimulations / stats.totalIdeas) * 100) : 0;

  const vectors = [
    { name: 'Market Demand', value: focusScores.marketDemand, avg: stats.avgMarketDemand },
    { name: 'Competition Edge', value: focusScores.competition, avg: stats.avgCompetition },
    { name: 'Monetization', value: focusScores.monetization, avg: stats.avgMonetization },
    { name: 'Deck Readiness', value: focusDeliv.deck ? 100 : 15, avg: deckPct },
    { name: 'Pitch Practice', value: focusDeliv.arena ? 100 : 15, avg: arenaPct },
  ];

  const selectedPoly = vectors
    .map((v, i) => getRadarPoint(AXES[i].angle, v.value))
    .join(' ');
  const avgPoly = vectors
    .map((v, i) => getRadarPoint(AXES[i].angle, v.avg))
    .join(' ');

  const chronological = [...ideas]
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
    .slice(-6);

  const chartPoints = chronological.map((item, index) => {
    const x =
      chronological.length === 1
        ? 160
        : 28 + (index / (chronological.length - 1)) * 264;
    const score = getIdeaScores(item).overall;
    const y = 94 - (Math.min(100, Math.max(0, score)) / 100) * 68;
    return {
      id: item._id,
      x,
      y,
      score,
      label: new Date(item.createdAt).toLocaleDateString('en-US', {
        month: 'numeric',
        day: 'numeric',
      }),
    };
  });

  const linePath =
    chartPoints.length > 1
      ? chartPoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ')
      : `M 28 ${chartPoints[0]?.y ?? 50} L 292 ${chartPoints[0]?.y ?? 50}`;

  const areaPath = `${linePath} L ${chartPoints[chartPoints.length - 1]?.x ?? 292} 102 L ${chartPoints[0]?.x ?? 28} 102 Z`;

  return (
    <section aria-label="Startup portfolio intelligence" className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-6">
      {/* Left 7 Cols: Startup Health Radar */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
        className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 p-5 sm:p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-[17px] font-semibold tracking-tight text-white">
                Startup Portfolio Intelligence
              </h2>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#7c3aed]/15 text-[#a78bfa] border border-[#7c3aed]/25 tabular-nums">
                Focus: {focusScores.overall}%
              </span>
            </div>
            <p className="text-[12px] text-gray-400 mt-0.5 truncate max-w-md">
              Active focus: {focusIdea.ideaText}
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-[#141414] p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setViewMode('radar')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                viewMode === 'radar'
                  ? 'bg-[#22222c] text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-3 h-3" />
              <span>Radar</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#22222c] text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Table2 className="w-3 h-3" />
              <span>Breakdown</span>
            </button>
          </div>
        </div>

        {viewMode === 'radar' ? (
          <div className="my-auto grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 flex justify-center">
              <svg className="w-full max-w-[330px] h-auto" viewBox="-22 0 344 250" role="img" aria-label="Startup readiness radar chart">
                <g fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
                  {[100, 75, 50, 25].map((pct) => (
                    <polygon
                      key={pct}
                      points={AXES.map((a) => getRadarPoint(a.angle, pct)).join(' ')}
                    />
                  ))}
                  {AXES.map((a) => (
                    <line
                      key={a.key}
                      x1="150"
                      y1="130"
                      x2={getRadarPoint(a.angle, 100).split(',')[0]}
                      y2={getRadarPoint(a.angle, 100).split(',')[1]}
                    />
                  ))}
                </g>

                <polygon
                  points={avgPoly}
                  fill="none"
                  stroke="rgba(156,163,175,0.55)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />

                <polygon
                  points={selectedPoly}
                  fill="rgba(124, 58, 237, 0.24)"
                  stroke="#a78bfa"
                  strokeWidth="2"
                />

                {AXES.map((a) => (
                  <text
                    key={a.key}
                    x={a.lx}
                    y={a.ly}
                    textAnchor={a.anchor}
                    fill="#d1d5db"
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {a.label}
                  </text>
                ))}
              </svg>
            </div>

            <div className="md:col-span-5 space-y-3 text-[12px]">
              <div className="flex items-center gap-4 pb-2 border-b border-white/10 text-[11px]">
                <span className="flex items-center gap-1.5 text-gray-200 font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#a78bfa]" />
                  Selected Idea
                </span>
                <span className="flex items-center gap-1.5 text-gray-400">
                  <span className="w-3 border-t-2 border-dashed border-gray-400" />
                  Portfolio Avg
                </span>
              </div>

              <div className="space-y-2.5">
                {vectors.map((v) => (
                  <div key={v.name}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-gray-400">{v.name}</span>
                      <span className="font-semibold text-white tabular-nums">
                        {v.value}%{' '}
                        <span className="text-gray-500 font-normal">(avg {v.avg}%)</span>
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#141414] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          v.value >= v.avg ? 'bg-[#7c3aed]' : 'bg-amber-400'
                        }`}
                        style={{ width: `${v.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="my-auto overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 text-[11px]">
                  <th className="py-2 text-left font-semibold uppercase tracking-wider">Vector</th>
                  <th className="py-2 text-right font-semibold uppercase tracking-wider">Selected</th>
                  <th className="py-2 text-right font-semibold uppercase tracking-wider">Portfolio Avg</th>
                  <th className="py-2 text-right font-semibold uppercase tracking-wider">Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 tabular-nums">
                {vectors.map((v) => {
                  const diff = v.value - v.avg;
                  return (
                    <tr key={v.name}>
                      <td className="py-2.5 font-medium text-gray-200">{v.name}</td>
                      <td className="py-2.5 text-right font-semibold text-white">{v.value}%</td>
                      <td className="py-2.5 text-right text-gray-400">{v.avg}%</td>
                      <td
                        className={`py-2.5 text-right font-semibold ${
                          diff >= 0 ? 'text-emerald-400' : 'text-amber-400'
                        }`}
                      >
                        {diff >= 0 ? `+${diff}%` : `${diff}%`}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Right 5 Cols: Score Trajectory + AI Next-Best-Action */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18, ease: 'easeOut' }}
        className="lg:col-span-5 flex flex-col gap-5"
      >
        <div className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[15px] font-semibold text-white tracking-tight">
                Score Trajectory
              </h3>
              <p className="text-[11px] text-gray-400">
                Across your last {chronological.length} validation{chronological.length === 1 ? '' : 's'}
              </p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#141414] border border-white/10 text-gray-200 tabular-nums">
              Avg {stats.avgScore}%
            </span>
          </div>

          <div className="rounded-xl bg-[#141414] border border-white/5 p-2.5 mb-3">
            <svg className="w-full h-28" viewBox="0 0 320 116" role="img" aria-label="Validation score trajectory">
              <defs>
                <linearGradient id="trajectoryGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="20" y1="26" x2="300" y2="26" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="20" y1="60" x2="300" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
              <line x1="20" y1="94" x2="300" y2="94" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />

              <path d={areaPath} fill="url(#trajectoryGrad)" />
              <path d={linePath} fill="none" stroke="#a78bfa" strokeWidth="2.2" strokeLinecap="round" />

              {chartPoints.map((pt) => (
                <g key={pt.id}>
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#0a0a0a" stroke="#a78bfa" strokeWidth="2" />
                  <text x={pt.x} y={Math.max(12, pt.y - 9)} textAnchor="middle" fill="#e5e7eb" fontSize="9.5" fontWeight="600">
                    {pt.score}%
                  </text>
                  <text x={pt.x} y="112" textAnchor="middle" fill="#6b7280" fontSize="8.5">
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] tabular-nums">
            <div className="p-2.5 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-between gap-1.5">
              <span className="text-gray-400 truncate">Canvases</span>
              <span className="font-semibold text-white whitespace-nowrap">{stats.canvases}/{stats.totalIdeas} ({canvasPct}%)</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#141414] border border-white/5 flex items-center justify-between gap-1.5">
              <span className="text-gray-400 truncate">Competitors</span>
              <span className="font-semibold text-white whitespace-nowrap">{stats.competitorAnalyses}/{stats.totalIdeas} ({compPct}%)</span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.16),rgba(10,10,10,0.96)_65%)] border border-[#7c3aed]/30 p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#7c3aed]/20 text-[#a78bfa] border border-[#7c3aed]/30">
              <Sparkles className="w-3 h-3" />
              <span>AI Next-Best-Action</span>
            </div>

            {stats.recommendedAction ? (
              <>
                <h3 className="text-[15px] font-semibold text-white tracking-tight">
                  {stats.recommendedAction.label}
                </h3>
                <p className="text-[12px] text-gray-300 leading-relaxed line-clamp-2">
                  &ldquo;{stats.recommendedAction.idea.ideaText}&rdquo; scored{' '}
                  <span className="text-white font-semibold tabular-nums">
                    {getIdeaScores(stats.recommendedAction.idea).overall}%
                  </span>{' '}
                  and is missing this deliverable.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-[15px] font-semibold text-white tracking-tight flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>All Portfolio Assets Complete</span>
                </h3>
                <p className="text-[12px] text-gray-300 leading-relaxed">
                  Every validated idea has its Pitch Deck, Lean Canvas, Competitor SWOT, and Arena practice ready.
                </p>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {stats.recommendedAction ? (
              <button
                type="button"
                onClick={() => navigate(stats.recommendedAction!.route)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-[12px] font-semibold transition-colors cursor-pointer"
              >
                <span>{stats.recommendedAction.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/submit-idea')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-[12px] font-semibold transition-colors cursor-pointer"
              >
                <span>Validate Next Concept</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate(`/idea/${focusIdea._id}`)}
              className="px-3 py-2 rounded-xl bg-[#141414] hover:bg-white/10 border border-white/10 text-[12px] font-medium text-gray-200 transition-colors cursor-pointer"
            >
              Open Report
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default PortfolioIntelligence;
