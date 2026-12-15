import { render, screen, within } from '@testing-library/react';
import { vi } from 'vitest';

import { getLatestNews } from '@/lib/news';

import LatestNews from './latest-news';

vi.mock('@/lib/news', () => ({ getLatestNews: vi.fn() }));
vi.mock('next/script', () => ({ default: () => null }));
vi.mock('@/components/ui/BackToTopButton', () => ({ default: () => null }));

const content = [
    'Intro',
    '',
    '## 1. Next.js 16.5',
    '',
    'Text',
    '',
    '## 2. TypeScript 7',
    '',
    'Text',
].join('\n');

function mockNews(...items: { slug: string; content: string }[]) {
    vi.mocked(getLatestNews).mockResolvedValue(
        items.map((item) => ({
            ...item,
            title: item.slug,
            date: '2026-12-08',
            excerpt: '',
            isLatest: true,
        })),
    );
}

describe('LatestNews', () => {
    it('links each table of contents entry to its section heading', async () => {
        mockNews({ slug: 'news-december', content });

        render(await LatestNews({ lang: 'ru' }));

        const navigation = screen.getByRole('navigation', {
            name: 'Содержание',
        });
        const links = within(navigation).getAllByRole('link');
        const titles = ['1. Next.js 16.5', '2. TypeScript 7'];

        expect(links.map((link) => link.textContent)).toEqual(titles);
        expect(
            within(navigation).queryByRole('heading'),
        ).not.toBeInTheDocument();
        for (const [index, title] of titles.entries()) {
            const heading = screen.getByRole('heading', { name: title });
            expect(links[index]).toHaveAttribute('href', `#${heading.id}`);
            expect(heading).toHaveAttribute('tabindex', '-1');
        }
    });

    it('names the navigation in English for the English locale', async () => {
        mockNews({ slug: 'news-december', content });

        render(await LatestNews({ lang: 'en' }));

        expect(
            screen.getByRole('navigation', { name: 'Table of Contents' }),
        ).toBeInTheDocument();
        expect(screen.queryByText('Table of Contents')).not.toBeInTheDocument();
    });

    it('keeps section anchors unique across news on the page', async () => {
        mockNews(
            { slug: 'news-december', content },
            { slug: 'news-october', content },
        );

        render(await LatestNews({ lang: 'ru' }));

        const ids = screen
            .getAllByRole('heading', { name: '1. Next.js 16.5' })
            .map((heading) => heading.id);
        expect(new Set(ids).size).toBe(2);
    });

    it('renders a fenced code block with a copy button even without a language', async () => {
        mockNews({
            slug: 'news-december',
            content: '```ts\nconst a = 1;\n```\n\n```\npnpm audit\n```',
        });

        render(await LatestNews({ lang: 'ru' }));

        const buttons = screen.getAllByRole('button', {
            name: 'Копировать код',
        });
        expect(buttons).toHaveLength(2);
        expect(buttons[0].parentElement?.textContent).toContain('const a = 1;');
        expect(buttons[1].parentElement?.textContent).toContain('pnpm audit');
    });

    it('renders a markdown table as a table', async () => {
        mockNews({
            slug: 'news-december',
            content: '| Tool | Lang |\n| --- | --- |\n| Vite | Rust |',
        });

        render(await LatestNews({ lang: 'ru' }));

        const table = screen.getByRole('table');
        expect(within(table).getAllByRole('columnheader')).toHaveLength(2);
        expect(within(table).getAllByRole('cell')).toHaveLength(2);
        expect(table.textContent).toContain('Vite');
    });

    it('shows no table of contents for a single section', async () => {
        mockNews({ slug: 'news-december', content: '## Only section' });

        render(await LatestNews({ lang: 'ru' }));

        expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });
});
