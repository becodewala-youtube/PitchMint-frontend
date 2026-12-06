import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShimmerButton from '@/shared/components/ui/ShimmerButton';

describe('ShimmerButton component', () => {
  it('renders children and handles click', () => {
    const onClick = vi.fn();
    render(<ShimmerButton onClick={onClick}>Validate New Idea</ShimmerButton>);

    const button = screen.getByRole('button', { name: 'Validate New Idea' });
    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('respects disabled state and custom shimmer props', () => {
    const onClick = vi.fn();
    render(
      <ShimmerButton disabled shimmerColor="#7c3aed" onClick={onClick}>
        Disabled Action
      </ShimmerButton>
    );

    const button = screen.getByRole('button', { name: 'Disabled Action' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
