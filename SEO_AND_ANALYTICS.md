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

## 3. Analytics Tools

### 3.1 Plausible Analytics

Plausible measures website traffic and visitor activity.

Used to:
- Monitor website visitors and page views
- Identify traffic sources
- See which pages are most popular
- Track custom events and conversions

### 3.2 Microsoft Clarity

Microsoft Clarity measures user behavior on interaction with the website.

Used to:
- Record user sessions
- Generate heatmaps
- Identify interaction patterns
- Discover usability issues
- Understand where users click and scroll

## 4. Search Engine Monitoring

### 4.1 Google Search Console

Google Search Console monitors how the website performs and is indexed in Google's search engine.

Used to:
- Monitor search impressions and clicks
- Identify search queries
- Find indexing problems
- Submit XML sitemaps

## 5. Website Auditing

### 5.1 Google Lighthouse

Google Lighthouse measures the technical quality of the website through performance, accessibility and SEO.

Used to:
- Evaluate page performance
- Identify accessibility issues
- Evaluate SEO implementation
- Evaluate web development best practices
- Identify opportunities for optimization

Target: 90+ in all areas

## 6. Configuration requirements

### 6.1 Plausible Analytics

Install tracking script in <head> of src/app/layout.tsx

```
<!-- Privacy-friendly analytics by Plausible -->
<script async src="https://plausible.io/js/pa-FnbrHYodvGC49iSD6pzPE.js"></script>
<script>
  window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
  plausible.init()
</script>
```

### 6.2 Microsoft Clarity

Install tracking script in <head> of src/app/layout.tsx

```
<!-- Microsoft Clarity tracking script -->
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zm6nkdn4d3");
</script>
```

### 6.3 Google Search Console

Add verification tag to <head> of src/app/layout.tsx

```
<meta name="google-site-verification" content="3JoNumJEHqmlVRO_reo18ByNPZtKqAzbH7wLUs_-pB4" />
```

### 6.4 Google Lighthouse

Available through Chrome DevTools. No tracking script needed.

## 7. Testing and Validation

Make sure to convey tests on deployed live page.

### 7.1 SEO Validation

Verify that the project meets expected standard of SEO. Use the SEO requirements section as a check list.

Testing tools:
- Google Lighthouse
- Google Search Console
- Browser Developer Tools

### 7.2 Analytics Validation

Verify that tracking scripts load successfully and analytics tools correctly collect website usage data. 

Testing tools:
- Plausible Analytics
- Microsoft Clarity

### 7.3 Google Search Console Validation

Verify that the website is correctly registered and that Google can access its pages. Check that HTML Verification is successful and that the XML Sitemap has been submitted.

### 7.4 Website Performance Validation

Use Google Lighthouse to evaluate website performance, accessibility, SEO, and best practices. 
Evaluate the score, the target value is 90+ for all metrics.

## 8. Privacy and Cookie Consent 

This section explains how the website protects visitors' privacy and how analytics tools collect information. It includes what data is collected, how cookies are used, and how visitors can control their privacy settings. The goal is to protect visitor information and follow privacy laws. In the EU/EEA these regulations include the General Data Protection Regulation (GDPR) and the ePrivacy Directive.

### 8.1 Data Collection

This project uses the following tools to understand how users interact with the website and how it shows up in search engines:

| Tool               | What it does?            | Collects            |
| ------------------ | ------------------------ | ------------------- |
| Plausible          | Website traffic analysis | Visitor and page    |
|                    |                          | view statistics     |
| Clarity            | User behavior analysis   | Interaction data,   |
|                    |                          | session recordings, | 
|                    |                          | heatmapping         |
| Search Console     | Search engine monitoring | Search performance, |
|                    |                          | indexing, website   |
|                    |                          | visibility          |

IMPORTANT! Information collected should be restricted to only these purposes.

### 8.2 Cookies

#### 8.2.1 Usage

Plausible: Does not use cookies. Privacy friendly design.
Clarity: uses cookies. Needs settings for consent and privacy.
Search Console: does not use cookies or track individual visitors.

#### 8.2.2 Consent

Visitors should be able to choose whether they accept or reject non-essential cookies when consent is required.

- Explain what cookies and tracking tools are used for.
- Allow visitors to accept or reject non-essential cookies.
- Prevent tracking tools that require consent from running before consent is given.
- Allow visitors to change their choices later.
- Remember the visitor's cookie preferences.
- Allow visitors to use the website even if they reject non-essential cookies.

### 8.3 GDPR Compliance

Refer to the [GDPR Checklist](https://gdpr.eu/checklist/) for an extensive list of the rules to protect visitors' personal information.

#### 8.3.1 Key rules to keep visitor data safe

- Avoid collecting personal information unless necessary.
- Do not send sensitive information through analytics tools.
- Hide private information in Microsoft Clarity recordings.
- Never record passwords, payment details, or other sensitive information.
- Use HTTPS to protect information sent between the website and its visitors.
- Manage access to analytics accounts carefully.