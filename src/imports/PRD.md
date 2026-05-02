# PRD — Dental Clinic Lead Generation Website
**Client:** Dental Clinic (Name TBD)
**Document Type:** Product Requirements Document
**Version:** 1.0
**Prepared by:** APEX Technologies
**Design Reference:** APEX Technologies — Precision Web Development Design System
**Status:** Draft — Awaiting Client Review

---

## 1. Executive Summary

The client operates a dental clinic with no current web presence. This project delivers a high-converting, single-page lead generation website that communicates trust, cleanliness, and approachability to prospective patients. The primary business goal is to turn website visitors into booked appointments. Every section, word, and visual element must serve that objective.

The website will use simple, friendly language — no medical jargon — supported by strong visuals that make the experience warm and confidence-building. The design will follow the APEX design system: full-bleed grid layout, glass surface treatment, orange-pink-indigo accent palette, and expressive-but-focused motion.

---

## 2. Problem Statement

**Patient's perspective:** People searching for a dentist are anxious. They want reassurance, proximity, clear pricing signals, and an easy way to book — ideally without a phone call.

**Client's perspective:** The clinic has no digital channel to capture walk-in-intent traffic, run local ads, or collect referrals. Every lead today is word-of-mouth. A website changes that instantly.

**Our job:** Bridge the gap. Reduce anxiety, build trust fast, and make booking feel effortless.

---

## 3. Goals & Success Metrics

### Primary Goals
| Goal | Metric | Target |
|---|---|---|
| Capture appointment leads | Form submissions / unique visitors | ≥ 8% conversion rate |
| Capture phone leads | Click-to-call taps | ≥ 5% of sessions |
| Build trust | Avg. time on page | ≥ 2 min |
| Rank locally | Google Maps / local SEO impressions | Tracked from launch |

### Secondary Goals
- Establish a professional brand image suitable for future multi-page expansion.
- Provide the clinic a shareable URL for business cards, social media, and Google Business Profile.
- Enable future Google Ads / Meta Ads landing page use.

---

## 4. Target Audience

### Primary Persona — "The Anxious First-Timer"
- Age 25–45, urban/suburban
- Has been avoiding the dentist out of fear, cost anxiety, or simply not knowing who to trust
- Searching on mobile, probably via Google Maps or "dentist near me"
- Needs: reassurance, clean visuals, transparent process, easy booking
- Converts when: they feel the place looks professional and approachable

### Secondary Persona — "The Family Organizer"
- Age 30–50, parent or caregiver
- Looking for a clinic that handles the whole family in one place
- Needs: range of services, opening hours, location convenience
- Converts when: they see family-friendly signals and a simple contact method

---

## 5. Scope

### In Scope
- Single-page lead generation website (all sections on one scroll)
- Mobile-first responsive design
- Appointment booking form (name, phone, service interest, preferred time)
- Click-to-call button
- WhatsApp contact shortcut (optional, recommended for Indian clinics)
- Google Maps embed for directions
- On-page SEO (title, meta description, schema markup for local business)
- Basic analytics setup (Google Analytics 4 event tracking on form submit + CTA clicks)
- APEX design system implementation

### Out of Scope (Phase 2)
- Patient login / portal
- Online payment
- Blog / articles section
- Multi-location support
- Chatbot integration

---

## 6. Page Sections & Content Requirements

### Section 1 — Hero
**Purpose:** Capture attention and communicate the value proposition in under 5 seconds.

**Content:**
- Headline: Big, simple, reassuring. e.g. *"A Smile You'll Be Proud Of"* or *"Your Nearest Dentist. No Waiting, No Worries."*
- Sub-headline: One sentence covering location + key promise. e.g. *"Gentle, affordable dental care for the whole family — right in [City/Area]."*
- Primary CTA: "Book a Free Consultation" → scrolls to or opens form
- Secondary CTA: "Call Us Now" → click-to-call
- Visual: Full-bleed hero image or illustrated visual of a bright, clean clinic or a smiling patient. Gradient overlay using APEX palette (orange → pink → indigo).

**Design Notes:**
- Display-lg typography for headline (128px / tighter on mobile)
- Glass surface card overlay on top of hero image for CTA cluster
- Gradient border shell on the CTA card (orange → pink → purple)

---

### Section 2 — Trust Bar (Social Proof Strip)
**Purpose:** Establish credibility instantly below the fold.

**Content (choose applicable):**
- ★★★★★ "500+ Happy Patients"
- "10+ Years of Experience"
- "Certified & Licensed Dentists"
- "Painless Treatments Guaranteed"
- Logos/badges: BDS / MDS certified, local chamber if applicable

**Design Notes:**
- Horizontal scrolling ticker or static row of pill badges
- label-md typography, uppercase, letter-spaced
- Surface: glass card strip, full-bleed background

---

### Section 3 — Services
**Purpose:** Show range of care without overwhelming. Answer "do they do what I need?"

**Services to feature (adjust with client):**
1. General Check-up & Cleaning
2. Teeth Whitening
3. Braces & Aligners
4. Root Canal Treatment
5. Dental Implants
6. Kids Dentistry

**Content per card:**
- Icon (Solar icon set, linear treatment)
- Service name (simple language — e.g. "Straighten Your Teeth" not "Orthodontic Alignment")
- 1-sentence description
- "Learn More" link (expands or scrolls to form with pre-filled service)

**Design Notes:**
- 3-column grid on desktop, 2-column on tablet, 1-column on mobile
- Glass card surface, 0px radius cards per APEX spec
- Accent color highlights on hover (orange stroke/glow)

---

### Section 4 — Why Choose Us
**Purpose:** Differentiate from other local clinics. Build emotional trust.

**Content (3–4 reasons):**
- 🦷 **Gentle & Painless** — *"We use the latest techniques so your visit is as comfortable as possible."*
- 📍 **Easy to Reach** — *"Conveniently located in [Area] with parking and walk-in hours."*
- 💰 **Transparent Pricing** — *"No surprises. We explain the cost before we begin."*
- 👨‍👩‍👧 **Family-Friendly** — *"We treat patients from age 5 to 85 — all under one roof."*

**Design Notes:**
- 2×2 grid layout
- Each reason in a glass card with icon, short headline, body-md text
- Subtle gradient accent on the card border on hover

---

### Section 5 — Meet the Doctor(s)
**Purpose:** Put a human face to the clinic. Trust is personal.

**Content per doctor:**
- Professional photo (warm, approachable, not stiff)
- Name + qualification (e.g. Dr. Priya Sharma, BDS, MDS)
- 2–3 sentence bio in plain language
- Speciality tags (e.g. "Cosmetic Dentistry", "Implants")

**Design Notes:**
- Circular or soft-radius photo frames
- Glass card with gradient border shell
- If only one doctor: center-aligned featured card with larger photo

---

### Section 6 — Patient Testimonials
**Purpose:** Let existing patients do the selling. Highest-trust section for anxious visitors.

**Content:**
- 3–5 testimonials minimum
- Include: patient first name + initial, star rating, 2–4 sentence quote, treatment received
- Video testimonial placeholder if available (Phase 2)

**Design Notes:**
- Horizontal scroll carousel on mobile, 3-column grid on desktop
- Glass card with pink shadow (per APEX shadow spec: rgba(236, 72, 153, 0.1))
- Quote mark as large display element behind card (decorative)

---

### Section 7 — Before & After Gallery (Optional but Recommended)
**Purpose:** Visual proof of results. Particularly effective for cosmetic services.

**Content:**
- 3–6 before/after image pairs (teeth whitening, braces, implants)
- Slider or toggle reveal per image pair
- Caption: treatment name only

**Design Notes:**
- Full-bleed section with surface background #F4F2EB
- Image reveal uses CSS clip-path animation
- Label-md treatment labels in orange accent

---

### Section 8 — Appointment Booking Form
**Purpose:** Primary conversion point. Must feel low-friction.

**Fields:**
- Full Name (required)
- Mobile Number (required)
- Service Interested In (dropdown: Check-up / Whitening / Braces / Root Canal / Implants / Other)
- Preferred Day (Mon–Sat radio buttons)
- Preferred Time (Morning / Afternoon / Evening)
- Message (optional, placeholder: "Anything we should know before your visit?")
- Submit CTA: "Book My Appointment →"

**Supporting Copy:**
- "We'll call you within 2 hours to confirm your slot."
- Privacy micro-copy: "Your details are safe with us. No spam, ever."

**Design Notes:**
- Full-bleed section with gradient background (orange-400 to indigo-500 via pink-500)
- Form in white glass card, gradient border shell
- Primary button: background #F4F2EB, text #27272A, radius 3px
- Success state: inline confirmation message (no redirect)
- Form must work on mobile with large tap targets (min 44px height inputs)

---

### Section 9 — Location & Hours
**Purpose:** Remove the "where is it?" and "are they open?" objections.

**Content:**
- Full address with landmark reference (e.g. "Opposite [landmark], [Street], [City]")
- Google Maps embed (interactive)
- Opening hours table:
  - Monday – Saturday: 9:00 AM – 8:00 PM
  - Sunday: 10:00 AM – 2:00 PM (or Closed — confirm with client)
- Emergency contact note: "Dental emergency? Call us anytime: [number]"

**Design Notes:**
- 2-column layout: map left, hours + address right
- Hours in a clean table with label-md styling
- "Get Directions" button → opens Google Maps

---

### Section 10 — Footer
**Content:**
- Clinic logo + tagline
- Quick links: Services, About, Contact
- Social media icons: Instagram, Facebook (if applicable)
- Phone + WhatsApp number
- Address (single line)
- Copyright line + Privacy Policy link (placeholder)

---

## 7. Non-Functional Requirements

### Performance
- Lighthouse score: ≥ 90 on mobile (Performance, Accessibility, SEO)
- First Contentful Paint: < 2 seconds on 4G
- Images: WebP format, lazy-loaded below fold

### Accessibility
- WCAG 2.1 AA compliance
- All CTAs keyboard-navigable
- Alt text on all images
- Form labels visible (not only placeholder)
- Color contrast ratio ≥ 4.5:1 for body text

### SEO (Local)
- Title tag: `[Clinic Name] — Dental Clinic in [City] | Book Appointment`
- Meta description: ≤ 155 characters, includes city name and primary service
- LocalBusiness schema markup (JSON-LD)
- Open Graph tags for social sharing
- Canonical URL

### Browser & Device Support
- Chrome, Safari, Firefox, Edge (latest 2 versions)
- iOS Safari 15+, Android Chrome 110+
- Viewport: 375px – 1440px

---

## 8. Design Direction Summary (APEX System)

| Token | Value |
|---|---|
| Primary Accent | #F97316 (Orange) |
| Secondary Accent | #EC4899 (Pink) |
| Tertiary Accent | #6366F1 (Indigo) |
| Background | #FFFFFF |
| Surface | #F4F2EB |
| Text Primary | #18181B |
| Text Secondary | #A1A1AA |
| Border | #E2E0D8 |
| Font | Inter |
| Base Spacing | 4px |
| Card Radius | 0px (flat) |
| Button Radius | 3px |
| Surface Style | Glass |
| Icon Set | Solar (Linear) |
| Motion Style | Expressive — GSAP ScrollTrigger reveals, 150ms–500ms durations |

---

## 9. Content Responsibilities

| Item | Provided By |
|---|---|
| Clinic name, address, phone | Client |
| Doctor photos | Client |
| Before/after images | Client |
| Google Business listing access | Client |
| Testimonial text/approval | Client |
| Stock imagery (if needed) | APEX (licensed) |
| Copywriting | APEX |
| Icons & illustrations | APEX (Solar set) |

---

## 10. Timeline (Indicative)

| Phase | Deliverable | Duration |
|---|---|---|
| Discovery | Client brief, content checklist handed to client | 2 days |
| Design | Hi-fi mockups (Figma) for approval | 4 days |
| Development | HTML/CSS/JS build, form integration | 5 days |
| QA & Feedback | Cross-device testing, 1 round of revisions | 3 days |
| Launch | DNS setup, GA4 setup, go-live | 1 day |
| **Total** | | **~15 working days** |

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Client delays providing photos/content | Use placeholder stock imagery; build content-independent layout |
| Low-quality before/after images | Set image spec guidelines for client upfront |
| Form spam submissions | Add honeypot field + Google reCAPTCHA v3 |
| Client requests scope creep mid-build | Scope change form required for anything outside PRD |

---

## 12. Open Questions (Client to Confirm)

1. Final clinic name and tagline (if any)?
2. Number of doctors and bios?
3. Are before/after images available?
4. Preferred booking method: form-to-email, WhatsApp, or CRM integration?
5. Are there any existing brand colors or logo to incorporate, or full greenfield?
6. Sunday hours: open or closed?
7. Is a WhatsApp Business number available?
8. Target city/area for local SEO?

---

*End of PRD v1.0*
