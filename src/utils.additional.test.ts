
import { describe, it, expect } from 'vitest';
import { formatCurrency } from './utils';

describe('Additional tests', () => {
  it('hỗ trợ định dạng loại tiền tệ tùy chỉnh', () => {
    const result = formatCurrency(150000, 'USD');

    expect(result).toMatch(/USD|US\$|\$/);
  });
});
