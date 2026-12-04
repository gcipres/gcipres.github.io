import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import MobileApps from './MobileApps';
import { getMobileApps } from '../../services/mobile.service';

vi.mock('react-awesome-reveal', () => {
    const Reveal = ({ children }) => children;
    return { Reveal };
});

vi.mock('../../services/mobile.service', () => ({
    getMobileApps: vi.fn()
}));

beforeEach(() => {
    getMobileApps.mockResolvedValue([
        {
            id: 1,
            name: 'Safe Money',
            description: 'Track your money.',
            icon: '/safe-money.png',
            images: ['/screen-1.png', '/screen-2.png', '/screen-3.png', '/screen-4.png']
        },
        {
            id: 2,
            name: 'Progress',
            description: 'Track your projects.',
            icon: '/progress.png',
            images: []
        }
    ]);
});

afterEach(cleanup);

test('shows the first app by default and switches to the selected app', async () => {
    render(<MobileApps />);

    expect(await screen.findByRole('heading', { name: 'Safe Money' })).toBeInTheDocument();

    const progressOption = screen.getByRole('button', { name: 'Mostrar Progress' });
    fireEvent.click(progressOption);

    expect(screen.getByRole('heading', { name: 'Progress' })).toBeInTheDocument();
    expect(progressOption).toHaveAttribute('aria-pressed', 'true');
});

test('shows at most three screenshots and advances the carousel', async () => {
    render(<MobileApps />);

    expect(await screen.findByRole('button', { name: 'Ampliar Safe Money screenshot 1' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Ampliar Safe Money screenshot/ })).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: 'Siguiente imagen' }));

    expect(screen.getByRole('button', { name: 'Ampliar Safe Money screenshot 4' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Ampliar Safe Money screenshot/ })).toHaveLength(3);
});

test('opens a screenshot in a modal', async () => {
    render(<MobileApps />);

    fireEvent.click(await screen.findByRole('button', { name: 'Ampliar Safe Money screenshot 1' }));

    const modal = screen.getByRole('dialog');
    expect(within(modal).getByRole('img', { name: 'Safe Money screenshot 1' })).toBeInTheDocument();
});
