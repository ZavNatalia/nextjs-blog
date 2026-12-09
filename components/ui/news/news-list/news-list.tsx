import Image from 'next/image';
import React from 'react';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { createCodeBlockPre } from '@/components/ui/code-block-pre';
import NewsItemHeader from '@/components/ui/news/news-list/news-item-header';
import NewsTableOfContents from '@/components/ui/news/news-list/news-table-of-contents';
import { getDictionary } from '@/get-dictionary';
import { Locale } from '@/i18n-config';
import { INews } from '@/lib/news';
import { getNewsHeadings } from '@/lib/news-headings';

export default function NewsList({
    newsList,
    lang,
}: {
    newsList: INews[];
    lang: Locale;
}) {
    if (!newsList) {
        return;
    }

    const NewsItem = ({
        newsItem,
        lang,
    }: {
        newsItem: INews;
        lang: Locale;
    }) => {
        const { title, date, slug, image, content } = newsItem;
        const copyLabel = getDictionary(lang)['posts-page'].copyCode;
        const imagePath = `/images/news/${slug}/${image}`;
        const headings = getNewsHeadings(content ?? '', slug);
        const headingIds = new Map(headings.map(({ text, id }) => [text, id]));

        const customRenderers: Components = {
            img({ src, alt }: { src?: string | Blob; alt?: string }) {
                if (!src) return null;

                return (
                    <Image
                        src={`/images/news/${slug}/${src}`}
                        alt={alt || 'News Image'}
                        width={500}
                        height={500}
                        sizes="(max-width: 869px) 100vw, 500px"
                        className="mx-auto rounded-xl object-contain"
                    />
                );
            },
            a({ href, children }) {
                const isExternal = href?.startsWith('http');
                const ariaLabel = React.Children.toArray(children)
                    .filter((child) => typeof child === 'string')
                    .join(' ')
                    .trim();
                return (
                    <a
                        aria-label={ariaLabel || undefined}
                        href={href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                    >
                        {children}
                    </a>
                );
            },
            h2({ node, children }) {
                const text = node?.children
                    .map((child) => ('value' in child ? child.value : ''))
                    .join('');
                const id =
                    text === undefined ? undefined : headingIds.get(text);

                return (
                    <h2
                        id={id}
                        tabIndex={id ? -1 : undefined}
                        className="scroll-mt-4 md:scroll-mt-24"
                    >
                        {children}
                    </h2>
                );
            },
            pre: createCodeBlockPre(copyLabel),
            table(props) {
                return (
                    <table
                        className="w-full border-collapse border border-border-500"
                        {...props}
                    />
                );
            },
            thead(props) {
                return (
                    <thead className="bg-background-tertiary/40" {...props} />
                );
            },
            th(props) {
                return (
                    <th
                        className="border border-border-500 px-4 py-2 text-left font-semibold"
                        {...props}
                    />
                );
            },
            td(props) {
                return (
                    <td
                        className="border border-border-500 bg-primary px-4 py-2"
                        {...props}
                    />
                );
            },
        };

        return (
            <li>
                <NewsItemHeader
                    title={title}
                    date={date}
                    imagePath={imagePath}
                    lang={lang}
                />
                <div className="markdown-content prose-sm lg:prose-lg dark:prose-invert">
                    {headings.length > 1 && (
                        <NewsTableOfContents headings={headings} lang={lang} />
                    )}
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={customRenderers}
                    >
                        {content}
                    </ReactMarkdown>
                </div>
            </li>
        );
    };

    return (
        <ul>
            {newsList.map((item) => (
                <NewsItem newsItem={item} key={item.slug} lang={lang} />
            ))}
        </ul>
    );
}
