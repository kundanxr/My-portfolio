# The human layer

## Direction study

These are design judgments, not user research or performance scores.

1. **The human layer** — A warm paper field, tight Swiss sans and a single ink-like italic. A large portrait breaks out of a violet cut-paper shape beside the headline. The visitor can switch between the finished portrait and its drawn study. The same idea becomes an early/refined comparison in each case study.
2. **Light table** — Charcoal, acid yellow, squared grotesk and monospaced labels. Device spreads sit on a full-width stage; an inspection slider peels the visual design back to the layout grid. Strong on process, but the work competes with the introduction.
3. **Field index** — Ivory, pine green, bookish serif and humanist sans. A left-hand contents column faces a series of numbered project abstracts. Focusing a title turns the facing page. Good for a mature archive, less effective for a small set of concepts.

| Criterion | The human layer | Light table | Field index |
| --- | --- | --- | --- |
| Originality | Personal cutout becomes a working sketch | Technical visual metaphor | Familiar publication model |
| Craft | Photo, lettering and grid work together | High fidelity depends on device images | Relies on typesetting and crop |
| Usability | Direct links; optional play | Scrubbing needs an alternative | Strong for scanning |
| Memorability | A face and one violet gesture | Immersive but product-led | Quiet, less personal |
| Recruiter fit | Role, samples and contact up front | Needs a separate summary | Fastest project comparison |
| Accessibility | Native controls, static resting view | Needs zoom and contrast work | Strong text hierarchy; preview needs touch design |
| Storytelling | A visible link between intention and detail | Excellent for engineering handoff | Better for reference than narrative |
| Feasibility | Layered stills and CSS | Heavier assets and interaction cost | Light, but two layouts on mobile |

**Choice: The human layer.** Let the first impression be about a person. Let the next impression be about decisions. Keep polished art and unfinished questions next to each other, not behind a showreel. Never make interacting with the artwork a prerequisite for reading the work.

## Information architecture

- `/` — introduction, selected work, philosophy, capabilities with examples, about preview, contact
- `/work/` — visual and compact views of the project index
  - `/work/:slug/` — summary, brief, questions to test, design decisions, comparison, prototype, evaluation plan and reflection, next project
- `/about/` — portrait, perspective, interests, approach, résumé
- `/playground/` — interactive studies, separate from case studies
- `/contact/` — contact details, copy action, professional profile, résumé
- Global — home mark, primary navigation, résumé download, skip link, return to top

The profile and project briefs are editable examples, not a record of employment. Replace the sample identity, portrait, résumé and contact details before publishing. Treat a concept as a concept until there is evidence of delivery. Only add results with their source, date, method and limitations.

## Before publishing

1. Update the identity, contact details, biography, availability and public site URL in `src/content/profile.ts`. Empty availability and location fields are omitted.
2. Replace the portrait and sketch in `public/images/`, the social card in `public/share.jpg` and the tagged PDF in `public/sample-resume.pdf`. Update the corresponding profile paths if filenames change.
3. Review `src/content/projects.ts`, the demonstrations in `src/components/Prototypes.tsx` and the page descriptions in `src/content/pages.ts` together. Keep the concept labels while research and results are hypothetical.
4. Set `profile.sample` to `false` only after replacing the sample details. This removes the placeholder notices and the instruction to search engines not to index the site.

## Interface review

### Scope and Coverage

Full review of the sample portfolio: Home, Work, three case studies, About, Playground and Contact. Next.js static export, React Router data routes, Tailwind component layers and CSS custom properties, Motion and Lucide. Interaction tests used Chromium; this was not a formal WCAG or PDF/UA audit.

| Domain | Evidence inspected | Result |
| --- | --- | --- |
| Accessibility | Keyboard navigation, dialogs, disclosure, forms, prototype state changes, reduced motion, PDF structure | 4 corrected |
| Layout | All eight pages at 14 widths, including both sides of the navigation and grid breakpoints | Clear |
| Writing | Profile disclosures, concept labels, research plans, empty and invalid states | Clear |
| Typography | Hero line breaks, case-study measure, changing numbers, résumé text | Clear |
| UI polish | Portrait silhouette, sketch switch, reading progress and control states | 1 corrected |

### Findings

| # | Severity | Domain | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | HIGH | Accessibility | `src/components/SiteLayout.tsx:105`, `src/views/Profile.tsx:24`, `src/views/CaseStudy.tsx:31`, `src/components/StudyTools.tsx:80`, `src/components/Contact.tsx:91` | The URL fragment changed without scrolling. | Router links handle scrolling; focus moves to the matching target. | Visitors can reach the work and prototypes under the sticky navigation. |
| 2 | MEDIUM | Accessibility | `public/sample-resume.pdf`, page 1; `src/components/Elements.tsx:45` | Searchable but untagged PDF; the link name interrupted the visible label. | Tagged document with a title, ordered headings and a link labeled “Download résumé (sample PDF)”. | Readers can navigate by heading and use the visible link text. |
| 3 | MEDIUM | Accessibility | `src/components/Prototypes.tsx:56` | Opening and leaving a trail dropped focus onto the document body. | Focus moves to the detail title and returns to the original trail or the list heading. | Keyboard users keep their place even when removing a saved trail. |
| 4 | MEDIUM | Accessibility | `src/components/Prototypes.tsx:26` | The cash buffer appeared before the button that revealed it. | The calculation follows its trigger. | Tab now moves directly to the adjustable amount. |
| 5 | LOW | UI polish | Home hero, `public/images/portrait.webp` | The cutout clipped part of the eye. | Corrected the silhouette and refreshed the sketch and share image. | The portrait reads clearly against the violet shape. |

No design frame was supplied for this code implementation, so no frame was annotated.

### Considered but Rejected

| Location | Candidate | Rejected because |
| --- | --- | --- |
| `src/styles/index.css:289` | Pull the mobile menu button inward | Its 44px target extends into the gutter, not off-screen. Even at 320px, 10px remain beyond the target. |
| `src/components/StudyTools.tsx:22` | Add a custom focus trap | The native modal already isolates the dialog and returns focus on Escape. |
| `src/content/projects.ts:29` | Add numerical outcomes | These are unvalidated concepts. Evaluation plans communicate the intended evidence without inventing results. |

### Verification

Passed:

- `pnpm run typecheck`, `figma make verify-deploy-preview` and `figma make verify-deploy`. The static export contained eight portfolio pages. Checking the HTML found one main and one primary heading per page, unique IDs, labeled inputs, social metadata and 174 valid local references.
- At 320, 375, 390, 600, 736, 737, 768, 864, 865, 1040, 1041, 1190, 1440 and 1920 CSS pixels: no page overflow. Under reduced motion, scrolling was instant and page entrance motion was off.
- Tab to Skip to content, press Enter, then activate Explore my work. Both targets received focus. In Pace, activate Try the prototype, open and dismiss the mobile contents with Escape, then select Challenge twice. Position and active section matched. Opening the Ridge image and pressing Escape returned focus to the trigger.
- Switch the portrait and work layout both ways. In Pace, show the calculation, Tab to the buffer and change it with the arrow keys. In Ridge, filter, open, save, return, remove and leave an empty shortlist. In Forma, submit missing, invalid, narrower, equal and wider measurements. Each produced the expected state.
- Edit the Playground word, adjust weight and angle, and toggle the landscape. Copy the sample email and check the confirmation. Download the résumé and compare it with the source PDF. `pdfinfo -struct-text public/sample-resume.pdf` confirmed heading order and selectable content.

**Not verified:** physical devices, other browser engines, assistive technology sessions, motion at 10% playback speed or a public deployment.

### Verdict

Approve
