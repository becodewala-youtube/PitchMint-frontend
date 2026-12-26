import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import NumberTicker from '@/shared/components/ui/NumberTicker';

describe('NumberTicker', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders target value and suffix immediately on initial mount', () => {
    render(<NumberTicker value={42} suffix="%" className="custom-cls" />);

    const el = screen.getByText('42%');
    expect(el).toBeInTheDocument();
    expect(el).toHaveClass('tabular-nums', 'custom-cls');
  });

  it('jumps immediately when prefers-reduced-motion is enabled', () => {
    const matchMediaSpy = vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { rerender } = render(<NumberTicker value={10} />);
    expect(screen.getByText('10')).toBeInTheDocument();

    rerender(<NumberTicker value={99} suffix="+" />);
    expect(screen.getByText('99+')).toBeInTheDocument();
    expect(matchMediaSpy).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
  });

  it('animates toward updated value via requestAnimationFrame', () => {
    let now = 0;
    const rafCallbacks: FrameRequestCallback[] = [];
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined);

    const { rerender } = render(<NumberTicker value={0} durationMs={100} />);
    rerender(<NumberTicker value={100} durationMs={100} />);

    act(() => {
      now = 100;
      const cb = rafCallbacks.shift();
      cb?.(100);
    });

    expect(screen.getByText('100')).toBeInTheDocument();
  });
});
