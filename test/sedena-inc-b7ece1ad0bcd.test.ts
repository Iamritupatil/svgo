import { describe, expect, it } from 'vitest';
import { optimize } from '../lib/svgo.js';

describe('minifyStyles', () => {
  it('should handle malformed declarations in style attribute', () => {
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" style="fill:red;stroke"/></svg>';
    const result = optimize(svg);
    expect(result.data).toBe(
      '<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h10v10H0z" style="fill:red"/></svg>',
    );
  });
});
