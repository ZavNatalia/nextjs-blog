import { getNewsHeadings } from './news-headings';

describe('getNewsHeadings', () => {
    it('skips other heading levels and keeps the order of the headings', () => {
        expect(
            getNewsHeadings(
                '# Title\n\n## First\n\ntext\n\n### Nested\n\n## Second ###\n',
                'news',
            ),
        ).toEqual([
            { text: 'First', id: 'news--first' },
            { text: 'Second', id: 'news--second' },
        ]);
    });

    it('builds anchors from Cyrillic headings and drops punctuation', () => {
        expect(
            getNewsHeadings(
                '## 1. Next.js 16.4 + 16.5: Безопасность, Go и Turbopack\n',
                'news-december',
            ),
        ).toEqual([
            {
                text: '1. Next.js 16.4 + 16.5: Безопасность, Go и Turbopack',
                id: 'news-december--1-nextjs-164-165-безопасность-go-и-turbopack',
            },
        ]);
    });

    it('gives repeated headings distinct anchors', () => {
        expect(
            getNewsHeadings('## Итоги\n\n## Итоги\n\n## Итоги\n', 'news').map(
                ({ id }) => id,
            ),
        ).toEqual(['news--итоги', 'news--итоги-2', 'news--итоги-3']);
    });

    it('returns nothing for content without second-level headings', () => {
        expect(getNewsHeadings('### Only\n', 'news')).toEqual([]);
    });
});
