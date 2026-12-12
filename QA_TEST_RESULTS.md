## Development Environment Verification & QA Results

**Project:** FlavorCraft Labs – Team Alpha  
**QA Lead:** Julie Thronæs  
**Initial verification date:** 28 November 2026  
**Latest testing update:** 12 December 2026  
**Environment:** macOS, VS Code, Google Chrome  
**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app)

---

## 1. Installation Verification

| Test | Result | Notes |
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

| Tool | Configuration | Status |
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

| Command | Purpose |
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

**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app)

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

**Production URL:** [https://flavorcraft-agency-2.vercel.app](https://flavorcraft-agency-2.vercel.app)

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

Some recipes currently returned and displayed by the application appear to contain test or placeholder content rather than complete recipes.

Examples include:

- Generic titles such as "Test" and "test".
- Placeholder descriptions, ingredients and instructions.
- Missing recipe images.

These observations may be related to the recipe data returned by the API or the test entries currently available. The underlying cause has not yet been confirmed.

**Important:** These findings should be treated as data-quality observations until the API responses and frontend handling have been investigated. They should not automatically be classified as frontend implementation defects.

### 9.5 Functional Test Summary

| Area | Observation | Result |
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

| Category | Score |
|---|---:|
| Performance | 58 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 91 |

### 10.2 Mobile – Recipe Listing Page

| Category | Score |
|---|---:|
| Performance | 98 |
| Accessibility | 100 |
| Best Practices | 77 |
| SEO | 100 |

### 10.3 Desktop – Recipe Listing Page

| Category | Score |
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

## 11. Overall QA Status and Outstanding Work

The following table summarises the current verification status based on the tests performed so far.

| Area | Current Status |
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

**This document records QA verification performed to date. It does not represent final QA approval or sign-off for the completed application.**
