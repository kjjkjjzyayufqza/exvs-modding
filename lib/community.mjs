// Page tags and live versions. The site, the content check, and the issue workflows all read this file.

export const games = /** @type {const} */ ([
  'EXVS',
  'FB',
  'MB',
  'MBON',
  'FORCE',
  'GVS',
  'EXVS2',
  'EXVS2XB',
  'EXVS2OB',
]);

export const levels = /** @type {const} */ (['beginner', 'intermediate', 'advanced']);

// Labels and order live in `tutorial-navigation.ts`.
export const categories = /** @type {const} */ ([
  'setup',
  'models',
  'tables',
  'materials',
  'motion',
  'scenes',
  'hud',
  'audio',
  'missions',
  'validation',
  'gvs',
  'mbon',
]);

// A GitHub login.
export const loginPattern = /^[A-Za-z\d](?:[A-Za-z\d]|-(?=[A-Za-z\d])){0,38}$/;

// Versions in operation. Add a new release here the day it goes live.
const liveVersions = [
  {
    name: 'Infinite Boost (IB)',
    patterns: [
      /infinite[\s_-]*boost/i,
      /インフィニット[\s・]*ブースト/,
      // `.ib` is a file extension, so a leading dot does not count.
      /(?<![A-Za-z0-9.])ib(?![A-Za-z0-9])/i,
      /(?:exvs\.?\s*2?|vs\.?\s*2)[\s._-]*ib(?![A-Za-z0-9])/i,
    ],
  },
];

/**
 * The first mention of a version in operation, or undefined.
 * @param {string} text
 */
export function findLiveVersion(text) {
  const lines = text.normalize('NFKC').split('\n');
  for (const [i, line] of lines.entries()) {
    for (const { name, patterns } of liveVersions) {
      if (patterns.some((pattern) => pattern.test(line))) return { name, line: i + 1, text: line.trim() };
    }
  }
}
