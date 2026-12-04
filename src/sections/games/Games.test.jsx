import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import Games from './Games';

vi.mock('react-awesome-reveal', () => {
    const Reveal = ({ children }) => children;
    return { Reveal };
});

test('shows the first game by default and switches to the selected game', async () => {
    render(<Games />);

    expect(await screen.findByRole('heading', { name: 'Dino Run' })).toBeInTheDocument();

    const escapeExtinctionOption = screen.getByRole('button', { name: 'Mostrar Escape Extinction' });
    fireEvent.click(escapeExtinctionOption);

    expect(screen.getByRole('heading', { name: 'Escape Extinction' })).toBeInTheDocument();
    expect(escapeExtinctionOption).toHaveAttribute('aria-pressed', 'true');
});
