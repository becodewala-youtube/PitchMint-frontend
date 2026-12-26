import { screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Landing from '@/features/landing/pages/Landing';
import { renderWithProviders } from '../../../../../tests/setup/test-utils';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Landing page component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders hero headline and primary signup CTA', () => {
    renderWithProviders(<Landing />);

    expect(
      screen.getByRole('heading', { name: /Only platform you need to rock/i })
    ).toBeInTheDocument();

    const getStartedButtons = screen.getAllByRole('button', { name: /Get Started/i });
    expect(getStartedButtons.length).toBeGreaterThanOrEqual(1);
    fireEvent.click(getStartedButtons[0]);
    expect(mockNavigate).toHaveBeenCalledWith('/signup');
  });

  it('toggles FAQ accordion answers on click', () => {
    renderWithProviders(<Landing />);

    const question = screen.getByRole('button', { name: /What is PitchMint\?/i });
    expect(screen.queryByText(/cross-references your idea/i)).not.toBeInTheDocument();

    fireEvent.click(question);
    expect(screen.getByText(/cross-references your idea/i)).toBeInTheDocument();
  });

  it('redirects authenticated users to /dashboard', () => {
    renderWithProviders(<Landing />, {
      preloadedState: {
        auth: {
          loading: false,
          user: { _id: 'u1', name: 'Founder', email: 'f@example.com', credits: 5, isPremium: false },
          token: 'valid-token',
          isAuthenticated: true,
          error: null,
        },
      },
    });

    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });
});
