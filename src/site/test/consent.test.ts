import { describe, expect, test } from 'bun:test';
import { may_track } from '../lib/consent';

describe('advertising consent', () => {
    test('only the live site, and never against a browser opt-out', () => {
        expect(may_track('smoothieware.org', false)).toBe(true);
        expect(may_track('localhost', false)).toBe(false);
        expect(may_track('smoothieware.org', true)).toBe(false);
    });
});
