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