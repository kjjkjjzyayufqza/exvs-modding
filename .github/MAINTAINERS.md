# For maintainers

## Submitted forms

1. Read the issue. Check the rules, the steps, and the pictures.
2. Add `needs: info` and ask when something is missing.
3. Add `page: accepted`. A workflow writes the page to the branch `page/issue-<number>` and comments a link.
4. Open the pull request from that link. Add the missing languages on the branch, then merge.

To run it again, delete the branch, then remove and add the label.

## Pull requests

- Read every changed file outside `content/docs/` and `public/shots/`. Scripts and workflows run on our side.
- Allow the Vercel preview of a fork only after that.
- Try the steps, or ask for a screenshot of the result.
- `content:check` warns about missing languages in a pull request and fails on `main`. Merge with all three.
- Squash, and keep the `Co-authored-by` line.

## Versions in operation

- `scope: check` means a post names one. Decide, then remove the label or add the next one.
- `scope: live version` comments, closes, and locks the post. Then delete links and pictures from it.
- Discussions and comments are not scanned. Read them.
- When a new version goes live, add it to `liveVersions` in `lib/community.mjs`.

## Repo settings

All are on except **Reported content**, which only the web page can change. Admins may push to `main` directly.

| Setting | Value |
| --- | --- |
| Rules > Rulesets, `main` | Require a pull request, review from code owners, the checks `rules` and `build`, no force push, no deletion |
| Actions > General | Require approval for all external contributors |
| Moderation options > Reported content | Accept from all users |
| Advanced Security | Private vulnerability reporting, secret scanning, push protection |
