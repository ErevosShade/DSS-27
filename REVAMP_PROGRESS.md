# DSS 2027 — Beyond the Pixel

## Direction and scope

- **Current direction, superseding the first visual pass.** DSS is the flagship event, organized by the Society for Data Science, BIT Mesra. Focus the homepage on the summit, its audience, the organizer and what visitors can do. Retain the old site's information and actions. The requested visual language combines Beyond the Pixel with Decoding Reality. Use #090909, graphite, off-white and #C5FF41. Avoid blue and reddish sunset styling. Use the original green event placeholder everywhere an event image is needed.
- Build an interactive point field, oversized type, pixel countdown, scroll-driven reconstruction, dithered portraits and distinct event scenes. Native scrolling, jump links, accessible navigation, readable small-screen alternatives and a reduced-motion path are important.
- Local only on `design-revamp`. No push, deployment or real form submission. Keep Next App Router, local data modules and static slugs. The current registration form only previews entries. Keep required name, email, institute, optional team and confirmation. Contact opens a mail draft.
- The brochure cover, schedule and FAQ say January 22–24, 2027. The old February hero was marked PLACEHOLDER. Corrected that discrepancy and the stale April notebook label.

## Milestones

1. Reviewed the original repository, CI, routes, content, assets and 16-page brochure. Both public URLs were attempted in Playwright (ERR_NETWORK_ACCESS_DENIED) and via web browser (inaccessible). Used existing Playwright captures confirmed by `.next-review/live.cjs`: live00–02 for DSS and live10–12 for E-Summit. The benchmark builds an immersive world around an event stage. The new site will use its own data-driven visual narrative. Pre-existing untracked .codex and .next-review are excluded from changes.
2. Started the dev server on port 5273. The sandbox restricts Windows parent reads, so local commands use a temporary native realpath preload under node_modules/.cache/dss. Loopback requests are blocked. Playwright can fulfill requests directly from the compiled static files with full JavaScript and CSS.
3. Initial static export passed. Reviewed first 1440×900, 390×844 and about screenshots. Built original uppercase Mesra Pixel lettering, responsive navigation and a scroll scene hook. Found Windows-specific export paths for Next route segments and added a portable build:static script to normalize them.
4. Removed the initial illustrated sunset, six alternate posters and a portrait experiment after the design feedback. The supplied green landscape remains the event art. The design constraints are no red sunset, no blue design, dark computational identity and the original homepage information.
5. Built a responsive WebGL terrain inspired by the SDS curves. 110,208 samples on desktop and 35,550 on smaller screens respond to pointer input and reform into the DSS wordmark on scroll. Countdown runs to the first scheduled session in IST. Compiled and viewed this in Chromium. Thinned the high-density transition and adjusted letter spacing, portrait-screen peaks and CTA position.
6. Added separate summit and organizer scenes including the original BIT Mesra illustration and SDS group photo from page 4 of the local brochure. Reviewed the animated notebook, event deck and society scene on desktop and mobile. The event deck uses the original event-poster-placeholder.jpg. Built the registration steps, tools canvas, archive, partner strip, CTA and FAQ. Static segment normalization removed missing requests in desktop and mobile homepage captures.

7. Merged What's On and Events, gave the event page the 2023/2024 archive, and kept the original notebook and network together in Participate. Built the event filters, three-day schedule, six event detail and registration views, 14-speaker directory, contact page and footer.
8. Built an original, skippable 4.45-second pixel opening. Two students pack for DSS, check passes and walk out in front of a moonlit campus. The three WebP files total under 490 KiB. Play once per homepage session, bypass direct links and reduced motion, and offer replay in the footer. Recorded packing, ready and walk states and the transition to the homepage in Playwright. Reviewed desktop and phone screenshots and identified a small jump in the backpack pose for adjustment.
9. Static build passed with the opening and all routes. Confirmed the four main subpage layouts at 1440×900 and 390×844. No overflow in the initial captures.

## Pending

- Adjust the student movement, add a static particle fallback and review the remaining typography and scroll transitions.
- Exercise keyboard, touch, skip/replay, filters, forms and navigation on the actual static output, including reduced motion.
- Run lint, typecheck, production and static builds. Save final screenshot set and verification evidence.
