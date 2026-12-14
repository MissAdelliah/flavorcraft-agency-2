# flavorcraft-agency-2 Team Alpha

Description:
A recipe discovery web application developed for FlavorCraft Labs as part of Noroff's Agency 2 course. The application aims to reduce food waste and simplify recipe discovery through intuitive search, filtering and a distraction-free cooking experience.

Product Owner: Monde Sineke

## Project Links

- [Noroff API Documentation](https://docs.noroff.dev/)
- [Recipe Book API](https://v2.api.noroff.dev/recipe-book/recipes)
- [Figma – Client Design Reference](https://www.figma.com/design/FAGzx9gqzNiLzP17GTyMQ1/Smart-Recipe-Book-Design?node-id=0-1&t=6xM4B1kADaljVm83-1)
- Team Figma Design: (https://www.figma.com/design/GEcU5wTsvtKA4qcJuANcV9/flavorcraft?node-id=0-1&t=rv71A1LM9GEsDKcL-1) (https://www.figma.com/design/GEcU5wTsvtKA4qcJuANcV9/flavorcraft?node-id=3-9&t=wMu6O9VmOGewVF3y-1)
- GitHub Projects: (https://github.com/users/MissAdelliah/projects/11)
- Live Application: [FlavorCraft Labs](https://flavorcraft-agency-2.vercel.app/) |

## Design System & UI Customization

The client has provided a preliminary Figma design as a baseline reference.
The provided design must not be directly replicated. The team is expected to develop its own visual identity, design system and user experience based on customer interviews, research findings and client requirements.
The final design should prioritise accessibility, responsiveness, usability and a distraction-free recipe discovery experience.

## Team Members

Name - Role - GitHub

- Silje Reppe | Scrum | MissAdelliah
- Julie Thronæs | QA | juliethron
- Anthony Apicella | Designer
- Priscilla Neeraas | Developer
- Nicklas Øen | Developer
- Tomine Rønningen Haug | SEO & Analytics | tominehaug

## Features

- Recipe feed, text search and category filtering
- Individual recipe pages with ingredients and instructions
- Saved recipes using localStorage
- Responsive and accessible design
- Dynamic metadata, Open Graph and Recipe JSON-LD
- Analytics and heatmapping
- Registration and login with the Noroff API

## Tech Stack

| Tool               | Technology                |
| ------------------ | ------------------------- |
| Framework          | Next.js (React)           |
| Language           | TypeScript                |
| Styling            | Tailwind                  |
| Package manager    | npm                       |
| API                | Noroff Recipe Book API v2 |
| Design             | Figma                     |
| Version control    | Git & GitHub              |
| Project management | GitHub Projects           |
| Performance        | Google Lighthouse         |
| Testing            | Manual testing            |
| Analytics          | Plausible,                |
|                    | Google Search Console,    |
|                    | Microsoft Clarity         |
| Deployment         | Vercel                    |

### Production

| Package | Purpose                              |
| ------- | ------------------------------------ |
| Next.js | Framework, routing, server rendering |
| React   | UI library                           |

### Development

| Package      | Purpose                           |
| ------------ | --------------------------------- |
| TypeScript   | Type safety                       |
| Tailwind CSS | Utility-first styling             |
| ESlint       | Finds bugs, enforces code quality |
| Prettier     | Consistent formatting             |

### Code quality

- ESLint: `npm run lint`
- Prettier: runs automatically on save

### Routing and state management

- Routing: Next.js App router (`/`, `/recipes/[id]`, `/favorites`)
- State: React context for favorites, saved in localStorage
- Authentication: React context (`AuthContext`), see the Authentication section

### API integration

- Native `fetch` in server components
- Login and register calls run in the browser (cloent components)
- All calls in `src/services/api`

## Project Folder Structure

The project follows a modular folder structure based on content introduced in the Agency 2 course material.
The proposed structure is subject to the team's final framework and technology stack decisions.

```text
flavorcraft-agency-2/

├── public/
│
├── src/
│   ├── app/               Routes (Next.js App Router)
│   │   ├── favorites/         Saved recipes
│   │   ├── recipes/           All recipes
│   │   │   └── [id]/              Single recipe
│   │   └── page.tsx           Landing page
│   ├── assets/            Logo, favicon
│   │
│   ├── components/
│   │   ├── favorites/
│   │   ├── home/
│   │   ├── recipes/
│   │   ├── search/
│   │   └── ui/                Header, Footer
│   │
│   ├── context/           AuthContext (login state)
│   │
│   ├── hooks/             useFavorites (localStorage)
│   │
│   ├── services/
│   │   ├── analytics/
│   │   └── api/               All API calls
│   │
│   ├── types/             TypeScript types
│   └── utils/
│       └── seo/
│   │
│
├── .gitignore
├── .prettierrc
├── eslint.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
│
├── AI_LOG.md
├── CLIENT_BRIEF.md
├── CONTRIBUTING.md
├── QA_TEST_PLAN.md
├── WORKFLOW_FRAMEWORK_CONDUCT.md
└── README.md
```

## Conventions

**Naming**

- Components: PascalCase (`RecipeCard.tsx`)
- Hooks: `use` prefix (`useFavorites.tsx`)
- Types: PascalCase (`Recipe`)
- Branches: `feature/name`, `bugfix/name`
- Other files, variables and functions: camelCase

**Architecture**

- All API calls live in `src/services/api`
- Server components by default, `"use client"` only when state or events are needed
- Components grouped by feature in `src/components`
- SEO helpers in `src/utils/seo`, analytics in `src/services/analytics`

## Authentication

Authentication uses the Noroff API (`/auth/register` and `/auth/login`).

### Using the auth state

`AuthProvider` wraps the app in `src/app/layout.tsx`. Components that use it must be client components (`'use client'`).

```tsx
'use client';

import { useAuth } from '@/context/AuthContext';

const { user, isLoading, error, login, register, logout } = useAuth();
```

| Value                                 | Description                                                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `user`                                | `null` when logged out, otherwise `name`, `email`, `avatar` and `banner`                                        |
| `isLoading`                           | `true` while the saved session is checked on page load. Wait for `false` before showing logged-in/logged-out UI |
| `error`                               | The latest API error message from `login()` or `register()`, or `null`                                          |
| `login({ email, password })`          | Returns `true` on success, `false` on failure (see `error`)                                                     |
| `register({ name, email, password })` | Returns `true` on success, `false` on failure (see `error`)                                                     |
| `logout()`                            | Clears the session                                                                                              |

### Session handling

- On login, the access token and profile are stored in `localStorage` (`accessToken` and `profile`).
- On page load, the session is restored. A missing, broken or expired token clears the session.
- Logout removes only `accessToken` and `profile`. Other stored data, such as Favorites and cookie consent, is not affected, so those features must not use these two keys.
- The token and passwords are never logged and are not kept in React state.

### Validation rules (Noroff API)

- Name: only letters, numbers and `_`
- Email: must end with `@stud.noroff.no`
- Password: at least 8 characters

### SSR and SEO

Only `AuthProvider` runs on the client. `metadata` and the recipe pages are still rendered on the server. Do not use `useAuth()` in server components or `generateMetadata`.

## Getting Started

Prerequisites

- Git
- Node.js **v20.9.0 or higher**
- npm (comes with Node.js)

Check your node version with `node -v`

- Access to the shared GitHub repository

## Installation

Clone the repository and navigate into the project directory:
`git clone https://github.com/MissAdelliah/flavorcraft-agency-2.git`
`cd flavorcraft-agency-2`

Once the application has been initialized:
`npm install`
Create `.env.local` (see Environment Varibales below)
`npm run dev`

Open the local development URL shown in the terminal (usually http://localhost:3000)

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

`cp .env.example .env.local` (on Windows, copy the file manually)

| Variable         | Description                                                                                                                                                    |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NOROFF_API_KEY` | Your Noroff API key. Server-side only (no `NEXT_PUBLIC_` prefix). Not needed for register, login or fetching recipes. Reserved for authenticated API requests. |

`.env.local` is ignored by git. Never commit real keys. The deployed site needs the same variable set in Vercel, followed by a redeploy.

## Available Scripts

| Command         | What it does                                             |
| --------------- | -------------------------------------------------------- |
| `npm run dev`   | Starts the development server at `http://localhost:3000` |
| `npm run build` | Creates an optimized production build                    |
| `npm run start` | Runs the production build (run `build` first)            |
| `npm run lint`  | Runs ESLint to check code quality                        |

## Deployment

The app is deployed on Vercel

**Production URL:** [FlavorCraft Labs](https://flavorcraft-agency-2.vercel.app/)

- Pull requests get a preview deployment automatically (link in the Vercel bot comment on the PR)
- Merging to `main` deploys to production automatically
- Vercel runs `npm run build` on every push. A failed build blocks the deployment
- Testing is manual (QA tests the preview URL)

## Git Workflow

`main` — production-ready code, deployed to Vercel
`feature/*` — new features
`bugfix/*` — bug fixes
`hotfix/*` — urgent production fixes

Create a branch for each assigned task. Use semantic commit messages and link pull requests to their corresponding GitHub issues.
Protect the shared branches. Changes must receive at least one peer approval and QA sign-off before merging into main.

## Quality Assurance

The application will undergo manual and automated testing to ensure functionality, responsiveness, accessibility and reliability.

## Testing Tools

- **Manual Testing:** Browser testing using Chrome DevTools to verify functionality and responsive layouts across different screen sizes.
- **Bug Tracking:** GitHub Issues to document, track and manage reported bugs.
- **Automated Testing:** Testing framework to be confirmed with the development team.
- **Code Quality:** ESLint for identifying potential code issues and Prettier for consistent code formatting.
- **Performance Testing:** Google Lighthouse to evaluate Performance, Accessibility and SEO.

## Testing Procedures

1. Developers implement and perform initial checks on their assigned features.
2. Completed features are moved to the In Review/QA column on GitHub Projects.
3. QA tests functionality against the relevant requirements and acceptance criteria.
4. Bugs are documented in GitHub Issues and assigned for resolution.
5. Developers address reported issues and request another QA review.
6. QA approval is required before changes are merged into the main branch.

## Testing Commands

- `npm run lint`: runs ESLint to check code quality
- Manual testing: run `npm run dev` and test in the browser

## Quality Standards

- Test functionality across desktop, tablet and mobile layouts.
- Verify loading states, empty states and API error handling.
- Check accessibility and usability.
- Perform regression testing when new features are introduced.
- Aim for Lighthouse scores of 90+ in Performance, Accessibility and SEO.

## SEO and Analytics

This application will include SEO optimizations and analytics tools to improve search engine visibility and understand website usage.

For implementation, technical requirements, privacy regulations and testing/validation regarding SEO and analytics, refer to the specified [documentation](/SEO_AND_ANALYTICS.md).

### SEO

- Dynamic page titles and meta descriptions
- Canonical URLs and Open Graph metadata
- Structured data with Schema.org JSON-LD for recipes
- Sitemap.xml and robots.txt
- SEO validation with Google Lighthouse and Google Search Console

### Analytics

- Plausible Analytics: Website traffic, page views, traffic sources and custom events
- Microsoft Clarity: User interactions, session recordings and heatmaps
- Google Search Console: Search performance, indexing and search visibility

## Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md) — Contribution guidelines, Git workflow, coding standards and team collaboration.
- [AI_LOG.md](AI_LOG.md) — Responsible AI usage guidelines and documentation of AI-assisted contributions.
- [WORKFLOW_FRAMEWORK_CONDUCT.md](WORKFLOW_FRAMEWORK_CONDUCT.md) - Agile workflow, team responsibilities, communication, professional conduct and conflict resolution. Do not edit.

### Updating the AI Log

All team members are responsible for documenting significant AI usage throughout the project.

#### Option 1: During an active task

If you use AI while working on an assigned task, update `AI_LOG.md` within your existing working branch.

Open the file:

```bash
code AI_LOG.md
```

Add your entry, save the file, and commit your changes:

```bash
git add AI_LOG.md
git commit -m "docs: document AI assistance"
git push
```

Include the changes in your existing pull request. There is no need to create a separate branch or pull request.

#### Option 2: After a completed task

If you forgot to document your AI usage and your original pull request has already been merged, create a separate documentation branch.

Update your local main branch:

```bash
git switch main
git pull origin main
```

Create a new branch:

```bash
git switch -c docs/update-ai-log
```

Open the file:

```bash
code AI_LOG.md
```

Add your missing entry, save the file, and commit your changes:

```bash
git add AI_LOG.md
git commit -m "docs: update AI usage log"
git push -u origin docs/update-ai-log
```

Create a pull request targeting `main` and request a peer review.

### Documentation Guidelines

- Document AI usage as part of your regular workflow.
- Link entries to the relevant issue or pull request.
- Keep entries accurate and transparent.
- Do not remove or modify another contributor's entries without agreement.
- Do not push documentation changes directly to protected branches.
- Changes to contribution guidelines must be agreed upon by the team.
