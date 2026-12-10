import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../App';
import { getLogs } from '../lib/logsLoader';

function resetBrowserState(path = '/', theme = 'light', lang = 'en') {
  window.history.pushState({}, '', path);
  localStorage.clear();
  localStorage.setItem('ernesto-log-theme', theme);
  localStorage.setItem('ernesto-log-lang', lang);
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('lang', lang);
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

describe('Ernesto.Log Portfolio, CV & Bitácora', () => {
  beforeEach(() => {
    resetBrowserState('/', 'light', 'en');
  });

  it('renders Cobalt Zine Light Mode by default and toggles to Nocturne Bento Dark Mode', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(
      screen.getByRole('heading', {
        name: /Field notes on enterprise AI, cloud migrations, and teams that ship\./i,
      })
    ).toBeInTheDocument();

    const themeBtn = screen.getByRole('button', { name: /Switch to Nocturne Dark mode/i });
    await user.click(themeBtn);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('ernesto-log-theme')).toBe('dark');
    expect(
      screen.getByRole('button', { name: /Switch to Cobalt Light mode/i })
    ).toBeInTheDocument();
  });

  it('switches languages across EN / ES / DE for UI, Career Log, and Markdown logs', async () => {
    const user = userEvent.setup();
    render(<App />);

    const langGroup = screen.getByRole('group', { name: 'Language' });
    await user.click(within(langGroup).getByRole('button', { name: 'es' }));

    expect(document.documentElement.getAttribute('lang')).toBe('es');
    expect(
      screen.getByRole('heading', {
        name: /Notas de campo sobre IA empresarial, migraciones cloud y equipos que sacan las cosas adelante\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Historias desde la trinchera/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Llevar flujos de IA agéntica a producción sin romper nada/i)
    ).toBeInTheDocument();

    await user.click(within(langGroup).getByRole('button', { name: 'de' }));
    expect(document.documentElement.getAttribute('lang')).toBe('de');
    expect(
      screen.getByRole('heading', {
        name: /Praxisberichte über Enterprise-KI, Cloud-Migrationen und Teams, die wirklich liefern\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Agentic-AI-Workflows sicher in Produktion bringen/i)
    ).toBeInTheDocument();
  });

  it('loads all 4 localized logs sorted from LOG #04 to LOG #01', () => {
    const enLogs = getLogs('en');
    expect(enLogs).toHaveLength(4);
    expect(enLogs.map((l) => l.slug)).toEqual([
      'agentic-ai',
      'aws-migration',
      'eqs-turnaround',
      'carnival-hub',
    ]);
    expect(enLogs.every((l) => l.isFallbackLocale === false)).toBe(true);
  });

  it('filters the 7 Career Log roles, switches Role Lens, and expands role bullets', async () => {
    const user = userEvent.setup();
    render(<App />);

    const careerSection = screen.getByRole('region', { name: /Career Log/i });
    expect(within(careerSection).getAllByRole('article')).toHaveLength(7);

    await user.click(within(careerSection).getByRole('button', { name: 'AI & Agents' }));
    expect(within(careerSection).getAllByRole('article')).toHaveLength(1);
    expect(within(careerSection).getByText('IT SubProduct Owner')).toBeInTheDocument();

    await user.click(within(careerSection).getByRole('button', { name: 'All (7)' }));
    expect(within(careerSection).getAllByRole('article')).toHaveLength(7);

    // Switch Role Lens to Leadership and verify PrintResume updates
    const lensGroup = within(careerSection).getByRole('group', { name: /Role lens/i });
    await user.click(within(lensGroup).getByRole('button', { name: 'Leadership' }));

    const printResume = screen.getByLabelText('Printable CV');
    expect(within(printResume).getByText(/Engineering Manager & Technical Product Delivery/i)).toBeInTheDocument();

    // Expand first role card bullets (6 expandable roles; ETECSA has no bullets on the CV)
    const expandButtons = within(careerSection).getAllByRole('button', {
      name: /Details & achievements/i,
    });
    expect(expandButtons).toHaveLength(6);
    await user.click(expandButtons[0]);
    expect(
      within(careerSection).getByText(/Led the phased migration of a large legacy monolith/i)
    ).toBeInTheDocument();
  });

  it('navigates to Article Reader and interacts with the Architecture Schematic', async () => {
    const user = userEvent.setup();
    render(<App />);

    const openLinks = screen.getAllByRole('link', { name: /Open full log/i });
    await user.click(openLinks[0]);

    expect(
      screen.getByRole('heading', {
        name: /Shipping Guarded Agentic AI Workflows Without Breaking Production/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('DELIVERY-POLICY.YAML')).toBeInTheDocument();

    // Default schematic stage 01
    expect(
      screen.getByRole('heading', { name: /Automated Development Workflows/i })
    ).toBeInTheDocument();

    // Click stage 05 HITL Checkpoint in interactive SVG schematic
    const hitlNode = screen.getByRole('button', { name: /Stage 05: HITL Checkpoint/i });
    await user.click(hitlNode);
    expect(
      screen.getByRole('heading', { name: /Human-in-the-Loop Verification/i })
    ).toBeInTheDocument();

    // Navigate via Continue Reading to LOG #03
    await user.click(screen.getByRole('link', { name: /Breaking Up a Legacy Monolith on AWS/i }));
    expect(screen.getByText('MIGRATION-CONTRACT.YAML')).toBeInTheDocument();
  });

  it('renders About Me with 14+ years metric, interactive 4-city route map, and Dark mode parity', async () => {
    const user = userEvent.setup();
    resetBrowserState('/about', 'dark', 'en');
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /From Havana to Munich: building teams and systems that hold up\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('14+')).toBeInTheDocument();

    const havanaPin = screen.getByRole('button', { name: /Havana, Cuba/i });
    await user.click(havanaPin);
    expect(
      screen.getByText(/Engineer’s Degree in Computer Science & Senior Software Engineer/i)
    ).toBeInTheDocument();
  });

  it('omits phone number across web chrome and PrintResume, and copies email', async () => {
    const user = userEvent.setup();
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: writeTextMock },
    });

    render(<App />);

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).queryByText(/\+49/)).not.toBeInTheDocument();

    const printResume = screen.getByLabelText('Printable CV');
    expect(within(printResume).queryByText(/\+49/)).not.toBeInTheDocument();

    const copyBtn = within(footer).getByRole('button', { name: /Copy email/i });
    await user.click(copyBtn);
    expect(writeTextMock).toHaveBeenCalledWith('ernestoulloa@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent(/Email copied: ernestoulloa@gmail.com/i);
  });

  it('updates Executive Perspective and Capabilities Matrix across Role Lens and locales', async () => {
    const user = userEvent.setup();
    render(<App />);

    const perspectiveSection = screen.getByRole('region', { name: /Where I focus/i });
    expect(
      within(perspectiveSection).getByRole('heading', {
        name: /Engineering Manager \| Technical Leadership, Cloud Architecture & Product Delivery/i,
      })
    ).toBeInTheDocument();

    const lensGroup = within(perspectiveSection).getByRole('group', {
      name: /Where I focus/i,
    });
    await user.click(within(lensGroup).getByRole('button', { name: 'Leadership' }));

    expect(
      within(perspectiveSection).getByRole('heading', {
        name: /Engineering Manager & Technical Product Delivery/i,
      })
    ).toBeInTheDocument();

    const toolboxSection = screen.getByRole('region', { name: /Toolbox/i });
    expect(
      within(toolboxSection).getByText(/Engineering Management & Mentorship/i)
    ).toBeInTheDocument();

    // Switch to German and verify localized Perspective & Capabilities headings
    const langGroup = screen.getByRole('group', { name: 'Language' });
    await user.click(within(langGroup).getByRole('button', { name: 'de' }));
    expect(screen.getByRole('heading', { name: /Mein Fokus/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Werkzeugkasten & Handwerk/i })).toBeInTheDocument();
  });
});
