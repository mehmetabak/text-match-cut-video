import test from 'node:test';
import assert from 'node:assert/strict';
import { drawTypewriterBackground } from '../src/renderer/effects.js';

function createContext() {
  const fills = [];
  return {
    fills,
    createLinearGradient(...coordinates) {
      return {
        coordinates,
        stops: [],
        addColorStop(offset, color) {
          this.stops.push({ offset, color });
        }
      };
    },
    fillRect(...dimensions) {
      fills.push({ fillStyle: this.fillStyle, dimensions });
    }
  };
}

test('draws each supported typewriter background with its own gradient', () => {
  const styles = ['ocean', 'violet', 'ember', 'forest'];
  const rendered = styles.map(style => {
    const context = createContext();
    drawTypewriterBackground(context, 640, 360, style);
    return context.fills[0];
  });

  assert.equal(new Set(rendered.map(({ fillStyle }) => fillStyle.stops[1].color)).size, styles.length);
  for (const { fillStyle, dimensions } of rendered) {
    assert.equal(fillStyle.stops.length, 3);
    assert.deepEqual(dimensions, [0, 0, 640, 360]);
  }
});

test('preserves the original midnight background and falls back for unknown styles', () => {
  for (const style of ['midnight', 'unknown']) {
    const context = createContext();
    drawTypewriterBackground(context, 320, 180, style);
    assert.equal(context.fills[0].fillStyle, '#0F1015');
  }
});
