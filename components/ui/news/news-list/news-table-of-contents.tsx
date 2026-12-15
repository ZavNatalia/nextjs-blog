import { getDictionary } from '@/get-dictionary';
import { Locale } from '@/i18n-config';
import { NewsHeading } from '@/lib/news-headings';

export default function NewsTableOfContents({
    headings,
    lang,
}: {
    headings: NewsHeading[];
    lang: Locale;
}) {
    return (
        <nav aria-label={getDictionary(lang).common.tableOfContents}>
            <ul className="ml-0 list-none">
                {headings.map(({ text, id }) => (
                    <li key={id}>
                        <a href={`#${id}`}>{text}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
