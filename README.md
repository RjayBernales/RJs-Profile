# RJ Bernales • Portfolio

[Public site](https://rjaybernales.ond-ise.workers.dev) · [Design study](docs/portfolio-proposal.html)

The Linux laptop holds the editorial SQLite database. Cloudflare Workers serves the static Vite output. The site and direct email link work while the laptop sleeps. There is no database port, hosted inbox or public content editor.

## Local development

Use Node 24 or 26 with built-in SQLite. Run `npm ci` and `npm run dev`. The first export initializes `.private/portfolio.sqlite` from `content/portfolio.json`. Subsequent builds use SQLite. The seed contains only public data. Keep private files outside public, including media for unpublished projects. Everything in public ships to visitors.

## Edit and publish

1. Run `npm run content -- edit` once to create `.private/edit.json`. Reuse the file for subsequent edits. Rename it first if you need a fresh export from SQLite.
2. Edit the JSON locally. Each collection uses stable string IDs. Array order controls display. A project’s tags connect it to skill groups by exact spelling. Use one featured project, an ISO update date and a status of Released, In progress, Submitted or Archived. Set published to false for drafts. Keep optional links blank or use HTTPS. Place approved media in public with paths like /lpmas.webp.
3. Run `npm run content -- import` to replace the collections transactionally. It takes SQLite snapshots before and after the change. To import a different complete file append its path. Restart the dev server if needed.
4. Run `npm test`, `npm run lint`, `npm run build` and `npm run preview`. Review the exported content in src/generated. Only allowlisted fields from published rows are exported.
5. Run `npm run deploy` from the laptop with Wrangler logged in to the correct Cloudflare account. This rebuilds locally before uploading dist. If changing the domain, update the social image URL in index.html. For a fresh machine or CI, restore SQLite first or deliberately refresh the public seed from the reviewed export. A clean checkout otherwise publishes the initial content.

The first achievement is highlighted in Achievements. Finalist entries with IDs beginning with `hackathon-` also appear in Project Experience. To publish a credential, add an object to certifications using this shape and replace every sample value with verified information.

```json
{"id":"example","title":"Credential","issuer":"Issuer","issued":"2026-01","expires":"","url":"https://example.org/verify"}
```

The hero and About section download the same reviewed PDF from `src/assets/CV.pdf`. Keep the original ODG and certificate files outside the public directory. The certificate carousel uses the WebP images in `public/certificates/` and the accessible image descriptions in `src/components/CertificateCarousel.tsx`.

## Media

The featured record leads the section. The project with ID `zero-continent` takes the second featured position. Remaining cards follow collection order and show the first two tags. Put each web video and its matching poster in public, for example `lpmas.mp4` and `lpmas-poster.webp`. The masters live in Promotional video. See [the Remotion guide](reel/README.md) for production details. The older `npm run reel` command overwrites the web copy with the shorter LPMAS cut.

Visible clips autoplay muted and loop. The speaker button enables one soundtrack at a time. Leaving the viewport or opening project details pauses the background clip and resets its sound. The LPMAS case study uses simulated readings and the PondWise image uses the demo workspace.

## Recovery

Run `npm run content -- backup` for a local snapshot. Use `bash scripts/backup.sh /path/to/mounted/backup/directory GPG_RECIPIENT_FINGERPRINT` for an encrypted database and media archive. Keep the decryption key separately. The script requires an existing GPG recipient and a mounted destination. No remote storage or scheduled job is configured.

Decrypt with `gpg --decrypt archive.tar.gz.gpg | tar xz -C /path/to/empty/folder`. Check the extracted snapshot with `sqlite3 snapshot.sqlite 'PRAGMA integrity_check;'`. In a separate working copy, restore the media directories and copy the snapshot to .private/portfolio.sqlite. Build and inspect it before switching. Use Cloudflare deployment history for a site rollback.

## Content provenance

The original portfolio Supabase endpoint was unreachable during the switch. Entries were reconstructed from the existing profile, public GitHub repositories and local LPMAS project history. Some statuses and summaries are editorial estimates. Last updated dates generally reflect repository pushes. The historic message inbox was not migrated. If recovered, archive it outside the project and reconcile project and skill exports by hand before importing. The old Vercel deployment is separate.
