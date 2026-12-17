# FlavorCraft Labs – Manual QA Test Plan

**Project:** FlavorCraft Agency 2 – Team Alpha  
**Role:** Quality Assurance Lead  
**QA Responsible:** Julie Thronæs  
**Product Owner:** Monde Sineke  
**Testing Type:** Manual Testing  
**Last Updated:** 17 December 2026  
**Status:** In Progress – Updated throughout development

---

## 1. Test Objectives

The purpose of this test plan is to ensure that the FlavorCraft recipe discovery application works as intended and provides a reliable, accessible and responsive user experience.

Testing will focus on:

- Verifying that all implemented features work correctly.
- Ensuring recipes are fetched and displayed correctly from the Noroff API.
- Testing search, filtering and recipe navigation.
- Verifying that saved recipes persist using localStorage.
- Identifying visual and functional issues across different screen sizes.
- Checking that the implemented interface matches the approved Figma designs.
- Verifying consistency between logged-in and logged-out states where implemented.
- Checking loading states, empty results and error handling.
- Ensuring the application meets the agreed accessibility and usability requirements.
- Supporting final regression, Lighthouse and SEO verification before project delivery.

## 2. Testing Scope

### Features to be tested

| **Feature** | **Testing focus** |
|---|---|
| Recipe feed | Recipes load and display correctly |
| Search | Search returns relevant results |
| Category filtering | Correct recipes are displayed when filters are applied |
| Recipe details | Correct recipe information is displayed |
| Ingredients and instructions | Content is complete and readable |
| Favorites | Recipes can be saved and removed |
| LocalStorage | Favorites remain saved after refreshing |
| Navigation | Links and navigation elements work correctly |
| Authentication UI | Login and sign-up interfaces display correctly when available |
| Profile UI | Correct profile options are displayed for each user state |
| Responsive design | Layout works across desktop, tablet and mobile |
| Design consistency | Implemented UI follows the approved Figma designs and style guide |
| API integration | Loading, empty and error states are handled correctly |
| Accessibility | Keyboard navigation, labels and readability |
| SEO and metadata | Metadata, structured data and indexing configuration are correct |
| Analytics | Relevant tracking and consent behaviour are verified during final QA |

### Design coverage

The Figma designs will be used as the visual reference during testing.

The following screens and components will be included where implemented:

- Desktop homepage, including logged-in and logged-out states.
- Mobile homepage.
- Desktop navigation and footer.
- Mobile navigation menu, including logged-in and logged-out states.
- Search overlay on mobile.
- Recipe cards and featured meals.
- Single Recipe page.
- Profile page, including logged-in and logged-out states.
- Favorites page and its empty state.
- Login and sign-up screens.
- Shared UI components, including buttons, input fields, icons and navigation elements.

Testing will also consider the client persona's main usage scenarios: discovering recipes on a mobile device and following recipes on a tablet or iPad while cooking.

### Out of scope

- Backend API development and maintenance.
- Automated testing implementation.
- Analytics configuration and implementation.

These may be handled separately by the relevant team members. QA may still verify the behaviour and results of implemented analytics and SEO solutions during final project verification.

## 3. Testing Approach

Manual testing will be performed throughout the development process rather than being postponed until the final sprint.

The QA process will follow these steps:

1. Review the implemented feature and its acceptance criteria.
2. Compare the implemented interface with the approved Figma designs where relevant.
3. Test the feature using the relevant test cases.
4. Record the results as Pass, Fail or Blocked.
5. Report any discovered bugs through GitHub Issues.
6. Notify the responsible developer.
7. Retest the feature after a fix has been implemented.
8. Provide QA approval when the feature meets its requirements.

Testing will be performed against merged changes or agreed preview deployments where possible. A feature should not be considered fully verified solely because its implementation checklist has been completed.

## 4. Test Environment

Testing has been performed using:

| **Environment** | **Purpose** |
|---|---|
| macOS | Operating system |
| Google Chrome | Primary browser testing |
| Chrome DevTools | Responsive and device emulation |
| Desktop | Desktop layout testing |
| Tablet / iPad | Tablet layout and cooking-use testing |
| Mobile | Mobile layout and touch interaction testing |
| Google Lighthouse | Performance, accessibility and SEO audits |
| Figma | Visual comparison against approved designs |
| VS Code / Terminal | Local development and environment verification |

### Browser coverage

| **Browser** | **Priority** |
|---|---|
| Google Chrome | Primary |
| Safari | Secondary – to be confirmed |
| Mozilla Firefox | Secondary – to be confirmed |

Additional browsers may be tested where possible.

### Viewport coverage

| **Device Category** | **Viewport Width** |
|---|---:|
| Mobile | 375px |
| Tablet | 768px |
| Desktop | 1440px |

These are proposed test viewport sizes and may be adjusted based on the team's agreed device coverage. Additional responsive checks have also been performed at other widths, including 440px.

## 5. Manual Test Cases

Test results should be recorded as:

- **Not Run:** Testing has not yet been performed.
- **Pass:** Feature works as expected.
- **Fail:** Feature does not work as expected.
- **Blocked:** Testing cannot continue due to another issue or dependency.

### 5.1 Recipe Feed and API

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-001 | Open the application | Homepage loads successfully | Not Run |
| QA-002 | Load the recipe feed | Recipes are retrieved and displayed from the API | Not Run |
| QA-003 | Check recipe cards | Correct recipe images, titles and available information are displayed | Not Run |
| QA-004 | Simulate an API loading delay | Loading indicator or appropriate loading state appears | Not Run |
| QA-005 | Simulate an API failure | A suitable error message is displayed | Not Run |
| QA-006 | Test an empty recipe response | An appropriate empty state is displayed | Not Run |

### 5.2 Search and Filtering

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-007 | Search for an existing recipe | Relevant search results are displayed | Pass |
| QA-008 | Search using partial text | Matching results are displayed where supported | Not Run |
| QA-009 | Search for a nonexistent recipe | An appropriate no-results message appears | Not Run |
| QA-010 | Clear the search field | The full recipe feed is restored | Not Run |
| QA-011 | Apply a category filter | Only matching recipes are displayed | Pass |
| QA-012 | Remove an active filter | The recipe feed updates accordingly | Not Run |
| QA-013 | Combine search and filtering | Results match both active criteria | Pass |

**QA notes:** Search and category filtering were tested together. A search for a recipe that did not belong to the selected category correctly returned no matching results.

### 5.3 Recipe Details

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-014 | Open a recipe card | The correct recipe detail page opens | Pass |
| QA-015 | Check recipe information | Title, image and available metadata are correct | Not Run |
| QA-016 | Check ingredients | Ingredient information is displayed correctly | Not Run |
| QA-017 | Check cooking instructions | Instructions are complete and readable | Not Run |
| QA-018 | Navigate back to the recipe feed | User can return to the recipe listing | Not Run |

**QA notes:** Recipe detail pages were checked for navigation and reload behaviour. Individual recipe pages loaded after refreshing, and the not-found route was also checked. Further detailed verification is required for the final responsive styling under Issue #72.

### 5.4 Favorites and LocalStorage

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-019 | Add a recipe to favorites | Recipe is successfully saved | Pass |
| QA-020 | Remove a recipe from favorites | Recipe is removed from the saved list | Pass |
| QA-021 | Refresh the application | Previously saved favorites remain available | Pass |
| QA-022 | Open the favorites page | Saved recipes are displayed correctly | Pass |
| QA-023 | Open favorites with no saved recipes | An appropriate empty state is displayed | Pass |

**QA notes:** Favorites functionality was tested following the implementation in PR #69 / Issue #52. Recipes could be added and removed, the Favorites page updated accordingly, and saved recipes remained available after a hard refresh. Removing all saved recipes correctly displayed the empty state.

### 5.5 Navigation and Responsive Design

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-024 | Test navigation links | Links navigate to the correct pages | Pass |
| QA-025 | Test mobile navigation | Navigation works correctly on smaller screens | Pass |
| QA-026 | Test desktop layout | Content displays correctly without unwanted overflow | Pass – selected components |
| QA-027 | Test tablet layout | Components adjust appropriately to the screen size | Pass – selected components |
| QA-028 | Test mobile layout | Content is readable and usable on mobile | Pass – selected components |
| QA-029 | Test interactive elements on mobile | Buttons and controls are usable with touch input | Not Run |
| QA-040 | Test the layout at the agreed viewport sizes | Layout adapts correctly at mobile, tablet and desktop widths | Not Run |
| QA-041 | Test mobile menu interaction | Menu opens, closes and provides access to the available navigation links | Pass |
| QA-042 | Test navigation in logged-in and logged-out states | Correct navigation options are displayed for each user state | Not Run |

**QA notes:** Header and footer navigation, mobile and tablet navigation, active page indicators and keyboard focus were checked during earlier PR reviews. Responsive checks have been performed on selected components, including recipe cards and the Story of FlavorCraft section. These results do not replace a complete responsive regression test of the finished application.

### 5.6 Design and UI Consistency

The approved Figma designs and style guide will be used as visual references. Tests should be performed as the corresponding screens are implemented.

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-043 | Compare desktop homepage with Figma | Main layout, imagery, content sections and spacing follow the approved design | Not Run |
| QA-044 | Compare mobile homepage with Figma | Mobile layout and content hierarchy follow the approved design | Not Run |
| QA-045 | Check desktop navigation | Logo, navigation links, search and profile/login options are displayed consistently with the design | Pass – selected components |
| QA-046 | Check mobile navigation menu | Menu items, icons, spacing and logged-in/logged-out states match the design | Pass – selected components |
| QA-047 | Check mobile search overlay | Search field and close control are displayed and usable | Not Run |
| QA-048 | Check recipe cards and featured meals | Images, titles, metadata, icons and visual hierarchy are consistent with the design | Not Run |
| QA-049 | Check profile page | Profile heading, introductory text and available actions follow the relevant design | Not Run |
| QA-050 | Check favorites empty state | Empty-state message, supporting text and browse action are displayed as designed | Pass – functional state |
| QA-051 | Check login and sign-up screens | Form layout, input fields, buttons and available sign-in options follow the designs | Not Run |
| QA-052 | Check footer | Footer layout, links and content display correctly across supported screen sizes | Pass – selected components |
| QA-053 | Check shared UI components | Buttons, icons, input fields, colours, typography and spacing are consistent with the style guide | Not Run |
| QA-054 | Check visual consistency across pages | Shared components maintain a consistent appearance throughout the application | Not Run |

**Outstanding visual QA:** The Share Your Recipe section under Issue #50 has been checked on the deployed application at mobile and desktop sizes. The section is present, but the final styling still appears incomplete compared with the intended design. This has been communicated and should be reviewed before considering the visual work fully approved. The CTA is intentionally non-functional because the recipe submission flow is outside the current implementation scope. It should not be treated as a working submission link or exposed as a functional entry point before the appropriate user flow is available.

### 5.7 Accessibility and Usability

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-030 | Navigate using the keyboard | Interactive elements can be accessed using the keyboard | Pass – selected components |
| QA-031 | Check form labels and inputs | Inputs have appropriate labels or accessible names | Not Run |
| QA-032 | Check image alternative text | Meaningful images have appropriate alt text | Not Run |
| QA-033 | Check text contrast | Text is sufficiently distinguishable from its background | Not Run |
| QA-034 | Check focus indicators | Keyboard focus is visibly identifiable | Pass – selected components |
| QA-055 | Check touch target usability | Interactive controls are comfortable to use on mobile and tablet | Not Run |
| QA-056 | Check text readability on smaller screens | Text remains readable without unnecessary zooming or horizontal scrolling | Not Run |

### 5.8 Final Quality Checks

| **ID** | **Test** | **Expected Result** | **Status** |
|---|---|---|---|
| QA-035 | Perform regression testing | Previously working features continue to work after updates | Not Run |
| QA-036 | Run Lighthouse audit | Performance, Accessibility and SEO scores reach the agreed target of 90+ | In Progress |
| QA-037 | Check recipe page metadata | Dynamic titles and descriptions are correct | Pass – initial verification |
| QA-038 | Check Recipe JSON-LD | Structured recipe data is present and valid | Pass – initial verification |
| QA-039 | Check Open Graph metadata | Appropriate social sharing metadata is present | Pass – initial verification |

**QA notes:** Initial checks confirmed that the production sitemap and robots.txt were accessible. Recipe JSON-LD was found in the recipe page source, and a DOM check confirmed one JSON-LD script on the inspected page. These checks should be repeated against the final production deployment.

## 6. Environment and Build Verification

The development environment was verified on 28 November 2026.

| **Check** | **Result** |
|---|---|
| Clean repository clone | Pass |
| `npm ci` | Pass |
| Dependency audit | Pass – 0 vulnerabilities reported at the time of testing |
| Development server startup | Pass |
| Production build (`npm run build`) | Pass |
| Production server startup (`npm run start`) | Pass |
| Initial browser rendering | Pass |
| ESLint (`npm run lint`) | Pass – no errors or warnings reported in the completed check |

Additional observations:

- Prettier was installed, but no dedicated formatting script was configured.
- No automated testing framework or test script was identified.
- The project uses Next.js, React, TypeScript and Tailwind CSS.
- Some production build and dependency output included deprecation or configuration warnings. These should be distinguished from actual build failures.

## 7. Lighthouse Verification – Initial Results

Earlier Lighthouse assessments were performed on the deployed application.

| **Page / Device** | **Performance** | **Accessibility** | **Best Practices** | **SEO** |
|---|---:|---:|---:|---:|
| Single Recipe – Mobile | 58 | 100 | 77 | 91 |
| Recipe Listing – Mobile | 98 | 100 | 77 | 100 |
| Recipe Listing – Desktop | 95 | 100 | 77 | 100 |

The initial results show that accessibility and SEO scores were strong on the tested pages. Performance on the mobile Single Recipe page and Best Practices across the tested pages require further attention.

These results are an earlier reference point, not final sign-off. Final Lighthouse verification should be repeated after the remaining implementation work has been merged and deployed.

## 8. Bug Reporting Procedure

All identified bugs should be documented using GitHub Issues.

Each bug report should include:

- **Title:** Short description of the issue.
- **Environment:** Browser, device and screen size.
- **Steps to reproduce:** Instructions for recreating the issue.
- **Expected result:** What should happen.
- **Actual result:** What happened instead.
- **Severity:** Critical, High, Medium or Low.
- **Screenshots:** Include where relevant. For visual issues, include a screenshot of the implementation and, where useful, the corresponding Figma reference.

| **Severity** | **Description** |
|---|---|
| Critical | Application crashes or essential functionality is completely unavailable |
| High | Major functionality is broken with no reasonable workaround |
| Medium | Functionality behaves incorrectly but a workaround exists |
| Low | Minor visual, cosmetic or usability issue |

Once a developer has addressed the issue, QA should retest it and update the issue accordingly.

## 9. Current QA Progress and Outstanding Work

### Completed QA activities

- Environment and build verification completed.
- PR #64 – Homepage Hero: responsive and visual checks completed; QA passed.
- PR #65 – Global Header/Footer: navigation, responsive behaviour and keyboard focus checked; QA passed.
- PR #67 – Story of FlavorCraft: desktop, tablet and mobile layout checked; QA passed.
- PR #66 – ESLint fix: lint and production build checks passed.
- PR #69 / Issue #52 – Favorites functionality: adding, removing, persistence and empty state tested; QA passed.
- PR #59 / Issue #42 – Recipe card styling: selected responsive layouts and recipe navigation checked. A previous issue with the favorite button was subsequently addressed by the Favorites implementation.
- PR #62 – SEO and analytics: initial sitemap, robots.txt and Recipe JSON-LD checks completed. Analytics verification requires confirmation against the final deployed implementation.

### Current assigned issues

**Issue #50 – Implement Homepage: Share Your Recipe Section**

- The merged implementation has been checked on the deployed application.
- The section is visible on mobile and desktop.
- The final visual styling still appears incomplete compared with the intended design.
- The CTA is intentionally non-functional because recipe submission is outside the current scope.
- Further visual review is needed before final QA sign-off.

**Issue #72 – Implement Single Recipe Page: Responsive Styling**

- Assigned for QA review.
- The implementation needs to be checked against the agreed desktop and mobile Figma designs.
- Testing should cover recipe information, ingredients, instructions, the existing Favorites button, loading/error/not-found states and responsive behaviour.
- Existing functionality, metadata and Recipe JSON-LD should remain unaffected.
- QA sign-off is still outstanding until the implementation has been tested.

### Upcoming final verification

**Issue #55 – Conduct Final Lighthouse Verification & SEO QA**

This issue is currently assigned to the SEO & Analytics team member. QA coordination and final review may be required when the final verification phase begins.

Relevant QA responsibilities may include:

- Reviewing final Lighthouse results.
- Checking desktop and mobile behaviour on the production deployment.
- Reviewing accessibility and usability findings.
- Supporting final regression testing.
- Reviewing unresolved issues and communicating any blockers.
- Contributing to final QA sign-off.

Final verification depends on the remaining implementation work and the final production deployment.

### Other outstanding dependencies

- Issue #26 – High-Fidelity UI Design: final design handover and remaining design deliverables.
- Remaining implementation and integration work from the development team.
- Final review of the Share Your Recipe section and other outstanding visual differences.
- Final Lighthouse, SEO and analytics verification.

## 10. QA Sign-off Criteria

A feature can receive QA approval when:

- All relevant test cases have been completed.
- No unresolved critical or high-severity bugs remain.
- Expected functionality works correctly.
- Responsive behaviour has been checked.
- The implemented UI has been compared with the approved designs where applicable.
- Relevant loading, empty and error states have been tested.
- Any discovered issues have been documented.
- Changes have been tested against the correct merged or deployed version.

Final project sign-off requires a completed regression test and verification of the agreed project requirements.

## 11. Test Plan Maintenance

This document will be updated throughout the three sprints.

New test cases may be added as features are implemented, and existing test cases may be adjusted when requirements change.

Test results and outstanding issues will be tracked throughout development to support the final QA review and project delivery.
