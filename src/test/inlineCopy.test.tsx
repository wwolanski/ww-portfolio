import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { InlineCopy } from '../components/ui/InlineCopy';
import { withBasePath } from '../routing/basePath';

describe('withBasePath', () => {
  it('prefixes root-relative content links for a repository deployment', () => {
    expect(withBasePath('/pl/projects?caseStudy=mono-atlas', '/ww-portfolio/'))
      .toBe('/ww-portfolio/pl/projects?caseStudy=mono-atlas');
  });

  it('does not alter external, hash, or already-prefixed links', () => {
    expect(withBasePath('https://example.com', '/ww-portfolio/')).toBe('https://example.com');
    expect(withBasePath('#section', '/ww-portfolio/')).toBe('#section');
    expect(withBasePath('/ww-portfolio/pl/projects', '/ww-portfolio/')).toBe('/ww-portfolio/pl/projects');
  });
});

describe('InlineCopy', () => {
  it('renders emphasis, strong text, and inline code', () => {
    const { container } = render(<InlineCopy copy="A **bold**, *italic*, and `code`." />);

    expect(container.querySelector('strong')).toHaveTextContent('bold');
    expect(container.querySelector('strong')).toHaveClass('inline-copy__strong');
    expect(container.querySelector('em')).toHaveTextContent('italic');
    expect(container.querySelector('code')).toHaveTextContent('code');
    expect(container.textContent).toBe('A bold, italic, and code.');
  });

  it('supports nested emphasis', () => {
    const { container } = render(<InlineCopy copy="***bold italic***" />);

    expect(container.querySelector('strong > em')).toHaveTextContent('bold italic');
    expect(container.textContent).toBe('bold italic');
  });

  it('renders Markdown links with nested formatting and a decorative arrow', () => {
    const { container } = render(<InlineCopy copy="**[MonoAtlas](/pl/projects?caseStudy=mono-atlas)**" />);
    const link = container.querySelector<HTMLAnchorElement>('a.inline-copy__link');

    expect(link).toHaveAttribute('href', '/pl/projects?caseStudy=mono-atlas');
    expect(link).toHaveAccessibleName('MonoAtlas');
    expect(link?.parentElement).toHaveClass('inline-copy__strong');
    expect(link?.querySelector('.content-link__icon')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.content-link__icon')).toHaveLength(1);
    expect(container.textContent).toBe('MonoAtlas');
  });

  it('keeps links inside code, malformed links, and unsafe links as text', () => {
    const copy = '`[code](/path)` [open](/path [unsafe](javascript:alert(1))';
    const { container } = render(<InlineCopy copy={copy} />);

    expect(container.querySelector('code')).toHaveTextContent('[code](/path)');
    expect(container.querySelector('a')).not.toBeInTheDocument();
    expect(container.querySelectorAll('.content-link__icon')).toHaveLength(0);
    expect(container.textContent).toBe('[code](/path) [open](/path [unsafe](javascript:alert(1))');
  });

  it('renders every newline as a line break, including stacked newlines', () => {
    const { container } = render(<InlineCopy copy={'first\n\nthird'} />);

    expect(container.querySelectorAll('br')).toHaveLength(2);
    expect(container.textContent).toBe('firstthird');
  });

  it('normalizes Windows line endings', () => {
    const { container } = render(<InlineCopy copy={'first\r\nsecond'} />);

    expect(container.querySelectorAll('br')).toHaveLength(1);
    expect(container.textContent).toBe('firstsecond');
  });

  it('supports escaping formatting markers', () => {
    const copy = String.raw`\*literal\* \`code\` \\`;
    const { container } = render(<InlineCopy copy={copy} />);

    expect(container.querySelector('em')).not.toBeInTheDocument();
    expect(container.querySelector('code')).not.toBeInTheDocument();
    expect(container.textContent).toBe('*literal* `code` \\');
  });

  it('keeps unmatched markers as literal text', () => {
    const { container } = render(<InlineCopy copy="A **bold" />);

    expect(container.querySelector('strong')).not.toBeInTheDocument();
    expect(container.textContent).toBe('A **bold');
  });

  it('does not format content inside inline code', () => {
    const { container } = render(<InlineCopy copy="`**not bold** *not italic*`" />);

    expect(container.querySelector('strong')).not.toBeInTheDocument();
    expect(container.querySelector('em')).not.toBeInTheDocument();
    expect(container.querySelector('code')).toHaveTextContent('**not bold** *not italic*');
  });

  it('renders HTML-looking input as text', () => {
    const { container } = render(<InlineCopy copy={'<img src="x" onerror="alert(1)" />'} />);

    expect(container.querySelector('img')).not.toBeInTheDocument();
    expect(container.textContent).toBe('<img src="x" onerror="alert(1)" />');
  });
});
