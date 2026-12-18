# Improvement plan for the featured projects

Reviewed 18 December 2026. This is a source review and delivery plan. The portfolio's snapshot and recovery test passed. PondWise passed 106 local tests covering the domain, accounts, chat and worker. No live services were tested. ELPMS findings refer to the development repository, so confirm them against the deployed branch before release.

## Delivery order

| Order | Project | First change | Release check |
|---|---|---|---|
| 1 | ELPMS | Distinguish real, stale and simulated readings | Disconnect a sensor and inspect the map and export |
| 2 | Tech Bazaar PH | Make stock updates part of checkout | Two shoppers compete for the last unit |
| 3 | PondWise | Give every plan a recovery path | Restore a pond notebook in a fresh browser profile |
| 4 | RJ’s Portfolio | Make every film playable on demand | Keyboard, reduced motion and blocked autoplay checks |
| 5 | FieldFix | Explain approval expiry and recovery evidence | Run a timed repair in the simulator |

The first two changes protect the accuracy of records. The portfolio work can proceed independently as soon as the films are approved for publication. FieldFix already has backend checks, so its first change focuses on making those checks visible.

## ELPMS

**What I found.** [The map refresh](https://github.com/RjayBernales/Fixes-ELPMS/blob/HEAD/assets/js/user.js#L65-L129) switches to randomized lux readings on an empty response or network failure. [The latest readings endpoint](https://github.com/RjayBernales/Fixes-ELPMS/blob/HEAD/api/latest_readings.php#L13-L21) returns an online flag without a measurement timestamp. [The shared script](https://github.com/RjayBernales/Fixes-ELPMS/blob/HEAD/assets/js/main.js#L168-L215) also contains a simulation and logging path. Trace which dashboards enable it before changing how readings are stored.

1. Return the original measurement time and source per building. Keep the last successful reading visible with its age during an outage. Show “No reading” when no sample exists. Display a separate service error if a refresh fails.
2. Require an explicit demo mode for simulation. Isolate demo writes and exclude them from ordinary exports, charts and alerts. Use the same freshness rule on the map, counters and reports, based on the configured reporting interval.
3. Test an empty database, a network timeout, a single silent device and reconnection. Verify that no random sample enters the operational log, the other devices keep updating and a fresh reading clears only the affected warning.

**Next improvement.** The [export flow](https://github.com/RjayBernales/Fixes-ELPMS/blob/HEAD/assets/js/user.js#L195-L214) constructs a placeholder row when there are no logs. Return a clear empty state instead. Compare the exported rows with a known date range, including both boundaries.

## Tech Bazaar PH

**What I found.** [The database](https://github.com/RjayBernales/TechBazaar-PH/blob/HEAD/database/tech_bazaar_db.sql#L122-L138) records stock. [Checkout](https://github.com/RjayBernales/TechBazaar-PH/blob/HEAD/place-order.php#L25-L69) reads the cart and calculates its total before starting the transaction. The transaction creates the order, writes its items and clears the cart without checking or decrementing inventory in that path.

1. Re-read the selected cart rows and product prices inside the transaction. Check quantities, lock product rows in a consistent order and decrement only when enough stock remains. Roll back the entire order on a shortage and identify the item that needs attention.
2. Give each checkout attempt a unique key so retries return the same receipt. Clear only the purchased cart rows. Redirect to the confirmed order with its total and status.
3. Test two buyers ordering the last unit, a repeated submission, a price change and a failed second line item. Expect one sale for the last unit, no negative inventory, no duplicate receipt and an intact cart after rollback.

**Next improvement.** The supplied desktop capture shows a failed external hero image and the phone capture clips the heading. [The storefront](https://github.com/RjayBernales/TechBazaar-PH/blob/HEAD/index.php) uses an external image. Use a local product asset, reserve its layout space and allow the heading to wrap. Check the store at 320, 390, 768 and 1440 pixels with the external image host unavailable.

## PondWise

Reviewed the local PondWise checkout at commit `c576c5e`. The links below use the same workspace layout as FieldFix.

**What I found.** [The workspace store](../../Projects/PondWise/js/storage.js#L6-L51) keeps records in browser storage and verifies each write. A rollback snapshot shares that same storage. Clearing site data can therefore remove both copies. [Settings and export actions](../../Projects/PondWise/app.js#L232-L236) reserve ordinary backup and restore for PondElite. [The tier tests](../../Projects/PondWise/tests/domain.test.js#L64-L66) confirm this is an intentional product decision. The emergency raw export and the draft download serve different purposes.

1. **Make the storage boundary visible.** Show “Saved in this browser” after a successful write. Show the most recent backup download request separately, using the existing export timestamp. Explain that a download request cannot confirm where the file was saved.
2. **Offer basic recovery on every plan.** Propose a tier change for manual export, preview and replacement restore. Preserve the current plan, pond limits and separate demo workspace. Keep the existing validation and rollback checks. Before replacement, compare pond and record counts, show the farm timezone and identify exactly what will be replaced. Label draft downloads as reference files.
3. **Verify a complete move.** Create a personal notebook with a pond, stock, feed, a water check and a completed task. Export it, then restore into a fresh browser profile on each plan. Compare ownership, values, dates and task completion. Test a malformed file, a cancelled preview and a storage failure. Each must leave the previous notebook intact. Update the capability tests and FEATURES.md alongside the product decision.

**Next improvement.** [The save path](../../Projects/PondWise/js/storage.js#L18-L47) checks for another tab’s edits before writing. Two tabs can still pass that check before either write completes. Move revision comparison, snapshot creation and saving into one IndexedDB transaction. Test two simultaneous updates from the same revision. One should save and the other should retain its draft with a clear conflict message.

## RJ’s Portfolio

**What I found.** In [ProjectMedia](../src/components/ProjectsSection.tsx#L70-L115), the video pauses for reduced motion and the autoplay error handler expects native controls. The video element omits those controls. [The content seed](../content/portfolio.json) also has projects with video and no fallback image. The site reads from public/, separately from the promotional masters.

1. Enable keyboard-accessible play, pause, mute, seek and replay. Keep autoplay muted where permitted. When reduced motion is active, start with a still and let the visitor press Play. Ensure automatic playback never overrides a manual pause.
2. Generate a poster and a text summary for each selected film. Add a media check to the export process for missing assets and unsupported files. Keep the current public videos until the new cuts are approved. Publish only the intended web copies.
3. Test with a keyboard, reduced motion, rejected autoplay and a missing MP4. Confirm that a visitor can start playback, enable sound, pause and close the dialog, and that no second audio stream continues. Check mobile layout and rerun the existing snapshot tests.

**Next improvement.** Add short, verified problem, decision and outcome sections for FieldFix and Tech Bazaar in the local editor. Label simulations clearly. In [ContactSection](../src/components/ContactSection.tsx), offer a standard email link alongside Copy email so the primary action also works for visitors outside Gmail.

## FieldFix

The links below point to the local FieldFix checkout at commit `3ebc1f3` on `dev/fieldfix-mvp`.

**What I found.** [The backend](../../Projects/FieldFix/backend/app/core.py#L180-L240) expires a proposal after 120 seconds. Recovery requires three valid samples with a fresh latest reading and can time out after 20 seconds. [The frontend](../../Projects/FieldFix/frontend/src/main.tsx#L580-L710) displays an expiry time and sample count, while the approval button checks the busy state. A technician can see a full count without knowing why verification is still pending.

1. Show the remaining approval time and disable the action on expiry or connection loss. Refresh the proposal when focus returns. Keep the server authoritative and offer a new investigation if the proposal is no longer valid.
2. Display sample count, age of the latest reading and time remaining separately. Distinguish “Change applied” from “Recovery verified”. Explain the missing evidence on timeout and preserve the simulator label.
3. Extend [workflow coverage](../../Projects/FieldFix/backend/tests/test_workflow.py) with UI checks using a controlled clock. Cover an expired proposal, a stale third sample, reconnection and successful recovery. Verify that the UI never announces success while the backend reports an unresolved incident.

**Next improvement.** Add a copyable incident summary with the before and after topic, approval time, evidence references and verification outcome. Exclude provider credentials and session identifiers. Compare the summary against a recorded simulator run.
