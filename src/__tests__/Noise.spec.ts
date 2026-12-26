/**
 * Noise tests
 */
import { describe, expect, it } from 'rstack/test';

import type { Noise } from '../types/Noise';

describe('Noise', () => {
  it('should define all expected noise types', () => {
    const expectedTypes: Noise[] = ['blue', 'brown', 'green', 'pink', 'red', 'violet', 'white'];

    // Test that all types are valid
    for (const type of expectedTypes) {
      const isValidType: boolean = [
        'blue',
        'brown',
        'green',
        'pink',
        'red',
        'violet',
        'white'
      ].includes(type);

      expect(isValidType).toBe(true);
    }
  });

  it('should be compatible with string literal types', () => {
    const blueNoise: Noise = 'blue';
    const whiteNoise: Noise = 'white';
    const pinkNoise: Noise = 'pink';

    expect(blueNoise).toBe('blue');
    expect(whiteNoise).toBe('white');
    expect(pinkNoise).toBe('pink');
  });
});
