# EmailSequence — SPEC.md

## 1. Concept & Vision

EmailSequence AI is a productivity tool for small businesses and freelancers who know email sequences work but never find the time to write them. Pick a trigger, answer a few questions, get a polished 5-email sequence in your brand voice — ready to export and send. The product feel is authoritative, clean, and enterprise-grade without being cold. It's the tool that makes you look like a pro copywriter in 5 minutes.

## 2. Design Language

**Aesthetic direction:** Productivity-forward SaaS. Think Linear or Vercel — clean surfaces, purposeful spacing, confident typography. Light theme only, no dark mode.

**Color palette:**
- Background: `#fafafa`
- Surface: `#ffffff`
- Border: `#e5e7eb`
- Primary: `#4338ca` (indigo — authority/professionalism)
- Secondary: `#0ea5e9` (sky blue — action/CTA)
- Success: `#16a34a`
- Text: `#111827`
- Muted: `#6b7280`

**Typography:**
- Font: Inter (Google Fonts)
- Headings: Bold, tight tracking
- Body: Regular weight, comfortable line height

**Spatial system:**
- Container max-width: 1200px
- Section padding: 80px vertical (desktop), 48px (mobile)
- Card border-radius: 12px
- Consistent 4px/8px/16px/24px/32px spacing scale

**Motion philosophy:**
- Subtle fade-in on scroll for sections
- Hover lifts on cards (shadow transition 200ms)
- Button hover: slight scale + shadow shift

## 3. Layout & Structure

**NavBar:** Fixed top, white surface, border-bottom. Logo left, nav links center-right, CTA buttons far right. Mobile: hamburger collapse.

**Hero:** Full-width, centered text, bold headline, subheadline, two CTA buttons (primary + secondary), decorative gradient backdrop behind headline.

**Sequence Preview:** Mock email client UI — 5 email cards in a vertical stack, each showing subject line, open rate badge, and send order number. Gives the "proof of output" feeling.

**Features Grid:** 3×2 grid of feature cards, each with icon (Lucide), title, short description.

**How It Works:** 4-step horizontal flow with numbered circles and connecting lines.

**Stats Bar:** Dark primary background, 3 key metrics in large bold text.

**Testimonials:** 3-column grid, avatar + quote + name/title.

**Pricing:** 3-column pricing cards, middle card (Growth) highlighted as "Most Popular".

**CTA Section:** Centered headline + sub + single CTA button.

**Footer:** 4-column links (Product, Company, Resources, Legal), copyright.

## 4. Features & Interactions

- **Nav links:** Smooth scroll to section anchors
- **CTA buttons:** Hover lift + color darken
- **Pricing cards:** Hover shadow increase; "Most Popular" badge on Growth tier
- **Testimonial cards:** Hover shadow lift
- **Feature cards:** Hover shadow lift + icon color shift
- **Start Free button:** Links to `#` (placeholder for app flow)
- **Login:** Links to `#` (placeholder for auth)

## 5. Component Inventory

| Component | States |
|---|---|
| NavBar | Default, mobile-collapsed |
| Button (primary) | Default, hover, active |
| Button (secondary) | Default, hover, active |
| EmailCard (preview) | Default |
| FeatureCard | Default, hover |
| PricingCard | Default, hover, featured |
| TestimonialCard | Default, hover |
| StatItem | Default |
| StepItem | Default |

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme {}` for custom tokens)
- **Icons:** Lucide React
- **Font:** Inter via next/font/google
- **Deployment:** Vercel CLI (`npx vercel --yes --token <token>`)
- **No backend required** — static landing page only

## 7. Pricing Tiers

| Tier | Price | Sequences | Subscribers | Features |
|---|---|---|---|---|
| Starter | $19/mo | 3/mo | 500 | Core triggers, export |
| Growth | $49/mo | Unlimited | 5,000 | + A/B variants, brand voice |
| Agency | $129/mo | Unlimited | 50,000 | + White-label, priority support |

## 8. Trigger Library

- Welcome new subscriber
- Abandoned cart
- Trial expiry
- Product launch
- Re-engagement (win-back)
