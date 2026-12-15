import { Components } from 'react-markdown';

import CodeBlock from '@/components/ui/CodeBlock';

/**
 * Builds a renderer for fenced code blocks that shows the code with
 * syntax highlighting and a copy button.
 */
export function createCodeBlockPre(copyLabel: string): Components['pre'] {
    return function pre({ node, children }) {
        const codeNode = node?.children[0];

        if (codeNode?.type !== 'element' || codeNode.tagName !== 'code') {
            return <pre>{children}</pre>;
        }

        const code = codeNode.children
            .map((child) => (child.type === 'text' ? child.value : ''))
            .join('');
        const languageClass = codeNode.properties?.className?.find(
            (className) => String(className).startsWith('language-'),
        );

        return (
            <CodeBlock
                code={code}
                language={
                    languageClass
                        ? String(languageClass).slice('language-'.length)
                        : ''
                }
                copyLabel={copyLabel}
            />
        );
    };
}
