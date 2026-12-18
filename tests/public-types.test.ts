import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { exportedNames, GENERATED_TYPES, PUBLIC_TYPES_LIST } from '../scripts/public-types';

// Every generated type is public (src/index.ts re-exports them all). A name that
// disappears breaks customers' code, so the bot must not publish it as a patch.
describe('public types', () => {
  it('still exports every type name the SDK has published', () => {
    const listed: string[] = JSON.parse(readFileSync(PUBLIC_TYPES_LIST, 'utf8'));
    const current = new Set(exportedNames(readFileSync(GENERATED_TYPES, 'utf8')));
    const missing = listed.filter((name) => !current.has(name));
    expect(
      missing,
      'These public types are gone. Restore them (or add aliases); remove a name from ' +
        'tests/public-types.json only if dropping it is a deliberate breaking release.',
    ).toEqual([]);
  });
});
