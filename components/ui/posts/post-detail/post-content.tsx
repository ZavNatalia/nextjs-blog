import Image from 'next/image';
import React from 'react';
import ReactMarkdown, { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { createCodeBlockPre } from '@/components/ui/code-block-pre';
import { IPost } from '@/components/ui/posts/post-card/post-card';
import PostHeader from '@/components/ui/posts/post-detail/post-header';
import { getDictionary } from '@/get-dictionary';

export default function PostContent({
    post,
    dictionary,
}: {
    post: IPost;
    dictionary: Awaited<ReturnType<typeof getDictionary>>['posts-page'];
}) {
    const { title, date, slug, content, readingTime } = post;
    const customRenderers: Components = {
        img({ src, alt }: { src?: string | Blob; alt?: string }) {
            if (!src) return null;

            return (
                <Image
                    src={`/images/posts/${slug}/${src}`}
                    alt={alt || 'Post Image'}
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
        pre: createCodeBlockPre(dictionary.copyCode),
        table(props) {
            return (
                <table
                    className="w-full border-collapse border border-border-500"
                    {...props}
                />
            );
        },
        thead(props) {
            return <thead className="bg-background-tertiary/40" {...props} />;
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
        <article className="mx-auto w-full rounded-2xl p-3 md:p-4 lg:max-w-7xl lg:p-8">
            <PostHeader
                title={title}
                date={date}
                readingTime={readingTime}
                readingTimeLabel={dictionary.minRead}
            />
            <div className="markdown-content prose-base lg:prose-lg dark:prose-invert">
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={customRenderers}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </article>
    );
}
