import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { useDesktop } from '@/common/hooks/responsive/useDesktop';
import { useMobile } from '@/common/hooks/responsive/useMobile';

vi.mock('@/components/ui/chart', () => ({
  ChartContainer: (props: { className?: string; 'aria-label'?: string }) => <div aria-label={props['aria-label']} className={props.className} data-testid="activity-chart" />,
  ChartTooltip: () => null,
  ChartTooltipContent: () => null,
}));
vi.mock('@/features/auth/hooks/auth/useCurrentUser', () => ({
  useCurrentUser: () => ({ data: { email: 'learner@example.com' } }),
}));

import { DashboardOverviewPage } from './DashboardOverviewPage';

function setViewport(width: number, height: number) {
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: height });
  window.matchMedia = (query: string): MediaQueryList => {
    const matches = query.includes('max-width: 599px')
      ? width <= 599
      : query.includes('min-width: 600px') && query.includes('max-width: 839px')
        ? width >= 600 && width <= 839
        : query.includes('min-width: 840px') && query.includes('max-height: 479px')
          ? width >= 840 && height <= 479
          : query.includes('min-width: 1920px') && query.includes('min-height: 1080px')
            ? width >= 1920 && height >= 1080
            : query.includes('max-width: 767px')
              ? width <= 767
              : false;

    return {
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => true),
    };
  };
}

function ResponsiveProbe() {
  const mobile = useMobile();
  const desktop = useDesktop();
  return <output data-testid="responsive-mode">{`${mobile}/${desktop.medium}/${desktop.short}/${desktop.large}`}</output>;
}

function renderDashboard(width: number, height: number) {
  setViewport(width, height);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <DashboardOverviewPage />
        <ResponsiveProbe />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('dashboard overview', () => {
  afterEach(() => cleanup());

  it.each([
    { label: 'mobile', width: 390, height: 844, mode: 'true/false/false/false' },
    { label: 'desktop', width: 1440, height: 900, mode: 'false/false/false/false' },
    { label: 'large desktop', width: 1920, height: 1080, mode: 'false/false/false/true' },
  ])('renders overview and responsive hooks at $label sizes', ({ width, height, mode }) => {
    renderDashboard(width, height);

    expect(screen.getByRole('heading', { name: 'Обзор' })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'Профиль learner@example.com' }).length).toBeGreaterThan(0);
    expect(screen.getByTestId('activity-chart')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Открыть или свернуть меню' })).toBeTruthy();
    expect(screen.getByTestId('responsive-mode').textContent).toBe(mode);
  });

  it('closes the mobile sidebar after selecting a section', async () => {
    renderDashboard(390, 844);
    fireEvent.click(screen.getByRole('button', { name: 'Открыть или свернуть меню' }));
    expect(document.querySelector('[data-mobile="true"]')).toBeTruthy();

    fireEvent.click(screen.getByRole('link', { name: 'Мои темы' }));

    await waitFor(() => expect(document.querySelector('[data-mobile="true"]')).toBeNull());
  });

  it('uses the warm accent token for goal progress and the learning streak', () => {
    renderDashboard(1440, 900);

    const goalCard = screen.getByRole('heading', { name: 'Цель недели' }).closest('[data-slot="card"]');
    expect(goalCard?.querySelector('[data-slot="progress"]')?.className).toContain('bg-accent');
    const streakLabel = screen.getByText('Серия занятий');
    expect(streakLabel.closest('[data-slot="card"]')?.querySelector('.bg-accent.text-accent-foreground')).toBeTruthy();
  });

  it('shows profile details and confirms sign out from the profile popover', async () => {
    localStorage.setItem('fest_access_token', 'test-token');
    renderDashboard(1440, 900);

    const profileTriggers = screen.getAllByRole('button', { name: 'Профиль learner@example.com' });
    expect(profileTriggers).toHaveLength(2);
    expect(profileTriggers.every((trigger) => trigger.className.includes('cursor-pointer'))).toBe(true);
    fireEvent.click(screen.getByText('Ученик'));
    expect(screen.getByText('Профиль')).toBeTruthy();
    expect(screen.getAllByText('learner@example.com').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole('button', { name: 'Выйти из аккаунта' }));
    expect(screen.getByRole('alertdialog')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /^Выйти$/ }));

    await waitFor(() => expect(localStorage.getItem('fest_access_token')).toBeNull());
  });
});
