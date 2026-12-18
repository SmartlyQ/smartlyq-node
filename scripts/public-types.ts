/**
 * Keeps tests/public-types.json: every type name the SDK has ever exported from
 * src/generated/types.gen.ts (all of them are public through src/index.ts).
 *
 * Run by `npm run generate`. It only ADDS names, never removes them, so a name the
 * generator stops producing stays on the list and tests/public-types.test.ts fails:
 * a breaking change cannot be published as a silent patch release. To retire a name
 * on purpose, delete it from the list by hand in the same commit.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

export const GENERATED_TYPES = 'src/generated/types.gen.ts';
export const PUBLIC_TYPES_LIST = 'tests/public-types.json';

export function exportedNames(source: string): string[] {
  const names = new Set<string>();
  for (const m of source.matchAll(/^export (?:type|interface|const|enum) ([A-Za-z0-9_$]+)/gm)) {
    names.add(m[1]);
  }
  return [...names].sort();
}

function main(): void {
  const current = exportedNames(readFileSync(GENERATED_TYPES, 'utf8'));
  const known: string[] = existsSync(PUBLIC_TYPES_LIST)
    ? JSON.parse(readFileSync(PUBLIC_TYPES_LIST, 'utf8'))
    : [];
  const merged = [...new Set([...known, ...current])].sort();
  writeFileSync(PUBLIC_TYPES_LIST, JSON.stringify(merged, null, 2) + '\n');
  console.log(`public types: ${merged.length} listed (${merged.length - known.length} added)`);
}

if (process.argv[1]?.replace(/\\/g, '/').endsWith('scripts/public-types.ts')) main();
