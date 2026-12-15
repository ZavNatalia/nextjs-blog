import 'server-only';

export interface NewsHeading {
    text: string;
    id: string;
}

function toAnchor(text: string) {
    return text
        .trim()
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s-]/gu, '')
        .replace(/\s+/g, '-');
}

/**
 * Collects second-level headings of a news article and assigns each an
 * anchor that is unique on the page.
 *
 * SHORTCUT: заголовки обрабатываются как простой текст; предел: разметка
 * внутри `##` (ссылки, код) попадёт в содержание и в якорь как есть;
 * апгрейд: когда появится новость с форматированием в заголовке — брать
 * заголовки из синтаксического дерева через unified.
 */
export function getNewsHeadings(content: string, slug: string): NewsHeading[] {
    const usedIds = new Map<string, number>();

    return [...content.matchAll(/^##\s+(.+?)\s*#*\s*$/gm)].map(([, text]) => {
        const base = `${slug}--${toAnchor(text)}`;
        const count = usedIds.get(base) ?? 0;
        usedIds.set(base, count + 1);
        return { text, id: count ? `${base}-${count + 1}` : base };
    });
}
