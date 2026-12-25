import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Trend from './Trend';

describe('Trend', () => {
  // A table ignores height: 1px, so the hiding box must be a wrapper around it.
  it('hides the table inside a wrapper', () => {
    const html = renderToStaticMarkup(<Trend perDay={[{ day: '2026-12-25', all: 1, interested: 0 }]} />);
    expect(html).toContain('<div class="an-hidden"><table>');
  });
});
