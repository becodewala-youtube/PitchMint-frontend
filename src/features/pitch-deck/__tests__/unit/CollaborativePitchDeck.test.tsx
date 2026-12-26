import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, waitFor, fireEvent, act } from '@testing-library/react';
import CollaborativePitchDeck from '@/features/pitch-deck/pages/CollaborativePitchDeck';
import { renderWithProviders } from '../../../../../tests/setup/test-utils';
import api from '@/shared/lib/api';

vi.mock('@/shared/lib/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

class MockWebSocket {
  static OPEN = 1;
  static CONNECTING = 0;
  static instances: MockWebSocket[] = [];
  readyState = MockWebSocket.CONNECTING;
  url: string;
  send = vi.fn();
  close = vi.fn();
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;

  constructor(url: string) {
    this.url = url;
    MockWebSocket.instances.push(this);
  }
}

describe('CollaborativePitchDeck', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    MockWebSocket.instances = [];
    vi.stubGlobal('WebSocket', MockWebSocket);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const ideaResponse = {
    data: {
      pitchDeckContent: {
        problem: 'Founders struggle to iterate decks.',
        solution: 'Live collaborative slides.',
      },
      collaborativeData: {
        comments: [
          {
            id: 'c1',
            userId: 'u1',
            userName: null,
            text: 'Needs sharper metrics',
            slideIndex: 0,
            position: { x: 10, y: 10 },
            createdAt: '2026-01-01',
          },
        ],
        talkingPoints: [],
      },
    },
  };

  it('derives WebSocket URL from API_URL, handles null userName, and does not refetch on slide switch', async () => {
    vi.mocked(api.get).mockResolvedValue(ideaResponse);

    renderWithProviders(<CollaborativePitchDeck />, {
      route: '/collaborative-pitch/deck-1',
      routePath: '/collaborative-pitch/:id',
    });

    await waitFor(() => {
      expect(screen.getByText('Founders struggle to iterate decks.')).toBeInTheDocument();
    });

    expect(MockWebSocket.instances).toHaveLength(1);
    expect(MockWebSocket.instances[0].url).not.toContain('undefined');
    expect(MockWebSocket.instances[0].url).toMatch(/^wss?:\/\/.+\/collaborate\/deck-1$/);
    expect(screen.getAllByText('?').length).toBeGreaterThan(0);

    expect(api.get).toHaveBeenCalledTimes(1);
    const slide2Button = screen.getByText('Solution');
    fireEvent.click(slide2Button);
    await waitFor(() => {
      expect(screen.getByText('Live collaborative slides.')).toBeInTheDocument();
    });
    expect(api.get).toHaveBeenCalledTimes(1);
  });

  it('ignores malformed WebSocket messages and keeps edit mode open on save failure', async () => {
    vi.mocked(api.get).mockResolvedValue(ideaResponse);
    vi.mocked(api.put).mockRejectedValueOnce(new Error('Save failed'));

    renderWithProviders(<CollaborativePitchDeck />, {
      route: '/collaborative-pitch/deck-1',
      routePath: '/collaborative-pitch/:id',
    });

    await waitFor(() => {
      expect(screen.getByText('Founders struggle to iterate decks.')).toBeInTheDocument();
    });

    const ws = MockWebSocket.instances[0];
    act(() => {
      ws.onmessage?.({ data: '{not-json' });
      ws.onmessage?.({
        data: JSON.stringify({
          type: 'collaborator_joined',
          collaborator: { userId: 'u2', userName: 'Alex', isOnline: true },
        }),
      });
      ws.onmessage?.({
        data: JSON.stringify({
          type: 'collaborator_joined',
          collaborator: { userId: 'u2', userName: 'Alex', isOnline: true },
        }),
      });
    });

    expect(screen.getByText('1 collaborator online')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Founders struggle to iterate decks.'));
    const textarea = screen.getByDisplayValue('Founders struggle to iterate decks.');
    fireEvent.change(textarea, { target: { value: 'Updated problem statement' } });

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /save/i }));
    });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/save failed/i);
    });
    expect(screen.getByDisplayValue('Updated problem statement')).toBeInTheDocument();
    expect(ws.send).not.toHaveBeenCalled();
  });

  it('toggles comments panel visibility and shows retry UI on load error', async () => {
    vi.mocked(api.get).mockRejectedValueOnce(new Error('Network down'));

    renderWithProviders(<CollaborativePitchDeck />, {
      route: '/collaborative-pitch/deck-err',
      routePath: '/collaborative-pitch/:id',
    });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/network down/i);
    });
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();

    vi.mocked(api.get).mockResolvedValueOnce(ideaResponse);
    fireEvent.click(screen.getByRole('button', { name: /retry/i }));
    await waitFor(() => {
      expect(screen.getByText('Founders struggle to iterate decks.')).toBeInTheDocument();
    });

    const toggleBtn = screen.getByRole('button', { name: /comments \(1\)/i });
    expect(screen.getAllByText('Needs sharper metrics').length).toBeGreaterThan(0);
    fireEvent.click(toggleBtn);
    expect(screen.queryByText('Needs sharper metrics')).not.toBeInTheDocument();
  });
});
