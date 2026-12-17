# Development Environment Verification & QA Results

**Project:** FlavorCraft Labs – Team Alpha  
**QA Lead:** Julie Thronæs  
**Initial verification date:** 28 November 2026  
**Latest testing update:** 17 December 2026  
**Environment:** macOS, VS Code, Google Chrome  
**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app/)

---

## 1. Installation Verification

| **Test** | **Result** | **Notes** |
|---|---|---|
| Clean repository clone | PASS | Repository cloned successfully from GitHub |
| Dependency installation | PASS | `npm ci` completed successfully; 363 packages added |
| Dependency audit | PASS | 0 vulnerabilities reported at the time of testing |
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

---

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

---

## 9. Live Application Functional and Responsive Testing

**Initial testing date:** 12 December 2026  
**Latest functional testing update:** 17 December 2026

**Environment:** Google Chrome, production deployment and local development server, desktop/tablet/mobile viewport emulation.

**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app/)

### 9.1 Recipe Listing and Navigation

**Result:** PASS for the tested navigation and rendering behaviour.

**Observations:**

- The recipe listing page successfully loads and displays dynamically rendered recipe cards.
- Recipe cards display information such as recipe title, description, category, preparation time, servings and difficulty.
- Selecting a recipe card successfully navigates to its corresponding Single Recipe page.
- The listing page was visually inspected in both mobile and desktop viewport sizes.

### 9.2 Search and Filtering

**Result:** PASS for the tested search and filtering behaviour.

**Observations:**

- Searching for an existing recipe returned relevant results.
- Category filtering worked as expected.
- Search and category filtering could be used together.
- When the selected category did not contain the searched recipe, the application correctly returned no matching results.

### 9.3 Single Recipe Pages

**Result:** PARTIAL – navigation and page loading verified; further responsive and visual QA remains.

**Observations:**

- Individual recipe pages display recipe information, including preparation time, cooking time, difficulty, ingredients, instructions and dietary tags.
- Recipe detail pages were checked for navigation and reload behaviour.
- Individual recipe pages continued to load after refreshing the browser.
- The not-found route was also checked.
- Some test recipes contain placeholder or incomplete information, including titles such as "Test" and missing images.
- Further detailed verification is required for the final responsive styling under Issue #72.

### 9.4 Favorites Functionality

**Initial result (12 December):** FAIL – the Favorite button did not produce an observable response.

**Latest result (17 December):** PASS for the tested functionality following PR #69 / Issue #52.

**Observations:**

- The initial Favorite button did not visibly respond when clicked.
- Following the Favorites implementation, recipes could successfully be added to and removed from Favorites.
- The heart button updated to reflect the saved state.
- The Favorites page displayed saved recipes correctly.
- Removing a recipe updated the Favorites page.
- Saved recipes remained available after a hard refresh.
- Removing all saved recipes correctly displayed the empty state.

**Result:** PASS for add, remove, persistence and empty-state behaviour.

### 9.5 Recipe Data and API Observations

Known external API limitation: The Noroff Recipe Book API is shared between students, meaning that test entries and placeholder recipes may appear in the application.

This is expected behaviour and is not considered a frontend defect, provided the application correctly displays the data returned by the API.

Missing images and incomplete test recipes should therefore be distinguished from actual frontend rendering defects.

### 9.6 Functional Test Summary

| **Area** | **Observation** | **Latest Result** |
|---|---|---|
| Recipe listing | Recipe cards load and display | PASS |
| Recipe navigation | Selecting a card opens its corresponding detail page | PASS |
| Search | Relevant results are returned | PASS |
| Category filtering | Matching recipes are displayed | PASS |
| Combined search and filtering | Results reflect both active criteria | PASS |
| Recipe details | Recipe information and navigation work | PARTIAL |
| Recipe data | Some entries contain placeholder or incomplete content | INVESTIGATION REQUIRED |
| Recipe images | Some entries contain missing images | INVESTIGATION REQUIRED |
| Single Recipe styling | Further responsive styling verification required | IN PROGRESS |
| Favorite button | Add/remove behaviour works | PASS |
| Favorites persistence | Saved recipes remain after refresh | PASS |
| Favorites empty state | Empty state appears after removing all favorites | PASS |
| Keyboard navigation | Tab navigation and visible focus indicators work for tested components | PASS |

---

## 10. Lighthouse Verification – Initial Results

Lighthouse audits were performed using Google Chrome DevTools with mobile and desktop viewport emulation.

### 10.1 Mobile – Single Recipe Page

| **Category** | **Score** |
|---|---:|
| Performance | 58 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 91 |

### 10.2 Mobile – Recipe Listing Page

| **Category** | **Score** |
|---|---:|
| Performance | 98 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 100 |

### 10.3 Desktop – Recipe Listing Page

| **Category** | **Score** |
|---|---:|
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

---

## 11. Environment and Build Verification Summary

| **Area** | **Current Status** |
|---|---|
| Repository installation | VERIFIED |
| Development environment | VERIFIED |
| Production build | VERIFIED |
| Production server startup | VERIFIED |
| ESLint | VERIFIED |
| Prettier formatting | NOT CONFIGURED AS A SCRIPT |
| Automated testing | NOT CONFIGURED |
| Production deployment | VERIFIED |

---

## 12. Verification Summary – Initial Application Testing

The initial development environment was successfully cloned, installed and started locally. Both development and production builds were verified successfully, and the configured ESLint command completed without displaying errors or warnings.

Production deployment accessibility and automatic deployment were also independently verified. Multiple successful preview and production deployments were confirmed through the Vercel dashboard.

The live application progressed beyond the initial starter page and now displays dynamically rendered recipe cards and individual recipe pages. Recipe navigation, basic content rendering, search and filtering have been verified.

Initial functional testing identified issues requiring investigation, including placeholder recipe data, missing recipe images, inconsistent Single Recipe page presentation and a Favorite button that did not respond when clicked.

The Favorites functionality was subsequently implemented and retested successfully through PR #69.

Lighthouse testing showed strong Accessibility scores and good performance on the recipe listing page. However, the mobile Single Recipe page received a lower Performance score of 58, and Best Practices scored 77 across the recorded audits.

Prettier configuration and automated testing remain pending discussion with the development team.

---

## 13. Additional Feature QA – Homepage and Shared Components

**Latest testing update:** 17 December 2026  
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

### 13.3 Story of FlavorCraft – Issue #49 / PR #67

**Result:** PASS for the tested visual and responsive behaviour.

**Observations:**

- The Story of FlavorCraft heading, body copy and orange text emphasis displayed correctly.
- The three-image composition rendered as intended.
- Desktop layout used a two-column arrangement.
- Mobile layout positioned the imagery above the body text.
- Tablet and mobile layouts were inspected.
- No horizontal overflow or application console errors were observed during testing.

### 13.4 Share Your Recipe Section – Issue #50 / PR #68

**Result:** QA checks passed for the implemented visual section; formal approval was pending a response to a review comment at the time of testing.

**Observations:**

- The heading, descriptive text and CTA displayed correctly.
- Desktop, tablet and mobile viewport layouts were inspected locally.
- Keyboard navigation using Tab worked and the CTA could receive focus.
- No horizontal overflow or application errors were observed during testing.

**Scope and known limitations:**

- The CTA intentionally has no navigation/action yet because recipe submission functionality is not available and is outside the scope of this implementation.
- The final visual styling still requires review against the intended design.
- The homepage sections surrounding this component were not fully styled in the local branch; those sections were outside the scope of PR #68.

### 13.5 Favorites Functionality – Issue #52 / PR #69

**Result:** PASS for the tested functionality.

**Observations:**

- Recipes could be added to Favorites using the heart button.
- Clicking the heart again successfully removed a recipe.
- The Favorites page displayed saved recipes.
- The Favorites page updated when a saved recipe was removed.
- A hard refresh did not remove previously saved favorites.
- Removing all saved recipes correctly displayed the empty state.

**QA conclusion:** The core Favorites functionality passed the manual tests performed. Authentication-related behaviour was not included in this PR's QA scope.

### 13.6 Authentication API and Session Management – Issue #45 / PR #63

**Result:** PARTIAL – implementation review completed; further functional verification remains.

**Implementation reviewed:**

- Login and registration API functions.
- Logout functionality.
- Centralised authentication state using `AuthContext` and `useAuth()`.
- Session restoration using stored profile and access token.
- Expired-token handling.
- Authentication loading and error states.
- `AuthProvider` integration in the application layout.

**Observations:**

- The authentication implementation was reviewed at code level.
- The merged implementation provides centralised authentication state and session handling.
- Login stores the access token and user profile.
- Logout removes the authentication-related localStorage entries and clears the user state.
- Registration and login API functions return and handle their respective responses.
- Login and registration UI forms were outside the scope of PR #63 and are handled separately.

**Further verification required:**

- Confirm session restoration with a valid stored session.
- Confirm expired or invalid tokens are handled correctly.
- Confirm logout clears the authentication session.
- Verify that unrelated localStorage data, including saved Favorites, remains intact after logout.
- Complete functional testing using an agreed test account or test procedure.
- Verify the login and registration UI separately when available.

**QA conclusion:** The implementation has been reviewed, but full functional QA approval should wait until the remaining session and logout checks have been completed.

---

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
- A separate DOM check using `document.querySelectorAll('script[type="application/ld+json"]').length` returned `1` on the inspected page.
- A recipe with a missing/null image has not yet been tested against the JSON-LD implementation. This is worth checking because the implementation should safely handle recipes without an image.

### 14.4 Analytics

**Result:** NOT VERIFIED

- The Plausible implementation was reviewed as part of the PR.
- Earlier testing did not confirm receipt of Plausible events on the deployed application.
- Dashboard/event verification requires access to the analytics account or confirmation from the person managing it.

### 14.5 Technical SEO QA Summary

| **Area** | **Result** | **Notes** |
|---|---|---|
| Sitemap | PASS | Loads and includes homepage, recipe listing and individual recipe URLs |
| robots.txt | PASS | Loads and references sitemap correctly |
| Recipe JSON-LD | PARTIAL | Present; one actual DOM script confirmed on the inspected page; null-image handling remains to be checked |
| Plausible analytics | NOT VERIFIED | Event receipt/dashboard access not confirmed |

---

## 15. Final Lighthouse Verification and SEO QA – Issue #55

**Status:** UPCOMING / IN PROGRESS

Issue #55 covers final Lighthouse assessments and technical SEO verification on the production deployment following the remaining implementation work.

The issue includes:

- Conducting Lighthouse assessments on the final production deployment.
- Testing relevant pages on desktop and mobile.
- Verifying Performance, Accessibility, SEO and Best Practices scores.
- Comparing final results against the initial Lighthouse baseline.
- Verifying global and page-specific metadata.
- Validating dynamic Single Recipe metadata.
- Checking Recipe JSON-LD structured data.
- Verifying Open Graph metadata and canonical URLs.
- Checking sitemap and robots.txt configuration.
- Verifying analytics and heatmapping remain operational.
- Confirming privacy and consent handling where applicable.
- Documenting final results with supporting screenshots or reports.

**Existing baseline:**

| **Page / Device** | **Performance** | **Accessibility** | **Best Practices** | **SEO** |
|---|---:|---:|---:|---:|
| Single Recipe – Mobile | 58 | 100 | 77 | 91 |
| Recipe Listing – Mobile | 98 | 100 | 77 | 100 |
| Recipe Listing – Desktop | 95 | 100 | 77 | 100 |

**Outstanding work:**

- Repeat Lighthouse tests on the final production deployment.
- Confirm whether the final scores meet the client requirement of 90+.
- Investigate any remaining performance or Best Practices issues.
- Verify analytics event receipt with the analytics owner.
- Document any unmet requirements and communicate them to the team.
- Complete final QA review and sign-off once the evidence is available.

The final assessment should be coordinated with the SEO & Analytics team member to avoid duplicating work.

---

## 16. Updated QA Status and Outstanding Work

| **Area / PR / Issue** | **Current status** | **Follow-up** |
|---|---|---|
| Development environment | VERIFIED | None identified in initial checks |
| Production deployment | VERIFIED | Recheck final deployment before sign-off |
| Homepage Hero – PR #64 | QA PASS | No outstanding issues from tested scope |
| Global Header/Footer – PR #65 | QA PASS | Complete broader navigation regression later |
| Story of FlavorCraft – Issue #49 / PR #67 | QA PASS | No outstanding issues from tested scope |
| Share Your Recipe – Issue #50 / PR #68 | QA checks completed | Final styling review and approval follow-up |
| Favorites – Issue #52 / PR #69 | QA PASS | Core functionality verified |
| Authentication API – Issue #45 / PR #63 | PARTIAL | Complete session, expiry and logout verification |
| Single Recipe responsive styling – Issue #72 | PENDING QA | Test implementation against desktop/mobile requirements |
| Sitemap – PR #62 | PASS | None identified in checks performed |
| robots.txt – PR #62 | PASS | None identified in checks performed |
| Recipe JSON-LD – PR #62 | PARTIAL | Test missing/null-image handling |
| Plausible analytics – PR #62 | NOT VERIFIED | Confirm event receipt with analytics owner |
| Final Lighthouse/SEO – Issue #55 | UPCOMING | Repeat audits and document final results |
| Automated testing | NOT CONFIGURED | Discuss with developers |
| Prettier | NOT CONFIGURED AS A SCRIPT | Confirm formatting procedure |

### Updated Priority Follow-up Items

1. **Authentication:** Complete the remaining session restoration, expired-token and logout checks for Issue #45.
2. **Single Recipe responsive styling:** QA Issue #72 once the implementation is ready for review.
3. **Share Your Recipe section:** Follow up on the outstanding visual review and approval.
4. **Recipe JSON-LD:** Test a recipe with a missing/null image and verify safe structured-data output.
5. **Plausible analytics:** Obtain confirmation that expected events are received in the analytics dashboard.
6. **Final Lighthouse verification:** Repeat audits after the remaining implementation work has been merged and deployed.
7. **Recipe data and images:** Continue distinguishing shared API test data from frontend display defects.
8. **Environment configuration:** Follow up on Prettier procedures, automated testing and the non-blocking npm/ESLint warnings.

---

## 17. Updated Verification Summary – 17 December 2026

The initial development environment was successfully cloned, installed and started locally. Both development and production builds were verified successfully, and the configured ESLint command completed without displaying errors or warnings.

Production deployment accessibility and automatic deployment were also independently verified. Multiple successful preview and production deployments were confirmed through the Vercel dashboard.

The live application has progressed beyond the initial starter page and now includes dynamically rendered recipe cards, individual recipe pages, search, category filtering and Favorites functionality.

Additional QA has been completed on several homepage and shared-component changes. The Homepage Hero (PR #64), Global Header and Footer (PR #65), and Story of FlavorCraft section (Issue #49 / PR #67) passed the responsive and interaction checks performed within their respective scopes.

The Favorites functionality, initially reported as failing, was subsequently implemented and retested successfully through PR #69. Adding and removing recipes, localStorage persistence, Favorites page updates and the empty state all passed the manual checks performed.

The Share Your Recipe section (Issue #50 / PR #68) was also tested across desktop, tablet and mobile viewports. The implemented section passed the checks performed, although final visual review and approval remained outstanding.

Authentication API and session management (Issue #45 / PR #63) have been reviewed at implementation level. Additional functional testing is still required before full QA approval.

Technical SEO checks confirmed that the production sitemap and robots.txt load correctly. Recipe JSON-LD was found in the inspected recipe page, and a DOM check confirmed one JSON-LD script element. Handling of recipes without images and receipt of Plausible analytics events remain unverified.

Earlier Lighthouse testing showed strong Accessibility scores and good performance on the recipe listing page. However, the mobile Single Recipe page received a lower Performance score of 58, and Best Practices scored 77 across the recorded audits. These results must be reassessed during final Lighthouse verification.

The next QA activities include reviewing the responsive Single Recipe implementation, completing authentication checks, following up on outstanding visual review, and supporting final Lighthouse and SEO verification.

**This document records QA verification performed to date. It does not represent final QA approval or sign-off for the completed application.**
