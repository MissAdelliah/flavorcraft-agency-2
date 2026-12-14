# Documentation: SEO and Analytics

## 1. Overview

This document covers SEO requirements and and overview of the tools that will be used to meet these requirements as well as to analyze the website's performance. It gives instructions on how to configure and test each tool, and a brief on necessary privacy consent requirements.

## 2. SEO Requirements

- Unique, descriptive page titles
- Meta descriptions
- Canonical URLs
- Structured data (Schema.org / JSON-LD)
- Logical heading structure
- Image optimization
- Descriptive alt-text
- Font optimization
- Sematic HTML elements
- Clear labels in forms
- Good bg/text contrast (WCAG: AA-AAA)
- Available keyboard navigation
- Keyboard interactive buttons
- Mobile responsiveness
- Caching
- Lazy loading
- Small components, "use client" only where necessary
- Sitemap.xml
- Robots.txt

## 3. Technical Requirements and Limitations

### 3.1 Technical Requirements

- Next.js and React
- SEO metadata is implemented with Next.js Metadata API
- Structured data is implemented with Schema.org JSON-LD
- Plausible Analytics and Microsoft Clarity for website analytics
- Google Search Console for monitoring search performance and indexing
- Google Lighthouse to monitor performance, accessibility and SEO audits

### 3.2 Technical Limitations

- SEO metadata and structured data must be generated using the available recipe data
- Dynamic recipe pages require valid recipe information to generate accurate metadata
- Analytics data depends on tracking scripts loading correctly and, where required, visitor consent
- Microsoft Clarity recordings and heatmaps only represent interactions that are successfully captured
- Google Search Console data depends on Google's crawling and indexing processes and may not be available immediately
- Lighthouse scores may vary depending on network conditions, device performance and testing environment

## 4. User behaviour tracking objectives

The purpose of using analytics tools is to track user behavior that gives us useful information about the following:

- Find out which recipe pages and content attract the most visitors
- Map which elements users interact with most frequently
- Understand how users navigate between pages on the website
- See interaction through scrolling and clicking behavior
- Identify usability issues, if some areas or elements are causing frustration or unexpected behavior
- Map the website's traffic sources

This way we can understand how visitors interact with the website, identify popular content and discover potential usability issues, and improve our application accordingly.

## 5. Analytics Tools

### 5.1 Plausible Analytics

Plausible measures website traffic and visitor activity.

Used to:

- Monitor website visitors and page views
- Identify traffic sources
- See which pages are most popular
- Track custom events and conversions

### 5.2 Microsoft Clarity

Microsoft Clarity measures user behavior on interaction with the website.

Used to:

- Record user sessions
- Generate heatmaps
- Identify interaction patterns
- Discover usability issues
- Understand where users click and scroll

## 6. Search Engine Monitoring

### 6.1 Google Search Console

Google Search Console monitors how the website performs and is indexed in Google's search engine.

Used to:

- Monitor search impressions and clicks
- Identify search queries
- Find indexing problems
- Submit XML sitemaps

## 7. Website Auditing

### 7.1 Google Lighthouse

Google Lighthouse measures the technical quality of the website through performance, accessibility and SEO.

Used to:

- Evaluate page performance
- Identify accessibility issues
- Evaluate SEO implementation
- Evaluate web development best practices
- Identify opportunities for optimization

Target: 90+ in all areas

## 8. SEO Implementation

### 8.1 Base configuration in the Root Layout

Set site-wide defaults once in the root layout. Individual pages build on or override these.

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://flavorcraft-agency-2.vercel.app'),
  title: 'FlavorCraft Labs',
  description: 'Smart recipe discovery',
  robots: { index: true, follow: true },
};
```

- `metadataBase` is the base URL that turns relative URLs in metadata (canonical URLs, Open Graph images) into absolute ones. It must be set to the production domain.
- src/app/layout.tsx sets a default/fallback for title and description.
- `robots:` default is indexed, so robots should only be added to pages you don't want indexed. `index` instructs whether the crawlers index the page, and `follow` instructs whether the crawlers follow the links on this page to discover other pages.

- [Next.js Metadata Documentation](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)

### 8.2 DYnamic Page Titles and Meta Descriptions

Override metadata per page to get unique ones.

Generate metadata on dynamic pages:

```tsx
// src/app/recipes/[id]/page.tsx
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);

  return {
    title: recipe.title,
    description: recipe.description,
  };
}
```

Overwrite on static pages:

```tsx
// src/app/favorites/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Favorites | FlavorCraft Labs',
  description: 'Overview of your favorite recipes.',
};
```

### 8.3 Open Graph Metadata

In page.tsx add the following to metadata with generateMetadata (or create a static one):

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);
  return {
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      url: `/recipes/${recipe.id}`,
      siteName: 'FlavorCraft Labs',
      type: 'article',
      images: [
        {
          url: recipe.image.url,
          alt: recipe.image.alt,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}
```

- Recommended for OG is `height: 630` and `width: 1200`.

[Open Graph Protocol](https://ogp.me/)

### 8.4 Canonical URLs

Canonical URLs tell search engines which URL is the preferred version of a page. Requires `metadataBase` (see 6.1) to resolve the relative path to a full URL.

```tsx
alternates: {
  canonical: `/recipes/${id}`,
}
```

### 8.5 Structured Data / Schema.org Recipe and JSON-LD

Render structured data as a `<script>` tag in your layout.js or page.js component. We will only be using structured data for the single recipe page.

```tsx
export default async function Page({ params }) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    recipeCategory: recipe.category,
    prepTime: toDuration(recipe.prepTime),
    cookTime: toDuration(recipe.cookTime),
    totalTime: toDuration(recipe.prepTime + recipe.cookTime),
    recipeYield: `${recipe.servings} servings`,
    keywords: recipe.tags.join(', '),
    recipeIngredient: recipe.ingredients.map(formatIngredient),
    recipeInstructions: recipe.instructions.map((text) => ({
      '@type': 'HowToStep',
      text,
    })),
    image: [recipe.image.url],
    author: { '@type': 'Person', name: recipe.owner.name },
    datePublished: recipe.created,
    dateModified: recipe.updated,
  };

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
    </section>
  );
}
```

- Create a helper function `formatIngredient` to handle cases of undefined or bad data in `ingredients.unit`
- Create a helper function `toDuration` to convert minutes into ISO 8601 duration

- [Next.js Documentation on JSON-LD](https://nextjs.org/docs/app/guides/json-ld)

### 8.6 Sitemap.xml

Sitemap.ts should be added to the project to help search engine crawlers index your site more efficiently. Next.js generates the XML when someone requests /sitemap.xml. Must be located in the root of the `app` directory. We choose dynamic rendering for lower maintenance and best fit for our website with many single recipe pages.

```ts
// Example from Next.js Docs
import type { MetadataRoute } from 'next';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://acme.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://acme.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://acme.com/blog',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.5,
    },
  ];
}
```

- [Sitemap Protocol](https://www.sitemaps.org/protocol.html)
- [Next.js docs for Sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap)

### 8.7 Robots.txt

Robots.txt should be added to the project to tell search engine crawlers which URLs they can access on your site. It must match the Robots Exclusion Standard, and must be placed in the root of the `app` directory. We choose to not include a `Disallow:` since FlavorCraft Labs has no non-pages.

```txt
// Example from Next.js Docs
User-agent: *
Allow: /

Sitemap: https://acme.com/sitemap.xml
```

- [Next.js docs for Robots](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)

## 8.8 SEO Test and Validation

- View page source and check `<title>`, meta description, canonical and `og:` tags
- Check that private pages (favorites, settings, login) have `noindex`
- [Rich Results Test](search.google.com/test/rich-results) for Recipe data
- Open `/sitemap.xml` and confirm it lists the recipe pages with the production domain
- Open `/robots.txt` on the deployed site and confirm the rules and `Sitemap:` URL are correct
- Google Search Console: confirm the sitemap is accepted and pages are indexed

## 9. Analytics Configuration Requirements

### 9.1 Plausible Analytics

Install tracking script in <head> of src/app/layout.tsx. Use dangerouslySetInnerHTML for JSX.

```html
<!-- Privacy-friendly analytics by Plausible -->
<script
  async
  src="https://plausible.io/js/pa-FnbrHYodvGC49iSD6pzPE.js"
></script>
<script>
  ((window.plausible =
    window.plausible ||
    function () {
      (plausible.q = plausible.q || []).push(arguments);
    }),
    (plausible.init =
      plausible.init ||
      function (i) {
        plausible.o = i || {};
      }));
  plausible.init();
</script>
```

### 9.2 Microsoft Clarity

Install tracking script in <head> ONLY IF consent is given. Should be handled in CookieBanner component - not in the layout.tsx.

```html
<!-- Microsoft Clarity tracking script -->
<script type="text/javascript">
  (function (c, l, a, r, i, t, y) {
    c[a] =
      c[a] ||
      function () {
        (c[a].q = c[a].q || []).push(arguments);
      };
    t = l.createElement(r);
    t.async = 1;
    t.src = 'https://www.clarity.ms/tag/' + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, 'clarity', 'script', 'zm6nkdn4d3');
</script>
```

### 9.3 Google Search Console

Add this verification tag in Metadata of the root layout.tsx.

```tsx
export const metadata: Metadata = {
  verification: {
    google: '3JoNumJEHqmlVRO_reo18ByNPZtKqAzbH7wLUs_-pB4',
  },
};
```

### 9.4 Google Lighthouse

Available through Chrome DevTools. No tracking script needed.

## 10. Testing and Validation

Make sure to convey tests on deployed live page.

### 10.1 SEO Validation

Verify that the project meets expected standard of SEO. Use the SEO requirements section as a check list.

Testing tools:

- Google Lighthouse
- Google Search Console
- Browser Developer Tools

### 10.2 Analytics Validation

Verify that tracking scripts load successfully and analytics tools correctly collect website usage data.

Testing tools:

- Plausible Analytics
- Microsoft Clarity

### 10.3 Google Search Console Validation

Verify that the website is correctly registered and that Google can access its pages. Check that HTML Verification is successful and that the XML Sitemap has been submitted.

### 10.4 Website Performance Validation

Use Google Lighthouse to evaluate website performance, accessibility, SEO, and best practices.
Evaluate the score, the target value is 90+ for all metrics.

## 11. Privacy and Cookie Consent

This section explains how the website protects visitors' privacy and how analytics tools collect information. It includes what data is collected, how cookies are used, and how visitors can control their privacy settings. The goal is to protect visitor information and follow privacy laws. In the EU/EEA these regulations include the General Data Protection Regulation (GDPR) and the ePrivacy Directive.

### 11.1 Data Collection

This project uses the following tools to understand how users interact with the website and how it shows up in search engines:

| Tool           | What it does?            | Collects            |
| -------------- | ------------------------ | ------------------- |
| Plausible      | Website traffic analysis | Visitor and page    |
|                |                          | view statistics     |
| Clarity        | User behavior analysis   | Interaction data,   |
|                |                          | session recordings, |
|                |                          | heatmapping         |
| Search Console | Search engine monitoring | Search performance, |
|                |                          | indexing, website   |
|                |                          | visibility          |

IMPORTANT! Information collected should be restricted to only these purposes.

### 11.2 Cookies

#### 11.2.1 Usage

Plausible: Does not use cookies. Privacy friendly design.
Clarity: uses cookies. Needs settings for consent and privacy.
Search Console: does not use cookies or track individual visitors.

#### 11.2.2 Consent

Visitors should be able to choose whether they accept or reject non-essential cookies when consent is required.

- Explain what cookies and tracking tools are used for.
- Allow visitors to accept or reject non-essential cookies.
- Prevent tracking tools that require consent from running before consent is given.
- Allow visitors to change their choices later.
- Remember the visitor's cookie preferences.
- Allow visitors to use the website even if they reject non-essential cookies.

### 11.3 GDPR Compliance

Refer to the [GDPR Checklist](https://gdpr.eu/checklist/) for an extensive list of the rules to protect visitors' personal information.

#### 11.3.1 Key rules to keep visitor data safe

- Avoid collecting personal information unless necessary.
- Do not send sensitive information through analytics tools.
- Hide private information in Microsoft Clarity recordings.
- Never record passwords, payment details, or other sensitive information.
- Use HTTPS to protect information sent between the website and its visitors.
- Manage access to analytics accounts carefully.
