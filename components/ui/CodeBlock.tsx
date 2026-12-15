'use client';
import {
    ClipboardDocumentCheckIcon,
    DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import bash from 'react-syntax-highlighter/dist/cjs/languages/prism/bash';
import css from 'react-syntax-highlighter/dist/cjs/languages/prism/css';
import go from 'react-syntax-highlighter/dist/cjs/languages/prism/go';
import javascript from 'react-syntax-highlighter/dist/cjs/languages/prism/javascript';
import json from 'react-syntax-highlighter/dist/cjs/languages/prism/json';
import jsx from 'react-syntax-highlighter/dist/cjs/languages/prism/jsx';
import tsx from 'react-syntax-highlighter/dist/cjs/languages/prism/tsx';
import typescript from 'react-syntax-highlighter/dist/cjs/languages/prism/typescript';
import dracula from 'react-syntax-highlighter/dist/esm/styles/prism/dracula';
import oneLight from 'react-syntax-highlighter/dist/esm/styles/prism/one-light';

SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('js', javascript);
SyntaxHighlighter.registerLanguage('jsx', jsx);
SyntaxHighlighter.registerLanguage('typescript', typescript);
SyntaxHighlighter.registerLanguage('ts', typescript);
SyntaxHighlighter.registerLanguage('tsx', tsx);
SyntaxHighlighter.registerLanguage('css', css);
SyntaxHighlighter.registerLanguage('bash', bash);
SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('go', go);

export default function CodeBlock({
    code,
    language,
    copyLabel,
}: {
    code: string;
    language: string;
    copyLabel: string;
}) {
    const [isCopied, setIsCopied] = useState(false);
    const { resolvedTheme } = useTheme();

    useEffect(() => {
        if (isCopied) {
            const timer = setTimeout(() => {
                setIsCopied(false);
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [isCopied]);

    const copyCodeToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setIsCopied(true);
        } catch (err) {
            console.error('Failed to copy text: ', err);
        }
    };

    const codeStyle =
        !resolvedTheme || resolvedTheme === 'dark' ? dracula : oneLight;

    return (
        <div className="relative text-base md:text-lg">
            <button
                aria-label={copyLabel}
                className="button button-ghost button-xs absolute top-3 right-3"
                onClick={copyCodeToClipboard}
            >
                {isCopied ? (
                    <ClipboardDocumentCheckIcon className="h-6 w-6 cursor-default text-success-500" />
                ) : (
                    <DocumentDuplicateIcon className="h-6 w-6" />
                )}
            </button>
            <SyntaxHighlighter
                style={codeStyle}
                language={language}
                PreTag="div"
            >
                {code}
            </SyntaxHighlighter>
        </div>
    );
}
