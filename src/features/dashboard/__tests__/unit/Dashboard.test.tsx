import { screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Dashboard from '@/features/dashboard/pages/Dashboard';
import { renderWithProviders } from '../../../../../tests/setup/test-utils';

vi.mock('@/shared/lib/api', () => ({
  default: {
    get: vi.fn().mockResolvedValue({ data: [] }),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('Dashboard component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const mockPreloadedState = {
    auth: {
      user: {
        _id: 'user-123',
        name: 'Alex Founder',
        email: 'alex@founder.io',
        credits: 15,
        isPremium: false,
      },
      token: 'jwt-token',
      isAuthenticated: true,
      loading: false,
      error: null,
    },
    idea: {
      ideas: [
        {
          _id: 'idea-1',
          ideaText: 'SaaS Customer Retention Platform',
          overallScore: 84,
          marketDemandScore: 90,
          competitionScore: 80,
          monetizationFeasibilityScore: 85,
          createdAt: '2026-03-01T10:00:00.000Z',
          pitchDeckContent: { problem: 'Churn' },
          analysis: {
            marketDemand: { score: 90, text: 'Strong' },
            competition: { score: 80, text: 'Medium' },
            monetization: { score: 85, text: 'High' },
            overall: { score: 84, text: 'Great' },
          },
        },
        {
          _id: 'idea-2',
          ideaText: 'AI Logistics Freight Optimizer',
          overallScore: 74,
          marketDemandScore: 78,
          competitionScore: 70,
          monetizationFeasibilityScore: 74,
          createdAt: '2026-03-02T10:00:00.000Z',
          analysis: {
            marketDemand: { score: 78, text: 'Good' },
            competition: { score: 70, text: 'Medium' },
            monetization: { score: 74, text: 'Good' },
            overall: { score: 74, text: 'Promising' },
          },
        },
      ],
      currentIdea: null,
      loading: false,
      error: null,
      creditError: null,
    },
    history: {
      history: [
        {
          _id: 'hist-1',
          userId: 'user-123',
          serviceType: 'idea_validation' as const,
          title: 'Validated SaaS Customer Retention Platform',
          description: 'Validation run',
          creditsUsed: 1,
          createdAt: '2026-03-01T10:00:00.000Z',
          __v: 0,
          data: {
            score: 84,
            strengths: [],
            weaknesses: [],
            feedback: '',
            marketPotential: '',
            technicalFeasibility: '',
            monetizationStrategy: '',
          },
        },
      ],
      loading: false,
      error: null,
      fetchedOnce: true,
    },
  };

  it('renders welcome greeting and stats cards', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    expect(screen.getByText(/Welcome back/i)).toBeInTheDocument();
    expect(screen.getByText(/Alex Founder/i)).toBeInTheDocument();
    expect(screen.getByText('Total Ideas')).toBeInTheDocument();
    expect(screen.getByText('Pitch Decks')).toBeInTheDocument();
    expect(screen.getByText('Average Score')).toBeInTheDocument();
  });

  it('renders quick action cards for navigation', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    expect(screen.getByText('Submit New Idea')).toBeInTheDocument();
    expect(screen.getByText('View Saved Ideas')).toBeInTheDocument();
    expect(screen.getByText('Validate New Idea')).toBeInTheDocument();
  });

  it('renders recent ideas section with idea title and score', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    expect(screen.getByText('Recent Ideas')).toBeInTheDocument();
    expect(screen.getByText('SaaS Customer Retention Platform')).toBeInTheDocument();
    expect(screen.getAllByText('84%').length).toBeGreaterThanOrEqual(1);
  });

  it('toggles Portfolio Intelligence between Radar and Breakdown table', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    expect(screen.getByRole('img', { name: /radar chart/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Breakdown/i }));
    expect(screen.getByText('Portfolio Avg')).toBeInTheDocument();
    expect(screen.getByText('Delta')).toBeInTheDocument();
  });

  it('filters Recent Ideas and opens the Idea Quick Inspector drawer on row click', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    fireEvent.click(screen.getByRole('button', { name: '80%+' }));
    expect(screen.getByText('SaaS Customer Retention Platform')).toBeInTheDocument();
    expect(screen.queryByText('AI Logistics Freight Optimizer')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('SaaS Customer Retention Platform'));
    expect(screen.getByRole('dialog', { name: /Idea quick inspector/i })).toBeInTheDocument();
    expect(screen.getByText('Open Full Validation Report')).toBeInTheDocument();
  });

  it('opens UpgradeModal when non-premium user clicks Investor Directory', () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    fireEvent.click(screen.getByText('Investor Directory'));
    expect(screen.getByText('Upgrade to Premium')).toBeInTheDocument();
  });

  it('opens and closes Command Palette via Search button', async () => {
    renderWithProviders(<Dashboard />, {
      preloadedState: mockPreloadedState as any,
    });

    fireEvent.click(screen.getByText(/Search tools or ideas/i));
    expect(screen.getByRole('dialog', { name: /Quick command palette/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'ESC' }));
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /Quick command palette/i })).not.toBeInTheDocument();
    });
  });
});
