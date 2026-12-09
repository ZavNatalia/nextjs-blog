import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import CodeBlock from './CodeBlock';

const writeText = vi.fn();

vi.mock('next-themes', () => ({
    useTheme: () => ({ resolvedTheme: 'dark' }),
}));

beforeEach(() => {
    writeText.mockReset();
    Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText },
    });
});

describe('CodeBlock', () => {
    it('shows the code and copies it on click', async () => {
        const { container } = render(
            <CodeBlock
                code={'pnpm audit\n'}
                language="bash"
                copyLabel="Copy code"
            />,
        );

        expect(container.textContent).toContain('pnpm audit');

        await userEvent.click(
            screen.getByRole('button', { name: 'Copy code' }),
        );

        expect(writeText).toHaveBeenCalledWith('pnpm audit\n');
    });

    it('keeps the block when copying is unavailable', async () => {
        writeText.mockRejectedValue(new Error('denied'));
        const consoleError = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {});

        const { container } = render(
            <CodeBlock code={'a = 1\n'} language="js" copyLabel="Copy code" />,
        );

        await userEvent.click(
            screen.getByRole('button', { name: 'Copy code' }),
        );

        expect(consoleError).toHaveBeenCalled();
        expect(container.textContent).toContain('a = 1');
    });
});
