# Development Environment Verification & QA Results

**Project:** FlavorCraft Labs – Team Alpha  
**QA Lead:** Julie Thronæs  
**Initial verification date:** 28 November 2026  
**Latest testing update:** 15 December 2026  
**Environment:** macOS, VS Code, Google Chrome  
**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app/)

---

## 1. Installation Verification

| **Test** | **Result** | **Notes** |
|---|---|---|
| Clean repository clone | PASS | Repository cloned successfully from GitHub |
| Dependency installation | PASS | `npm ci` completed successfully; 363 packages added |
| Dependency audit | PASS | 0 vulnerabilities reported |
| Development server | PASS | Next.js 16.4.6 started successfully |
| Production build | PASS | `npm run build` completed successfully |
| Production server startup | PASS | `npm run start` started successfully |
| Browser rendering | PASS | Initial FlavorCraft Labs page loaded in Google Chrome |
| ESLint | PASS | `npm run lint` completed without displaying errors or warnings |
| Prettier | NOT RUN | Installed, but no formatting script configured |
| Automated tests | NOT CONFIGURED | No testing framework or test script currently available |

## 2. Development Server Verification

**Result:** PASS

**Command:** `npm run dev`

**Observations:**

- Next.js 16.4.6 with Turbopack started successfully.
- Development server reported ready in 2.7 seconds.
- Local application was accessible at `http://localhost:3000`.
- Initial FlavorCraft Labs page rendered successfully in Google Chrome.

## 3. Production Build Verification

**Result:** PASS

**Command:** `npm run build`

**Observations:**

- Next.js 16.4.6 compiled successfully.
- TypeScript checks completed successfully.
- Static page generation completed (4/4).
- Page optimisation completed successfully.
- Production build completed without errors.

## 4. Production Server Verification

**Result:** PASS (server startup)

**Command:** `npm run start`

**Observations:**

- Production server started successfully.
- Next.js 16.4.6 initialised correctly.
- Server reported ready in approximately 203ms.
- No startup errors were displayed.

**Note:** The initial FlavorCraft Labs starter page rendered successfully in Google Chrome. Recipe discovery functionality had not yet been implemented at the time of this initial verification.

## 5. Package Configuration Review

**Observed configuration:**

| **Tool** | **Configuration** | **Status** |
|---|---|---|
| Next.js | 16.4.6 | Configured |
| React | 19.3.0 | Configured |
| TypeScript | 5 | Configured |
| Tailwind CSS | 4.3.3 | Configured |
| ESLint | 9.39.5 | Configured |
| Prettier | 3.10.1 | Installed |
| Vitest / Testing framework | None identified | Not configured |

**ESLint configuration:**

ESLint is configured using the Next.js Core Web Vitals and TypeScript configurations. The configuration excludes generated build folders and `next-env.d.ts`.

**Available npm scripts:**

| **Command** | **Purpose** |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 6. Observations and Warnings

- npm displayed a deprecation warning relating to ESLint 9.39.5 during dependency installation.
- Additional build warnings relating to npm configuration and the deprecated ESLint version were identified during deployment verification.
- These warnings did not prevent successful builds or deployments and are considered non-blocking.
- Prettier is installed, but no dedicated formatting script is currently configured.
- No automated testing framework or test script has been identified.

## 7. Outstanding Environment Actions

- Confirm formatting commands and procedures with the development team.
- Discuss automated testing framework selection with developers.
- Investigate the non-blocking npm configuration and ESLint deprecation warnings.
- Continue browser and functional testing as application features are implemented.

## 8. Production Deployment Verification

**Date:** 3 December 2026

**Result:** PASS

**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app/)

**Observations:**

- Production URL loaded successfully in Google Chrome.
- Production deployment displayed a Ready status in Vercel.
- Verified successful production deployments following PRs #23, #24, #28 and #29.
- Verified successful preview deployments for feature, bugfix and documentation branches.
- Confirmed that production deployments were generated from the `main` branch.
- Automatic deployment following merges into `main` was verified through multiple successful deployments.
- Supporting screenshots from the Vercel dashboard were attached to GitHub Issue #16.

**Build Warnings:**

Two non-blocking warnings were identified during deployment verification:

- npm configuration warning.
- Deprecated ESLint version warning.

Neither warning prevented the application from building or deploying successfully. They can be investigated separately.

## 9. Live Application Functional and Responsive Testing

**Date:** 12 December 2026

**Environment:** Google Chrome, desktop and mobile viewport emulation.

**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app/)

The live application was tested after recipe discovery functionality had been implemented.

### 9.1 Recipe Listing and Navigation

**Observations:**

- The recipe listing page successfully loads and displays dynamically rendered recipe cards.
- Recipe cards display information such as recipe title, description, category, preparation time, servings and difficulty.
- Selecting a recipe card successfully navigates to its corresponding Single Recipe page.
- The listing page was visually inspected in both mobile and desktop viewport sizes.

**Result:** PASS for the tested navigation and rendering behaviour.

### 9.2 Single Recipe Pages

**Observations:**

- Individual recipe pages display recipe information, including preparation time, cooking time, difficulty, ingredients, instructions and dietary tags.
- Some test recipes contain placeholder or incomplete information, including titles such as "Test" and "test", placeholder ingredients and instructions, and missing images.
- Some Single Recipe pages appeared visually inconsistent with the styled recipe listing page during testing. The affected pages displayed basic text and layout styling, requiring further investigation.
- The image areas of some test recipes appeared as empty placeholders.

**Result:** PARTIAL – recipe information and navigation work, but data quality and visual presentation require further investigation.

### 9.3 Favorites Functionality

**Observations:**

- The Favorite button is visible on recipe cards and individual recipe pages.
- Clicking the heart button produced no visible response during testing.
- It has not yet been confirmed whether recipes are added to the Favorites collection or saved to localStorage.
- Keyboard navigation can reach interactive elements, and a visible focus indicator appears when using the Tab key.

**Result:** FAIL – the Favorite button did not produce an observable response when clicked.

**Further testing required:**

- Verify that clicking the button adds a recipe to Favorites.
- Verify that the button's visual state updates when a recipe is favorited.
- Verify that clicking again removes the recipe from Favorites.
- Verify that saved recipes persist after refreshing the page.
- Verify that the Favorites page displays the saved recipes correctly.

### 9.4 Recipe Data and API Observations

Known external API limitation: The Noroff Recipe Book API is shared between students, meaning that test entries and placeholder recipes may appear in the application. This is expected behaviour and is not considered a frontend defect, provided the application correctly displays the data returned by the API.

### 9.5 Functional Test Summary

| **Area** | **Observation** | **Result** |
|---|---|---|
| Recipe listing | Recipe cards load and display | PASS |
| Recipe navigation | Selecting a card opens its corresponding detail page | PASS |
| Recipe details | Recipe information is displayed | PARTIAL |
| Recipe data | Some entries contain placeholder or incomplete content | INVESTIGATION REQUIRED |
| Recipe images | Some entries display missing images | INVESTIGATION REQUIRED |
| Single Recipe styling | Some pages appear visually inconsistent with the listing page | INVESTIGATION REQUIRED |
| Favorite button | Clicking the heart produces no visible response | FAIL |
| Favorites persistence | Not yet verified | NOT TESTED |
| Keyboard navigation | Tab navigation and visible focus indicators work | PASS |

## 10. Lighthouse Verification

Lighthouse audits were performed using Google Chrome DevTools with mobile and desktop viewport emulation.

### 10.1 Mobile – Single Recipe Page

| **Category** | **Score** |
|---|---|
| Performance | 58 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 91 |

### 10.2 Mobile – Recipe Listing Page

| **Category** | **Score** |
|---|---|
| Performance | 98 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 100 |

### 10.3 Desktop – Recipe Listing Page

| **Category** | **Score** |
|---|---|
| Performance | 95 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 100 |

### 10.4 Lighthouse Observations

- Accessibility scored 100 across all three recorded audits.
- The recipe listing page achieved strong Performance scores in both mobile and desktop testing.
- The mobile Single Recipe page received a lower Performance score of 58 and requires further investigation.
- Best Practices scored 77 across all recorded audits.
- The mobile and desktop recipe listing audits displayed a warning that the page loaded too slowly to finish within the time limit, meaning the results may be incomplete.

**Further Actions:**

- Investigate performance differences between the recipe listing and Single Recipe pages.
- Review image loading and image optimisation.
- Investigate the Best Practices findings in Lighthouse.
- Repeat Lighthouse audits to confirm results, particularly where the time-limit warning appeared.
- Compare the Single Recipe page's mobile and desktop presentation.

**Note:** Lighthouse scores are snapshots of individual test runs and may vary. The time-limit warning should be considered when interpreting the affected results.

## 11. Overall QA Status and Outstanding Work

The following table summarises the verification status based on the tests performed up to 12 December 2026.

| **Area** | **Current Status** |
|---|---|
| Repository installation | VERIFIED |
| Development environment | VERIFIED |
| Production build | VERIFIED |
| Production deployment | VERIFIED |
| Recipe listing | VERIFIED |
| Recipe navigation | VERIFIED |
| Single Recipe content | PARTIALLY VERIFIED |
| Responsive layout | PARTIALLY VERIFIED |
| Favorites functionality | FAILED – INVESTIGATION REQUIRED |
| Recipe data quality | INVESTIGATION REQUIRED |
| Recipe image loading | INVESTIGATION REQUIRED |
| Keyboard navigation | VERIFIED FOR TESTED INTERACTIONS |
| Lighthouse performance | PARTIALLY VERIFIED |
| Automated testing | NOT CONFIGURED |

### Priority Follow-up Items

1. **Favorites functionality:** Investigate why the Favorite button does not respond to clicks and verify the complete add/remove/persistence flow.
2. **Recipe data:** Investigate the placeholder recipes and missing information returned by the API.
3. **Single Recipe presentation:** Review the inconsistent styling and layout of individual recipe pages.
4. **Performance:** Investigate the mobile Single Recipe Performance score and repeat Lighthouse audits.
5. **Best Practices:** Review the Lighthouse findings and identify the cause of the score of 77.
6. **Environment configuration:** Follow up with developers regarding Prettier, automated testing and the outstanding npm/ESLint warnings.

## 12. Verification Summary

The initial development environment has been successfully cloned, installed and started locally. Both development and production builds have been verified successfully, and the configured ESLint command completed without displaying errors or warnings.

Production deployment accessibility and automatic deployment have also been independently verified. Multiple successful preview and production deployments were confirmed through the Vercel dashboard, including deployments following PRs #23, #24, #28 and #29.

The live application has since progressed beyond the initial starter page and now displays dynamically rendered recipe cards and individual recipe pages. Recipe navigation, basic content rendering and keyboard focus behaviour have been verified.

Further functional testing has identified issues requiring investigation, including placeholder recipe data, missing recipe images, inconsistent Single Recipe page presentation and a Favorite button that produces no visible response when clicked. These findings have been documented for follow-up.

Lighthouse testing showed strong Accessibility scores and good performance on the recipe listing page. However, the mobile Single Recipe page received a lower Performance score of 58, and Best Practices scored 77 across the recorded audits. Some audits also displayed a time-limit warning, meaning the results may be incomplete.

Two non-blocking deployment warnings relating to npm configuration and the deprecated ESLint version were identified and documented.

Prettier configuration and automated testing remain pending discussion with the development team. Further manual functional, responsive and performance testing will continue as development progresses.

## 13. Additional Feature QA – Homepage and Shared Components

**Latest testing date:** 15 December 2026  
**Environment:** Google Chrome, local development server, desktop/tablet/mobile viewport emulation.

### 13.1 Homepage Hero – PR #64

**Result:** PASS for the tested hero-section scope.

**Observations:**

- The hero image, heading and introductory text displayed correctly.
- The section was inspected across desktop, tablet and mobile viewport sizes.
- Responsive layout was satisfactory across the tested sizes.
- No horizontal overflow was observed.
- No application console errors were observed during the test.

The review was limited to the homepage Hero section. Other homepage sections were outside the scope of PR #64.

### 13.2 Global Header and Footer – PR #65

**Result:** PASS for the tested header/footer scope.

**Observations:**

- Header and footer links worked correctly during testing.
- Navigation links were usable across desktop, tablet and mobile layouts.
- The active-page indicator clearly identified the current page.
- Keyboard navigation using Tab worked, with visible focus indicators.
- No console errors were observed during testing.

The mobile hamburger menu and profile/authentication navigation were handled separately and were not treated as part of this PR's scope.

### 13.3 Story of FlavorCraft – Issue #49

**Result:** PASS for the tested visual and responsive behaviour.

**Observations:**

- The Story of FlavorCraft heading, body copy and orange text emphasis displayed correctly.
- The three-image composition rendered as intended.
- Desktop layout used a two-column arrangement.
- Mobile layout positioned the imagery above the body text.
- Tablet and mobile layouts were inspected.
- No horizontal overflow or application console errors were observed during testing.

### 13.4 Share Your Recipe Section – Issue #50 / PR #68

**Result:** QA checks passed for the implemented visual section; formal approval was pending a response to a review comment at the time of this update.

**Observations:**

- The heading, descriptive text and "Share your recipe" CTA displayed correctly.
- Desktop, tablet and mobile viewport layouts were inspected locally.
- The CTA remained centred and fitted within the tested mobile viewport.
- Keyboard navigation using Tab worked and the CTA could receive focus.
- No horizontal overflow was observed.
- No application errors were observed in the console during testing.

**Scope and known limitations:**

- The CTA intentionally has no navigation/action yet because recipe submission functionality is not available and is outside the scope of this implementation.
- The issue originally described a rounded promotional card on mobile. The developer documented that the same visual design was used on desktop and mobile and that this was approved by the designer. This was treated as an agreed design decision rather than an unreported defect.
- The homepage sections surrounding this component were not fully styled in the local branch; those sections were outside the scope of PR #68.

**QA follow-up:** Wait for the response to the existing review comment, then submit the QA approval if no further changes are required. Merging remains subject to the repository's required reviews and permissions.

## 14. Technical SEO and Metadata QA – PR #62

**Testing update:** 15 December 2026  
**Environment:** Production site, Google Chrome.

### 14.1 Sitemap

**Result:** PASS

- `https://flavorcraft-agency-2.vercel.app/sitemap.xml` loaded successfully.
- The XML included the homepage and `/recipes` listing.
- Individual recipe URLs were also present.
- The browser's message that the XML file has no associated style information is normal and does not indicate a sitemap error.

### 14.2 Robots.txt

**Result:** PASS

- `https://flavorcraft-agency-2.vercel.app/robots.txt` loaded successfully.
- The file included a wildcard user-agent rule allowing crawling.
- The sitemap URL was correctly referenced.

### 14.3 Recipe JSON-LD Structured Data

**Result:** PARTIAL – presence and sample content verified; further validation remains.

- The source of an individual recipe page contained Recipe JSON-LD using `https://schema.org` and `@type: Recipe`.
- The inspected sample included recipe name, description, category, preparation/cooking/total durations, yield, keywords, ingredients, instructions, image, author and publication/modification dates.
- The duration values used ISO 8601-style values such as `PT60M` and `PT15M`.
- Two search matches for `application/ld+json` in View Page Source do not, by themselves, prove that two separate JSON-LD script elements are rendered. Next.js can include the same data in its streamed server-component output as well as the rendered script. The actual DOM script count has not yet been confirmed.
- A recipe with a missing/null image has not yet been tested against the JSON-LD implementation. This is worth checking because the implementation should safely handle recipes without an image.

### 14.4 Analytics

**Result:** NOT VERIFIED

- The Plausible implementation was reviewed as part of the PR, but receipt of events in the Plausible dashboard has not been independently confirmed.
- Dashboard/event verification requires access to the analytics account or confirmation from the person managing it.

### 14.5 Technical SEO QA Summary

| **Area** | **Result** | **Notes** |
|---|---|---|
| Sitemap | PASS | Loads and includes homepage, recipe listing and individual recipe URLs |
| robots.txt | PASS | Loads and references sitemap correctly |
| Recipe JSON-LD | PARTIAL | Present with expected sample fields; DOM count and null-image handling remain to be checked |
| Plausible analytics | NOT VERIFIED | Event receipt/dashboard access not confirmed |

## 15. Updated QA Status and Outstanding Work

The following items have been added to the earlier verification results:

| **Area / PR** | **Current status** | **Follow-up** |
|---|---|---|
| Homepage Hero – PR #64 | QA PASS | Approval/merge status should be checked separately |
| Global Header and Footer – PR #65 | QA PASS | Mobile menu and auth navigation are separate scopes |
| Story of FlavorCraft – Issue #49 | QA PASS | No issues found in tested responsive presentation |
| Share Your Recipe – Issue #50 / PR #68 | QA checks PASS; approval pending | Await response to review comment, then submit QA approval if appropriate |
| Sitemap – PR #62 | PASS | None identified in the checks performed |
| robots.txt – PR #62 | PASS | None identified in the checks performed |
| Recipe JSON-LD – PR #62 | PARTIAL | Confirm actual DOM script count and test a recipe with no image |
| Plausible analytics – PR #62 | NOT VERIFIED | Confirm event receipt with analytics owner/dashboard access |
| Favorite button | FAIL – still reproducible | Investigate click behaviour and complete add/remove/persistence flow |

### Updated Priority Follow-up Items

1. **Favorites functionality:** The heart button still produces no visible response when clicked. Verify add/remove behaviour and persistence once the implementation is ready for retesting.
2. **Recipe JSON-LD:** Confirm the number of actual JSON-LD script elements in the rendered DOM and check null/missing-image handling.
3. **Plausible analytics:** Obtain confirmation that expected events are received in the analytics dashboard.
4. **Recipe data and images:** Continue distinguishing shared API test data from frontend display defects.
5. **Single Recipe presentation and performance:** Continue investigating the earlier recorded styling inconsistency and mobile Performance score of 58.
6. **Environment configuration:** Follow up on Prettier procedures, automated testing and the non-blocking npm/ESLint warnings.

## 16. Updated Verification Summary – 15 December 2026

Since the previous update on 12 December, additional QA has been completed on several homepage and shared-component changes. The Homepage Hero (PR #64), Global Header and Footer (PR #65), and Story of FlavorCraft section (Issue #49) passed the responsive and interaction checks performed within their respective scopes.

The Share Your Recipe section (Issue #50 / PR #68) was tested locally across desktop, tablet and mobile viewports. Its visual layout and keyboard focus behaviour passed the checks performed. The CTA is intentionally non-functional until recipe submission and authentication flows are available. QA approval was being held until a response to an existing review comment could be considered.

Technical SEO checks on PR #62 confirmed that the production sitemap and robots.txt both load correctly. Recipe JSON-LD was found in the source of an individual recipe page and contained the expected core Recipe properties in the inspected example. The number of actual JSON-LD script elements in the rendered DOM, handling of recipes without images, and receipt of Plausible analytics events remain unverified.

The Favorite button remains an outstanding functional issue: clicking the heart still produces no visible response. The earlier findings relating to shared API test data, missing recipe images, Single Recipe presentation and Lighthouse performance also remain relevant until retested and resolved.

**This document records QA verification performed to date. It does not represent final QA approval or sign-off for the completed application.**
