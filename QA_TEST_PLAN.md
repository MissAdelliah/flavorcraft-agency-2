# FlavorCraft Labs – Manual QA Test Plan

**Project:** FlavorCraft Agency 2 – Team Alpha  
**Role:** Quality Assurance Lead  
**QA Responsible:** Julie Thronæs  
**Product Owner:** Monde Sineke  
**Testing Type:** Manual Testing  
**Status:** Draft – To be updated throughout development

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
- Verifying consistency between logged-in and logged-out states.
- Checking loading states, empty results and error handling.
- Ensuring the application meets the agreed accessibility and usability requirements.

## 2. Testing Scope

### Features to be tested

| Feature | Testing focus |
|---|---|
| Recipe feed | Recipes load and display correctly |
| Search | Search returns relevant results |
| Category filtering | Correct recipes are displayed when filters are applied |
| Recipe details | Correct recipe information is displayed |
| Ingredients and instructions | Content is complete and readable |
| Favorites | Recipes can be saved and removed |
| LocalStorage | Favorites remain saved after refreshing |
| Navigation | Links and navigation elements work correctly |
| Authentication UI | Login and sign-up interfaces display correctly |
| Profile UI | Correct profile options are displayed for each user state |
| Responsive design | Layout works across desktop, tablet and mobile |
| Design consistency | Implemented UI follows the approved Figma designs and style guide |
| API integration | Loading, empty and error states are handled correctly |
| Accessibility | Keyboard navigation, labels and readability |

### Design coverage

The Figma designs will be used as the visual reference during testing.

The following screens and components will be included where implemented:

- Desktop homepage, including logged-in and logged-out states.
- Mobile homepage.
- Desktop navigation and footer.
- Mobile navigation menu, including logged-in and logged-out states.
- Search overlay on mobile.
- Recipe cards and featured meals.
- Profile page, including logged-in and logged-out states.
- Favorites page and its empty state.
- Login and sign-up screens.
- Shared UI components, including buttons, input fields, icons and navigation elements.

Testing will also consider the client persona's main usage scenarios: discovering recipes on a mobile device and following recipes on a tablet or iPad while cooking.

### Out of scope

- Backend API development and maintenance.
- Automated testing implementation.
- Analytics configuration and implementation.

These may be checked separately by the relevant team members.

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

## 4. Test Environment

Testing will be performed using:

| Environment | Purpose |
|---|---|
| Google Chrome | Primary browser testing |
| Chrome DevTools | Responsive and device emulation |
| Desktop | Desktop layout testing |
| Tablet / iPad | Tablet layout and cooking-use testing |
| Mobile | Mobile layout and touch interaction testing |
| Google Lighthouse | Performance, accessibility and SEO audits |
| Figma | Visual comparison against approved designs |

### Browser coverage

| Browser | Priority |
|---|---|
| Google Chrome | Primary |
| Safari | Secondary (to be confirmed) |
| Mozilla Firefox | Secondary (to be confirmed) |

Additional browsers may be tested where possible.

### Viewport coverage

| Device Category | Viewport Width |
|---|---|
| Mobile | 375px |
| Tablet | 768px |
| Desktop | 1440px |

These are proposed test viewport sizes and may be adjusted based on the team's agreed device coverage.

## 5. Manual Test Cases

Test results should be recorded as:

- **Not Run:** Testing has not yet been performed.
- **Pass:** Feature works as expected.
- **Fail:** Feature does not work as expected.
- **Blocked:** Testing cannot continue due to another issue or dependency.

### 5.1 Recipe Feed and API

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-001 | Open the application | Homepage loads successfully | Not Run |
| QA-002 | Load the recipe feed | Recipes are retrieved and displayed from the API | Not Run |
| QA-003 | Check recipe cards | Correct recipe images, titles and available information are displayed | Not Run |
| QA-004 | Simulate an API loading delay | Loading indicator or appropriate loading state appears | Not Run |
| QA-005 | Simulate an API failure | A suitable error message is displayed | Not Run |
| QA-006 | Test an empty recipe response | An appropriate empty state is displayed | Not Run |

### 5.2 Search and Filtering

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-007 | Search for an existing recipe | Relevant search results are displayed | Not Run |
| QA-008 | Search using partial text | Matching results are displayed where supported | Not Run |
| QA-009 | Search for a nonexistent recipe | An appropriate no-results message appears | Not Run |
| QA-010 | Clear the search field | The full recipe feed is restored | Not Run |
| QA-011 | Apply a category filter | Only matching recipes are displayed | Not Run |
| QA-012 | Remove an active filter | The recipe feed updates accordingly | Not Run |
| QA-013 | Combine search and filtering | Results match both active criteria | Not Run |

### 5.3 Recipe Details

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-014 | Open a recipe card | The correct recipe detail page opens | Not Run |
| QA-015 | Check recipe information | Title, image and available metadata are correct | Not Run |
| QA-016 | Check ingredients | Ingredient information is displayed correctly | Not Run |
| QA-017 | Check cooking instructions | Instructions are complete and readable | Not Run |
| QA-018 | Navigate back to the recipe feed | User can return to the recipe listing | Not Run |

### 5.4 Favorites and LocalStorage

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-019 | Add a recipe to favorites | Recipe is successfully saved | Not Run |
| QA-020 | Remove a recipe from favorites | Recipe is removed from the saved list | Not Run |
| QA-021 | Refresh the application | Previously saved favorites remain available | Not Run |
| QA-022 | Open the favorites page | Saved recipes are displayed correctly | Not Run |
| QA-023 | Open favorites with no saved recipes | An appropriate empty state is displayed | Not Run |

### 5.5 Navigation and Responsive Design

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-024 | Test navigation links | Links navigate to the correct pages | Not Run |
| QA-025 | Test mobile navigation | Navigation works correctly on smaller screens | Not Run |
| QA-026 | Test desktop layout | Content displays correctly without unwanted overflow | Not Run |
| QA-027 | Test tablet layout | Components adjust appropriately to the screen size | Not Run |
| QA-028 | Test mobile layout | Content is readable and usable on mobile | Not Run |
| QA-029 | Test interactive elements on mobile | Buttons and controls are usable with touch input | Not Run |
| QA-040 | Test the layout at the agreed viewport sizes | Layout adapts correctly at mobile, tablet and desktop widths | Not Run |
| QA-041 | Test mobile menu interaction | Menu opens, closes and provides access to the available navigation links | Not Run |
| QA-042 | Test navigation in logged-in and logged-out states | Correct navigation options are displayed for each user state | Not Run |

### 5.6 Design and UI Consistency

The approved Figma designs and style guide will be used as visual references. Tests should be performed as the corresponding screens are implemented.

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-043 | Compare desktop homepage with Figma | Main layout, imagery, content sections and spacing follow the approved design | Not Run |
| QA-044 | Compare mobile homepage with Figma | Mobile layout and content hierarchy follow the approved design | Not Run |
| QA-045 | Check desktop navigation | Logo, navigation links, search and profile/login options are displayed consistently with the design | Not Run |
| QA-046 | Check mobile navigation menu | Menu items, icons, spacing and logged-in/logged-out states match the design | Not Run |
| QA-047 | Check mobile search overlay | Search field and close control are displayed and usable | Not Run |
| QA-048 | Check recipe cards and featured meals | Images, titles, metadata, icons and visual hierarchy are consistent with the design | Not Run |
| QA-049 | Check profile page | Profile heading, introductory text and available actions follow the relevant design | Not Run |
| QA-050 | Check favorites empty state | Empty-state message, supporting text and browse action are displayed as designed | Not Run |
| QA-051 | Check login and sign-up screens | Form layout, input fields, buttons and available sign-in options follow the designs | Not Run |
| QA-052 | Check footer | Footer layout, links and content display correctly across supported screen sizes | Not Run |
| QA-053 | Check shared UI components | Buttons, icons, input fields, colours, typography and spacing are consistent with the style guide | Not Run |
| QA-054 | Check visual consistency across pages | Shared components maintain a consistent appearance throughout the application | Not Run |

### 5.7 Accessibility and Usability

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-030 | Navigate using the keyboard | Interactive elements can be accessed using the keyboard | Not Run |
| QA-031 | Check form labels and inputs | Inputs have appropriate labels or accessible names | Not Run |
| QA-032 | Check image alternative text | Meaningful images have appropriate alt text | Not Run |
| QA-033 | Check text contrast | Text is sufficiently distinguishable from its background | Not Run |
| QA-034 | Check focus indicators | Keyboard focus is visibly identifiable | Not Run |
| QA-055 | Check touch target usability | Interactive controls are comfortable to use on mobile and tablet | Not Run |
| QA-056 | Check text readability on smaller screens | Text remains readable without unnecessary zooming or horizontal scrolling | Not Run |

### 5.8 Final Quality Checks

| ID | Test | Expected Result | Status |
|---|---|---|---|
| QA-035 | Perform regression testing | Previously working features continue to work after updates | Not Run |
| QA-036 | Run Lighthouse audit | Performance, Accessibility and SEO scores reach the agreed target of 90+ | Not Run |
| QA-037 | Check recipe page metadata | Dynamic titles and descriptions are correct | Not Run |
| QA-038 | Check Recipe JSON-LD | Structured recipe data is present and valid | Not Run |
| QA-039 | Check Open Graph metadata | Appropriate social sharing metadata is present | Not Run |

## 6. Bug Reporting Procedure

All identified bugs should be documented using GitHub Issues.

Each bug report should include:

- **Title:** Short description of the issue.
- **Environment:** Browser, device and screen size.
- **Steps to reproduce:** Instructions for recreating the issue.
- **Expected result:** What should happen.
- **Actual result:** What happened instead.
- **Severity:** Critical, High, Medium or Low.
- **Screenshots:** Include where relevant. For visual issues, include a screenshot of the implementation and, where useful, the corresponding Figma reference.

| Severity | Description |
|---|---|
| Critical | Application crashes or essential functionality is completely unavailable |
| High | Major functionality is broken with no reasonable workaround |
| Medium | Functionality behaves incorrectly but a workaround exists |
| Low | Minor visual, cosmetic or usability issue |

Once a developer has addressed the issue, QA should retest it and update the issue accordingly.

## 7. QA Sign-off Criteria

A feature can receive QA approval when:

- All relevant test cases have been completed.
- No unresolved critical or high-severity bugs remain.
- Expected functionality works correctly.
- Responsive behaviour has been checked.
- The implemented UI has been compared with the approved designs where applicable.
- Relevant loading, empty and error states have been tested.
- Any discovered issues have been documented.

Final project sign-off requires a completed regression test and verification of the agreed project requirements.

## 8. Test Plan Maintenance

This document will be updated throughout the three sprints.

New test cases may be added as features are implemented, and existing test cases may be adjusted when requirements change.

Test results and outstanding issues will be tracked throughout development to support the final QA review and project delivery.
