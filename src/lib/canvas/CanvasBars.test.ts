import { describe, expect, it, vi } from 'vitest';
import { drawBar } from './CanvasBars';

function fakeContext() {
  return {
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    roundRect: vi.fn(),
    fill: vi.fn(),
  };
}

describe('drawBar', () => {
  it('draws a plain rectangle when the radius is 0', () => {
    const ctx = fakeContext();
    drawBar(ctx as never, 0, 100, 10, -50, 0);
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 100, 10, -50);
    expect(ctx.roundRect).not.toHaveBeenCalled();
  });

  it('rounds corners and clamps the radius to half the bar width', () => {
    const ctx = fakeContext();
    drawBar(ctx as never, 0, 100, 10, -50, 20);
    expect(ctx.roundRect).toHaveBeenCalledWith(0, 100, 10, -50, 5);
    expect(ctx.fill).toHaveBeenCalled();
  });

  it('clamps the radius to half the bar height for short bars', () => {
    const ctx = fakeContext();
    drawBar(ctx as never, 0, 100, 40, -6, 20);
    expect(ctx.roundRect).toHaveBeenCalledWith(0, 100, 40, -6, 3);
  });
});
