import { describe, it, expect } from 'vitest';
import type { Idea } from '@/features/ideas/store/ideaSlice';
import {
  computePortfolioStats,
  getIdeaDeliverables,
} from '@/features/dashboard/utils/dashboardMetrics';

function makeBaseIdea(overrides: Partial<Idea> = {}): Idea {
  return {
    _id: 'idea-base',
    ideaText: 'Launch AI compliance agency',
    marketDemandScore: 84,
    competitionScore: 65,
    monetizationFeasibilityScore: 80,
    overallScore: 76,
    createdAt: '2026-12-06T10:00:00.000Z',
    analysis: {
      marketDemand: { score: 84, text: 'Strong' },
      competition: { score: 65, text: 'Moderate' },
      monetization: { score: 80, text: 'Good' },
      overall: { score: 76, text: 'Promising' },
    },
    ...overrides,
  };
}

describe('getIdeaDeliverables', () => {
  it('treats Mongoose default empty subdocuments as ungenerated (0/4 ready)', () => {
    const freshIdeaWithMongooseDefaults = makeBaseIdea({
      pitchDeckContent: {},
      canvasContent: {},
      competitorAnalysis: { competitors: [] },
      pitchSimulation: { questions: [] },
    });

    expect(getIdeaDeliverables(freshIdeaWithMongooseDefaults)).toEqual({
      deck: false,
      canvas: false,
      competitors: false,
      arena: false,
      completedCount: 0,
    });
  });

  it('marks each deliverable true only when real content exists', () => {
    const populatedIdea = makeBaseIdea({
      pitchDeckContent: { problem: 'Manual compliance audits' },
      canvasContent: { problem: 'Slow workflows' },
      competitorAnalysis: {
        summary: 'Fragmented incumbents',
        competitors: [{ name: 'IncumbentCo' }],
      },
      pitchSimulation: {
        questions: [{ question: 'What is your CAC?' }],
      },
    });

    expect(getIdeaDeliverables(populatedIdea)).toEqual({
      deck: true,
      canvas: true,
      competitors: true,
      arena: true,
      completedCount: 4,
    });
  });

  it('handles partial SWOT (summary only or competitors array only)', () => {
    const summaryOnly = makeBaseIdea({
      competitorAnalysis: { summary: 'Competitive landscape overview', competitors: [] },
    });
    const listOnly = makeBaseIdea({
      competitorAnalysis: { competitors: [{ name: 'RivalApp' }] },
    });

    expect(getIdeaDeliverables(summaryOnly).competitors).toBe(true);
    expect(getIdeaDeliverables(listOnly).competitors).toBe(true);
  });

  it('computes zero deliverable counts in portfolio stats when only empty defaults exist', () => {
    const stats = computePortfolioStats([
      makeBaseIdea({
        competitorAnalysis: { competitors: [] },
        pitchSimulation: { questions: [] },
      }),
    ]);

    expect(stats.pitchDecks).toBe(0);
    expect(stats.canvases).toBe(0);
    expect(stats.competitorAnalyses).toBe(0);
    expect(stats.pitchSimulations).toBe(0);
    expect(stats.completedDeliverables).toBe(0);
  });
});
