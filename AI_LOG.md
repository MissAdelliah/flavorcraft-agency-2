# AI Log

This file documents significant AI usage in the project. An entry is added for each AI usage.

There are two ways to add your AI usage:

1. If you use AI while working on an assigned task, update AI_LOG.md within your existing working branch.
2. If you forgot to document your AI usage and your original pull request has already been merged, create a separate documentation branch.

## Entry Template

### DD-MM-YYYY | Name | AI tool

- **Task:**
- **Used for:**
- **Changes made:**
- **Link:** issue or PR

---

## Entries

### 01-12-2026 | Tomine | Claude

- **Task:** Write SEO and Analytics documentation in SEO_AND_ANALYTICS.md
- **Used for:** Insight into common practices for content and structure of this documentation. Received a suggested structure of sections that I followed.
- **Changes made:** Structured and filled out the contents of the documentation
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/25

### 01-12-2026 | Priscilla | Claude.ai

- **Task:** #18 - Implement Noroff Recipe API Integration
- **Used for:** - Code check for types, and help with adding more types if necessary
- **Changes made:** - Added a few more types, and fixed a few typos
- **Link:** AI-chat: https://claude.ai/share/2cf30ac7-bf92-4a33-a8b9-26fdd7d4e2b4 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/24

### 01-12-2026 | Priscilla | Claude.ai

- **Task:** #18 - Implement Noroff Recipe API Integration
- **Used for:** - Code check for API calls
- **Changes made:** - Add BASE_URL in separate file, cache API response (for 1h) for better Lighthouse Performance score and fewer API requests
- **Link:** AI-chat: https://claude.ai/share/0549ac70-c15f-4a03-8ceb-20502aca3406, PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/24

### 03-12-2026 | Nicklas | ChatGPT

- **Task:** #19 - Implement Recipe Search & Filtering Logic
- **Used for:** Guidance, code examples, and test cases using sample recipes.
- **Changes made:** Added and tested reusable functions for case-insensitive title search and filtering by category, ingredient, and dietary tag.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/19

### 04-12-2026 | Nicklas | ChatGPT

- **Task:** #19 - Implement Recipe Search & Filtering Logic
- **Used for:** Integration code examples and code review.
- **Changes made:** Combined the filters in `filterRecipes()`, connected `RecipeBrowser` to the homepage and existing recipe feed, and removed duplicate category options caused by differences in capitalization.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/19

### 03-12-2026 | Tomine | Claude

- **Task:** Write structured data / JSON-LD
- **Used for:** Understanding how to map the ingredients and instructions into correct JSON-LD,including formatting the ingredients, and how to integrate a separate type (@Person) for the author key.
- **Changes made:** Added relevant pieces of code to the SEO Implementations section of the documentation
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/8

### 02.12.2026 | Priscilla | Claude.ai

- Task: #20 - Implement Dynamic Recipe Rendering
- Used for: Basic styling of recipe card while waiting for the design
- Changes made: Added basic styling to the RecipeCard component
- Link to AI chat: https://claude.ai/share/90d3e9e3-7d6b-48a4-a267-d4c78ae93512 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/29

### 02.12.2026 | Priscilla | Claude.ai

- Task: #20 - Implement Dynamic Recipe Rendering
- Used for: Debugging
- Changes made: Made image.url optional with a fallback. Got error because I did not have image as optional, and some of the recipes does not have an image
- Link to AI chat: https://claude.ai/share/c59fe530-fbb9-487e-bc0d-7a26d56ece2b PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/29

### 02.12.2026 | Priscilla | Claude.ai

- Task: #20 - Implement Dynamic Recipe Rendering
- Used for: Checking homepage structure and how to prepare it for adding SearchBar and CategoryFiltering
- Changes made: Not made changes yet, but am aware that changes need to be made when putting everything together
- Link to AI chat: https://claude.ai/share/259a6d39-cbf6-45d3-8ff6-102f7b02a710 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/29

### 03.12.2026 | Priscilla | Claude.ai

- Task: #31 - Implement Single Recipe Page - Core functionality
- Used for: Quickly make a loading spinner animation
- Changes made: Added loading spinner, and learned about how loading.tsx works in Next.js
- Link to AI chat: https://claude.ai/share/d6cd42f6-b35f-43d9-850a-32def2c9ee82 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/34

### 04.12.2026 | Priscilla | Claude.ai

- Task: #31 - Implement Single Recipe Page - Core functionality
- Used for: Error debugging, which resulted in help with displaying ingredients list
- Changes made: Instead of {recipe.ingredients} i mapped over the ingredients array and created a <ul> with a list of the ingredients
- Link to AI chat: https://claude.ai/share/3150d13d-0650-49fa-8973-c4c402e71194 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/34

### 04.12.2026 | Priscilla | Claude.ai

- Task: #31 - Implement Single Recipe Page - Core functionality
- Used for: Understanding the structure of creating the “favorites” button with functionality
- Changes made: I made only the visual “favorite” button component, without any functionality, but gained understanding of what needs to be done when the functionality is implemented
- Link to AI chat: https://claude.ai/share/d1d6bf75-ab12-40ae-b051-2a3d43c1d484
  https://claude.ai/share/fbc5d786-485c-43b1-a608-706e4a2688a1 PR: https://github.com/MissAdelliah/flavorcraft-agency-2/pull/34

### 08-12-2026 | Nicklas | GitHub Copilot

- **Task:** #19 - Fix recipe search and filtering findings in PR #33
- **Used for:** Fixing the homepage build error, category normalization, and recipe data passed to RecipeBrowser.
- **Changes made:** Removed the duplicate RecipeFeed block, trimmed recipe categories before comparison, and mapped recipes to only the fields used by browsing and cards.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/19 and https://github.com/MissAdelliah/flavorcraft-agency-2/pull/33

### 09-12-2026 | Tomine | ChatGPT

- **Task:** Improve SEO and analytics documentation based on feedback on tickets in review.
- **Used for:** Identifying possible technical limitations regarding the SEO and analytics plan.
- **Changes made:** Added relevant suggested technical limitations to SEO_AND_ANALYTICS.md.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/8 and https://github.com/MissAdelliah/flavorcraft-agency-2/issues/25

### 10-12-2026 | Priscilla | Claude.ai

- **Task:** Add styling to RecipeCard component in accordance with the design
- **Used for:** Add styling to match layout from the design. Generate SVG for icons. Add conditional colors on difficulty data.
- **Changes made:** Styling added to the RecipeCard component
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/42

### 11-12-2026 | Tomine | Claude.ai

- **Task:** Implement cookie banner to handle cookie consent according to privacy regulations.
- **Used for:** Understanding how to block loading of Clarity until consent is given.
- **Changes made:** Moved clarity script that was originally in the root layout.tsx to the CookieBanner component. Incorporated js code for communicating consent to Clarity into the script to avoid repetition in code.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/41

### 14-12-2026 | Tomine | ChatGPT

- **Task:** Implement custom events with Plausible.
- **Used for:** Understanding how to implement meaningful custom event for conveyed recipe search in RecipeBrowser without generating too much unnecessary data, when there is no onSumbit event, only onChange events.
- **Changes made:** Added logic to the search inputs onChange function that fires the custom event "Recipe Search Started", to avoid event firing for ever keystroke.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/41

### 11/14-12-2026 | Priscilla | Claude.ai

- **Task:** #45 - Implement Authentication API & Session Management
- **Used for:** Managing task list to suggest next steps after completion of tasks. Build AuthContext for efficiency. Not enough time to spend researching and understanding in depth. Create temporary test page for testing functionality. Add correct documentation to the README file
- **Changes made:** AuthContext.tsx built, README documentation added
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/45

### 11-12-2026 | Nicklas | ChatGPT

- **Task:** #40 - Global Header and Footer
- **Used for:** Guidance on component structure, responsive navigation, accessibility and coordination with existing project dependencies.
- **Changes made:** Implemented reusable Header and Footer components with semantic navigation, active link indicators and keyboard accessibility.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/40

### 14-12-2026 | Nicklas | GitHub Copilot & ChatGPT

- **Task:** #40 - Global Header and Footer
- **Used for:** Assistance with authentication integration, responsive styling, reusable logo implementation, accessibility improvements and code review.
- **Changes made:** Integrated Header and Footer into the root layout, prepared navigation for authentication states, applied global design tokens, created a reusable Logo component and improved mobile touch targets.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/40

### 15-12-2026 | Tomine | Claude.ai

- **Task:** Create a context to ensure local persistence for favorites across several pages.
- **Used for:** To plan and draft the context for favorites, including localstorage management.
- **Changes made:** Implemented a type for FavoritesContext, including "isReady" variable to manage useEffect interactions when saving/updating the list in storage, as well as relevant actions. Structured a loadFavorites function to initially load the favorites into it's state. Put down the first draft of the provider function.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/52

### 15-12-2026 | Priscilla | Claude.ai

- **Task:** Bugfix #45- Implement Authentication API & Session Management
- **Used for:** Solving errors upon npm run lint
- **Changes made:** Resolved lint errors in auth context and login
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/45

### 17-12-2026 | Nicklas | ChatGPT

- **Task:** #43 - Implement Mobile Hamburger Menu
- **Used for:** Assistance with component structure, focus management, scroll locking, responsive styling, debugging and browser testing.
- **Changes made:** Added a mobile menu that reuses the header links, highlights the current page, supports keyboard navigation and respects reduced-motion preferences.
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/43

### 17-12-2026 | Priscilla | Claude.ai

- **Task:** #72 - Implement Single Recipe Page
- **Used for:** Assistance with creating the reviews section, and correct styling of Instructions bullet points and time overview section (prep-time, cook time, total time, servings)
- **Changes made:** Added styling and review section in accordance to Figma design
- **Link:** https://github.com/MissAdelliah/flavorcraft-agency-2/issues/72

### 18-12-2026 | Priscilla | Claude.ai

- **Task:** No specific task, but SEO improvements to increase Lighthouse score (reccomended by Tomine, our SEO and Analytics responsoble)
- **Used for:** Assistance with explaining and finding files to improve in terms of specific Lighthouse score-tasks provided by Tomine
- **Changes made:** 1. Pre-rendered the recipe pages with generateStaticParams (new getAllRecipeIds service). 2. Replaced <img> with next/image in RecipeCard and allowed remote image hosts in next.config.ts. 3. Made the cookie banner fixed so it no longer pushes the page down and causes layout shift.
- **Link:** Ther is no task link, as this was not a task from the backlog, but an urgent task before submission
