// Exits with 1 when an issue or a pull request names a version in operation. The rule checkboxes of the forms name one too, so they do not count.
import { findLiveVersion } from '../../lib/community.mjs';

/** The first live version in a post, or undefined. */
export function scanPost(title, body) {
  return findLiveVersion([title, ...body.split(/\r?\n/).filter((line) => !/^- \[[ xX]\] /.test(line))].join('\n'));
}

if (import.meta.main) {
  const { POST_TITLE = '', POST_BODY = '' } = process.env;
  const live = scanPost(POST_TITLE, POST_BODY);
  if (live) {
    console.error(`The post names ${live.name}, which is in operation. See the community rules.`);
    process.exit(1);
  }
}
