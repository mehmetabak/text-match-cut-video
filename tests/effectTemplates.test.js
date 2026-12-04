import test from 'node:test';
import assert from 'node:assert/strict';
import { getEffectTemplate, getEffectTemplates } from '../src/utils/effectTemplates.js';

test('provides safe, effect-specific starter templates', () => {
  const template = getEffectTemplate('glitch-master', 'signal-break');

  assert.equal(template.settings.glitchIntensity, 0.8);
  assert.equal(template.settings.duration, 6);
  assert.equal(getEffectTemplates('unknown-effect').length, 0);
});

test('returns no template for an unknown template identifier', () => {
  assert.equal(getEffectTemplate('ken-burns', 'missing'), null);
});
