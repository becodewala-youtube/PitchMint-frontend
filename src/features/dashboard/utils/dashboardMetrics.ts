import type { Idea } from '@/features/ideas/store/ideaSlice';

export interface IdeaScoreVector {
  overall: number;
  marketDemand: number;
  competition: number;
  monetization: number;
}

export interface IdeaDeliverables {
  deck: boolean;
  canvas: boolean;
  competitors: boolean;
  arena: boolean;
  completedCount: number;
}

export interface RecommendedAction {
  idea: Idea;
  missingType: 'deck' | 'canvas' | 'competitors' | 'arena';
  label: string;
  route: string;
}

export function getIdeaScores(idea: Idea): IdeaScoreVector {
  const overall = idea.overallScore ?? idea.analysis?.overall?.score ?? 0;
  return {
    overall,
    marketDemand: idea.marketDemandScore ?? idea.analysis?.marketDemand?.score ?? overall,
    competition: idea.competitionScore ?? idea.analysis?.competition?.score ?? overall,
    monetization: idea.monetizationFeasibilityScore ?? idea.analysis?.monetization?.score ?? overall,
  };
}

function hasTextContent(record?: Record<string, unknown>): boolean {
  if (!record) return false;
  return Object.values(record).some(
    (value) => typeof value === 'string' && value.trim().length > 0
  );
}

/**
 * Checks whether each deliverable has real generated content rather than an
 * empty Mongoose default subdocument (e.g. `{ competitors: [] }` or `{ questions: [] }`).
 */
export function getIdeaDeliverables(idea: Idea): IdeaDeliverables {
  const deck = hasTextContent(idea.pitchDeckContent as Record<string, unknown> | undefined);
  const canvas = hasTextContent(idea.canvasContent as Record<string, unknown> | undefined);

  const compAnalysis = idea.competitorAnalysis as
    | { summary?: unknown; competitors?: unknown[] }
    | undefined;
  const compSummary =
    typeof compAnalysis?.summary === 'string' && compAnalysis.summary.trim().length > 0;
  const compItems =
    Array.isArray(compAnalysis?.competitors) && compAnalysis.competitors.length > 0;
  const competitors = Boolean(compSummary || compItems);

  const arena = Boolean(
    Array.isArray(idea.pitchSimulation?.questions) &&
      idea.pitchSimulation.questions.length > 0
  );

  const completedCount = [deck, canvas, competitors, arena].filter(Boolean).length;
  return { deck, canvas, competitors, arena, completedCount };
}

export function getScoreTone(score: number) {
  if (score >= 80) {
    return {
      pill: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      bar: 'bg-emerald-400',
      text: 'text-emerald-400',
    };
  }
  if (score >= 60) {
    return {
      pill: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      bar: 'bg-amber-400',
      text: 'text-amber-400',
    };
  }
  return {
    pill: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    bar: 'bg-rose-400',
    text: 'text-rose-400',
  };
}

export interface PortfolioStats {
  totalIdeas: number;
  pitchDecks: number;
  canvases: number;
  competitorAnalyses: number;
  pitchSimulations: number;
  avgScore: number;
  avgMarketDemand: number;
  avgCompetition: number;
  avgMonetization: number;
  topScore: number;
  completedDeliverables: number;
  maxDeliverables: number;
  recommendedAction: RecommendedAction | null;
}

export function computePortfolioStats(ideas: Idea[]): PortfolioStats {
  const totalIdeas = ideas.length;
  if (totalIdeas === 0) {
    return {
      totalIdeas: 0,
      pitchDecks: 0,
      canvases: 0,
      competitorAnalyses: 0,
      pitchSimulations: 0,
      avgScore: 0,
      avgMarketDemand: 0,
      avgCompetition: 0,
      avgMonetization: 0,
      topScore: 0,
      completedDeliverables: 0,
      maxDeliverables: 0,
      recommendedAction: null,
    };
  }

  let pitchDecks = 0;
  let canvases = 0;
  let competitorAnalyses = 0;
  let pitchSimulations = 0;
  let sumOverall = 0;
  let sumMarket = 0;
  let sumComp = 0;
  let sumMonetization = 0;
  let topScore = 0;

  for (const idea of ideas) {
    const scores = getIdeaScores(idea);
    const deliv = getIdeaDeliverables(idea);
    if (deliv.deck) pitchDecks += 1;
    if (deliv.canvas) canvases += 1;
    if (deliv.competitors) competitorAnalyses += 1;
    if (deliv.arena) pitchSimulations += 1;

    sumOverall += scores.overall;
    sumMarket += scores.marketDemand;
    sumComp += scores.competition;
    sumMonetization += scores.monetization;
    if (scores.overall > topScore) topScore = scores.overall;
  }

  const sortedByScore = [...ideas].sort((a, b) => getIdeaScores(b).overall - getIdeaScores(a).overall);
  let recommendedAction: RecommendedAction | null = null;

  for (const candidate of sortedByScore) {
    const d = getIdeaDeliverables(candidate);
    if (!d.deck) {
      recommendedAction = {
        idea: candidate,
        missingType: 'deck',
        label: 'Generate Pitch Deck',
        route: `/pitch-deck/${candidate._id}`,
      };
      break;
    }
    if (!d.canvas) {
      recommendedAction = {
        idea: candidate,
        missingType: 'canvas',
        label: 'Build Lean Canvas',
        route: `/canvas/${candidate._id}`,
      };
      break;
    }
    if (!d.competitors) {
      recommendedAction = {
        idea: candidate,
        missingType: 'competitors',
        label: 'Run Competitor SWOT',
        route: `/competitors/${candidate._id}`,
      };
      break;
    }
    if (!d.arena) {
      recommendedAction = {
        idea: candidate,
        missingType: 'arena',
        label: 'Rehearse Pitch Arena',
        route: `/pitch-simulator/${candidate._id}`,
      };
      break;
    }
  }

  return {
    totalIdeas,
    pitchDecks,
    canvases,
    competitorAnalyses,
    pitchSimulations,
    avgScore: Math.round(sumOverall / totalIdeas),
    avgMarketDemand: Math.round(sumMarket / totalIdeas),
    avgCompetition: Math.round(sumComp / totalIdeas),
    avgMonetization: Math.round(sumMonetization / totalIdeas),
    topScore,
    completedDeliverables: pitchDecks + canvases + competitorAnalyses + pitchSimulations,
    maxDeliverables: totalIdeas * 4,
    recommendedAction,
  };
}
