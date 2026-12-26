import { createRef } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ShinyButton from '@/shared/components/ui/ShinyButton';

describe('ShinyButton', () => {
  it('renders children, defaults to type="button", and handles clicks', () => {
    const onClick = vi.fn();
    render(
      <ShinyButton onClick={onClick} className="extra-class">
        Launch
      </ShinyButton>
    );

    const button = screen.getByRole('button', { name: 'Launch' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('extra-class');

    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards ref and respects disabled state', () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(
      <ShinyButton ref={ref} disabled onClick={onClick}>
        Disabled
      </ShinyButton>
    );

    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Disabled' }));
    expect(onClick).not.toHaveBeenCalled();
  });
});
