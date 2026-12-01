# Spec: Event Website Homepage (inspired by evokeag.com structure)

> Source analysed: https://www.evokeag.com/ (fetched text/structure only).
> Purpose: layout inspiration. Build an ORIGINAL site with own name, copy, logo, images, colors.
> NOT captured (fetch gives no CSS/JS): exact colors, fonts, spacing, animations. See "Design tokens (TO FILL)".

---

## 1. Site type
Single-event conference website (annual agrifood/innovation event) with: event info, ticket CTA, countdown, news/blog, newsletter signup.
Built on WordPress with a custom theme (observed), but can be rebuilt in any stack.

## 2. Sitemap
- Home
- Event (current year)
  - Find your path (attendee guide)
  - Emerging leaders program
  - Partners
  - Partnership opportunities
  - Sideline events
  - Startups & scaleups
  - Tickets (external link to ticketing platform)
- Past Events (one page per year, 2019 to previous year)
- News & Insights
  - Filter by type: All / Insights / News / Resources
  - Filter by tag (event year, topics like Podcast, Startup, Sustainability, Innovation, Invest)
  - Single article page
  - Contributors list + contributor profile page
- About (our story)
- Contact
- Legal: Privacy, Terms of Use, Cookie Policy, Collection Statement

## 3. Global components

### 3.1 Cookie banner
- Top/bottom notice with short text, link to cookie policy, single "Accept and close" button.

### 3.2 Header / Navigation
- Skip-to-content and skip-to-navigation links (accessibility).
- Logo (links to home) on the left.
- Main menu: Event, Past Events, News & Insights, About, Contact.
- Dropdown submenus under "Event" and "Past Events".
- One highlighted CTA item in the menu (early-bird tickets).
- Search icon opens a search field.
- Mobile: hamburger toggle opening full menu with same items.

### 3.3 Footer
- Top block: "Powered by [organiser]" + 1-2 award/accessibility badges.
- Footer nav: main links repeated.
- Legal links row.
- Social icons: Facebook, Instagram, LinkedIn, YouTube.
- Copyright line, general disclaimer, acknowledgement of country (First Nations statement).

## 4. Homepage sections (top to bottom)

### 4.1 Hero (full-width)
- Background: looping muted full-bleed video.
- Overlay content:
  - Large headline (short, 2 lines, e.g. "Tickets are available now.")
  - Date block: big day range + month + year
  - Event name + venue
  - **Live countdown**: Months / Days / Hours / Minutes
  - Primary CTA button -> external ticket page
- Secondary link/button: "Play full video" opens promo video (modal or new tab).

### 4.2 Intro statement
- H2 one-sentence positioning statement (what the event is).
- 1 short paragraph describing who attends (sectors: farming, manufacturing, research, investment, policy).
- Centered, generous whitespace.

### 4.3 Explore News (featured carousel/grid)
- Section heading.
- Filter chips: All, Insights, News, Resources.
- Tag row: current event year tags.
- "Explore popular topics": tag cloud / pill list (about 15 tags).
- Featured article cards (about 6-7), each:
  - Image (2:1 ratio, 940x470)
  - Title (link)
  - Excerpt (1-3 lines)
  - Category label(s)
  - Date (DD Mon YYYY)

### 4.4 Latest news and insights
- H2 heading.
- Grid of 4 article cards (same card component as above).
- "More news and insights" button -> News page.

### 4.5 Contributors
- H2 heading.
- Row of ~5 profile cards: circular/square avatar (170x170), name (link), role, location.
- "See all contributors" link.

### 4.6 Newsletter subscribe
- Heading + one-line subtext.
- Form fields:
  - First name*, Last name*, Email*
  - Mobile, Organisation
  - Sector (dropdown)
  - Industry (dropdown, about 25 options)
  - Country* (dropdown, full country list)
  - State/Territory
  - Checkboxes: event updates, newsletter
  - Privacy consent checkbox* with links
  - Submit button
- Success state: "Great! You have successfully subscribed..." message.

## 5. Reusable components
| Component | Notes |
|---|---|
| Button (primary) | Filled, used for tickets/CTAs |
| Button (secondary/text) | "More news", "See all" |
| Article card | image, title, excerpt, tag(s), date |
| Tag/pill | filter + topic cloud |
| Contributor card | avatar, name, role, location |
| Countdown | 4 numeric units with labels |
| Dropdown nav | hover on desktop, accordion on mobile |
| Form field | label, required asterisk, select, checkbox |
| Video background | autoplay, muted, loop, playsinline |

## 6. Behaviours / interactions (to implement)
- Countdown ticks every second to a fixed target date.
- Sticky or auto-hide header on scroll (verify in browser).
- News filter chips filter cards without page reload (or link to filtered URLs).
- Newsletter form: client-side validation, inline success message.
- Search opens overlay/inline input.
- Cards: subtle hover effect (verify).
- Responsive breakpoints: mobile (<768px), tablet, desktop (>1200px).

## 7. SEO / meta (observed pattern)
- Title: "[Event] [Year] | [Descriptor] | [City, Country]"
- Meta description, canonical URL, Open Graph (title, description, 2160x1080 image), Twitter card.
- Analytics via tag manager (optional in clone).

## 8. Accessibility
- Skip links, alt text on images, visible focus states, form labels, sufficient contrast, reduced-motion support for video/animations.

## 9. Design tokens (observed via Chrome DevTools on evokeag.com)

### Core tokens
```
Primary color:       #641C59 (deep plum/magenta — CTA buttons, tags, highlights)
Secondary color:     #BB1E72 (bright magenta/pink); supporting: #9384A0 (lavender), #221033 (deep violet), #F8B9B6 (soft coral hover), #FBAD1A (amber play hover)
Background:          #FFFFFF (page default); Header/Dark panels/Newsletter: #1A1C1C; Hero: #000000; Light panels: #FAFAFA / #F2F0EB
Text color:          #6B7378 (body/muted); #1A1C1C (headings on light); #FFFFFF (headings/text on dark & hero; 85% / 80% white in subscribe & hero body)
Heading font:        Poppins, "Helvetica Neue", Helvetica, Arial, sans-serif (weights: 300, 400, 500, 600, 700)
Body font:           Poppins, Inter, "Helvetica Neue", Helvetica, Arial, sans-serif (weights: 400, 500, 700)
Base font size:      17px (html root 10px, body 1.7rem, line-height 1.6 / 27.2px; card/news <p> 15px / 13px)
Heading scale:       h1 70px (>=1440px) / 60px (1381–1439px) / 32px (mobile, weight 300, lh 1.0)
                     h2 40px (intro, weight 400) / 46px (CTA, weight 300) / 30px (news col, weight 300) / 20px (subscribe, weight 500)
                     h3 41px (featured card) / 26px (large card) / 18px (standard card, weight 700) / 42px (stat numbers, #641C59)
Section padding:     50px 0 (panels) / 40px 0 100px (intro) / 35px 0 (subscribe bar) / 100px 0 (internal header) on desktop; 20px screen-padding on mobile
Container max-width: 1380px (padding: 0 50px desktop); thin container (subscribe): 900px; hero content: calc(1280px + 180px)
Border radius:       0px (buttons, cards, card images, inputs, event tags); 1000px (filter/topic tag pills); 100% (circular icon/play badges)
Header:              height 100px, fixed top, background #1A1C1C, z-index 20
Borders / dividers:  #EAEAEA (card top), #EAE8E2 (highlights card), #F2F0EB (icon card 2px), #1A1C1C (heading underline 2px), #000000 (input bottom 2px), rgba(0,0,0,0.1) (tag pills)
```

### Button styles
- **Base `.btn`**: `Poppins`, `16px` desktop / `15px` mobile, `font-weight: 600`, `line-height: 1.2`, `padding: 19px 25px` desktop (`15px 20px` mobile), `border-radius: 0px`, `transition: border 0.15s linear, background 0.15s linear, color 0.15s linear`.
- **Primary CTA (`.btn--event` / `.btn--green`)**: bg `#641C59`, text `#FFFFFF`, no border; hover shifts to `#FFFFFF` bg / `#1A1C1C` text (or `#1A1C1C` bg / `#FFFFFF` text on light).
- **Secondary / White (`.btn--white`)**: bg `#FFFFFF`, text `#1A1C1C`; hover shifts to `#641C59` bg / `#FFFFFF` text (or `#F8B9B6` on bright hover).
- **Outline (`.btn--border`)**: transparent bg, `2px solid` border matching text color (`#FFFFFF`, `#1A1C1C`, `#641C59`, or `#BB1E72`).
- **Filter chips / Tag pills**: transparent bg, `#6B7378` text, `14px`, `padding: 7px 12px`, `border-radius: 1000px`, `1px solid rgba(0,0,0,0.1)` (hover border `rgba(0,0,0,0.8)`).

### Animations & hover / scroll effects
- **Hero text reveal (`.step-up`)**: `opacity: 0; transform: translateY(15px)` -> `opacity: 1; transform: translateY(0)` over `0.75s linear` (`0.15s` delay on hero `h1`).
- **Hero & promo video overlays**: bottom gradient `linear-gradient(0deg, #000000, rgba(0, 0, 0, 0))` covering bottom 60%.
- **Scroll-triggered reveals**: `.waypoint-reveal .step-up` animates `opacity` and `translateY(15px -> 0)` over `0.75s`, with staggered `transition-delay` increments of `0.15s` (`[data-delay="N"]`), respecting `reduced-motion`.
- **Sticky/fixed header**: `transform 0.5s cubic-bezier(0.645, 0.045, 0.355, 1)` slide-in/out on scroll.
- **Card hover**: card image zooms `scale(1.025)` over `0.15s cubic-bezier(0.5, 1, 0.89, 1)`; links underline; meta/icon-card titles shift to `#1A1C1C` or `#641C59` (`0.15s linear`).
- **Subnav link hover**: underline `::after` translates into view (`translateY(0)`) and text shifts to `#641C59`.

## 10. Suggested build order (for the AI agent)
1. Project scaffold + global CSS variables from section 9.
2. Header + mobile menu.
3. Hero with video background + countdown.
4. Intro section.
5. Article card component + news sections (use placeholder data in a JSON file).
6. Contributors row.
7. Newsletter form + validation.
8. Footer.
9. Responsive pass, accessibility pass, then test in browser.

## 11. Content rules
- Use original name, logo, copy and images (or placeholders).
- Do not copy the original site's text, photos, videos, logos or branding.
