import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import MobileApps from './MobileApps';

vi.mock('react-awesome-reveal', () => {
    const Reveal = ({ children }) => children;
    return { Reveal };
});

test('shows the first app by default and switches to the selected app', async () => {
    render(<MobileApps />);

    expect(await screen.findByRole('heading', { name: 'Safe Money' })).toBeInTheDocument();

    const progressOption = screen.getByRole('button', { name: 'Mostrar Progress' });
    fireEvent.click(progressOption);

    expect(screen.getByRole('heading', { name: 'Progress' })).toBeInTheDocument();
    expect(progressOption).toHaveAttribute('aria-pressed', 'true');
});
