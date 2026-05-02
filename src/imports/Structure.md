# Structure.md — Dental Clinic Lead Generation Website
**Project:** Dental Clinic — Lead Generation Page
**Design System:** APEX Technologies — Precision Web Development
**Version:** 1.0

---

## File & Folder Structure

```
dental-clinic/
├── index.html
├── /assets
│   ├── /images
│   │   ├── hero-bg.webp              # Full-bleed hero background
│   │   ├── doctor-1.webp             # Doctor headshot
│   │   ├── doctor-2.webp             # (if applicable)
│   │   ├── before-after-1a.webp      # Before image — case 1
│   │   ├── before-after-1b.webp      # After image — case 1
│   │   ├── before-after-2a.webp
│   │   ├── before-after-2b.webp
│   │   ├── before-after-3a.webp
│   │   ├── before-after-3b.webp
│   │   ├── clinic-interior.webp      # Trust-building clinic photo
│   │   └── og-image.jpg              # Open Graph share image (1200×630)
│   ├── /icons
│   │   └── solar/                    # Solar icon set (SVG, linear)
│   │       ├── tooth.svg
│   │       ├── shield-check.svg
│   │       ├── map-pin.svg
│   │       ├── calendar.svg
│   │       ├── smile.svg
│   │       ├── family.svg
│   │       └── star.svg
│   └── /fonts
│       └── inter/                    # Self-hosted Inter (optional)
├── /css
│   ├── tokens.css                    # APEX design tokens as CSS custom properties
│   ├── base.css                      # Reset, body, typography base
│   ├── layout.css                    # Grid system, section wrappers
│   ├── components.css                # Buttons, cards, form elements, badges
│   └── animations.css                # GSAP helpers, CSS keyframes, hover states
├── /js
│   ├── main.js                       # Init, scroll events, form handling
│   ├── gsap-animations.js            # ScrollTrigger section reveals
│   └── form.js                       # Form validation, submit, success state
├── /data
│   └── schema.json                   # LocalBusiness JSON-LD (injected in <head>)
└── README.md                         # Developer handoff notes
```

---

## HTML Page Architecture

The page is a single `index.html` with 10 semantic sections, each with a unique `id` for scroll-linking and analytics tracking.

```
<html>
  <head> ··· </head>
  <body>
    <header>                    → Sticky nav (logo + CTA)
    <main>
      <section id="hero">       → Section 1: Hero
      <section id="trust">      → Section 2: Trust Bar
      <section id="services">   → Section 3: Services Grid
      <section id="why-us">     → Section 4: Why Choose Us
      <section id="team">       → Section 5: Meet the Doctor(s)
      <section id="reviews">    → Section 6: Patient Testimonials
      <section id="gallery">    → Section 7: Before & After Gallery
      <section id="book">       → Section 8: Appointment Booking Form ← PRIMARY CTA
      <section id="location">   → Section 9: Location & Hours
    </main>
    <footer>                    → Section 10: Footer
  </body>
</html>
```

---

## Section-by-Section Breakdown

---

### `<header>` — Sticky Navigation

```
┌────────────────────────────────────────────────────────────────┐
│  [Logo]    Services   About   Contact         [Book Now ▶]     │
└────────────────────────────────────────────────────────────────┘
```

**Behaviour:**
- Transparent on load → white/glass background after 80px scroll (CSS class toggle via JS)
- "Book Now" button → `#book` (smooth scroll)
- Mobile: hamburger menu → slide-in drawer
- Sticky: `position: sticky; top: 0; z-index: 100;`

**APEX Tokens:**
- Background: `rgba(255,255,255,0.85)` with `backdrop-filter: blur(12px)` on scroll
- Border-bottom: `1px solid #E2E0D8`
- Button: Primary style (`background: #F4F2EB`, `color: #27272A`, `border-radius: 3px`)

---

### `#hero` — Section 1

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│  [Full-bleed image: bright clinic or smiling patient]    │
│  [Gradient overlay: orange-400 → pink-500 → indigo-500]  │
│                                                          │
│   ┌────────────────────────────────────┐                 │
│   │  A Smile You'll Be Proud Of        │  ← display-lg  │
│   │  Gentle dental care in [City].     │  ← body-md     │
│   │                                    │                 │
│   │  [Book Free Consultation]  [Call]  │  ← CTAs        │
│   └────────────────────────────────────┘                 │
│   ↑ Glass card with gradient border shell                │
└──────────────────────────────────────────────────────────┘
```

**Structure:**
```html
<section id="hero">
  <div class="hero__bg">          <!-- background image + gradient overlay -->
  <div class="hero__content">
    <div class="hero__card">      <!-- glass card, gradient border shell -->
      <span class="label-md">    <!-- e.g. "Trusted by 500+ Patients" -->
      <h1 class="display-lg">
      <p class="body-md">
      <div class="hero__cta">
        <a class="btn-primary">   <!-- Book Free Consultation -->
        <a class="btn-secondary"> <!-- Call Us Now -->
```

**APEX Notes:**
- Gradient border shell: `linear-gradient(to right bottom, #FB923C, #EC4899, #9333EA)` as 1px wrapper
- Hero card: `background: rgba(255,255,255,0.4); backdrop-filter: blur(4px);`
- Motion: Fade-in + slide-up on page load, staggered (headline 0ms, sub 150ms, CTAs 300ms)

---

### `#trust` — Section 2: Trust Bar

```
┌───────────────────────────────────────────────────────────────┐
│  ★★★★★ 500+ Patients  ·  10 Yrs Experience  ·  BDS/MDS  ·    │
│  Painless Treatments  ·  Family Friendly    ·  Open 7 Days    │
└───────────────────────────────────────────────────────────────┘
```

**Structure:**
```html
<section id="trust">
  <div class="trust__strip">
    <div class="trust__item">   <!-- icon + label repeated -->
```

**APEX Notes:**
- Background: `#F4F2EB` (surface token)
- Typography: `label-md` (12px, uppercase, 1.2px letter-spacing)
- Separator: `·` or thin `1px #E2E0D8` vertical rule
- Mobile: horizontal scroll, no wrapping

---

### `#services` — Section 3: Services Grid

```
┌──────────┐  ┌──────────┐  ┌──────────┐
│  [Icon]  │  │  [Icon]  │  │  [Icon]  │
│  Check-  │  │  Teeth   │  │  Braces  │
│   up     │  │  Whiten  │  │          │
│  ─────   │  │  ─────   │  │  ─────   │
│  1-line  │  │  1-line  │  │  1-line  │
│  [More→] │  │  [More→] │  │  [More→] │
└──────────┘  └──────────┘  └──────────┘
┌──────────┐  ┌──────────┐  ┌──────────┐
│  Root    │  │ Implants │  │  Kids    │
│  Canal   │  │          │  │ Dentist  │
└──────────┘  └──────────┘  └──────────┘
```

**Structure:**
```html
<section id="services">
  <div class="section__header">
    <span class="label-md">What We Do</span>
    <h2>Everything Your Smile Needs</h2>
  </div>
  <div class="services__grid">     <!-- CSS Grid: 3col desktop, 2col tablet, 1col mobile -->
    <div class="service__card">
      <div class="service__icon">  <!-- Solar SVG icon -->
      <h3 class="service__name">
      <p class="service__desc body-md">
      <a class="btn-link">Learn More →</a>
```

**APEX Notes:**
- Card: `background: rgba(255,255,255,0.4); backdrop-filter: blur(4px); border: 1px solid #E2E0D8;`
- Hover: orange left-border accent `border-left: 2px solid #F97316`
- Icon: Solar linear, 24px, color `#F97316`
- Motion: ScrollTrigger stagger reveal — cards fan in from bottom, 80ms apart

---

### `#why-us` — Section 4: Why Choose Us

```
┌─────────────────────┐  ┌─────────────────────┐
│  🦷 Gentle & Pain-  │  │  📍 Easy to Reach    │
│     less            │  │                     │
│  "We use the        │  │  "Conveniently..."  │
│   latest..."        │  │                     │
└─────────────────────┘  └─────────────────────┘
┌─────────────────────┐  ┌─────────────────────┐
│  💰 Clear Pricing   │  │  👨‍👩‍👧 Family Friendly │
│                     │  │                     │
│  "No surprises..."  │  │  "Age 5 to 85..."   │
└─────────────────────┘  └─────────────────────┘
```

**Structure:**
```html
<section id="why-us">
  <div class="section__header">
    <span class="label-md">Why Patients Choose Us</span>
    <h2>Dentistry That Puts You First</h2>
  </div>
  <div class="why__grid">          <!-- 2×2 grid -->
    <div class="why__card">
      <div class="why__icon">
      <h3>
      <p class="body-md">
```

**APEX Notes:**
- Full-bleed section background: `#FFFFFF`
- Cards: glass surface, gradient border shell on hover
- Left-align content inside card for legibility
- Motion: scroll reveal from left (col 1) and right (col 2) — slight asymmetry for visual interest

---

### `#team` — Section 5: Meet the Doctor(s)

```
              ┌────────────────────────────┐
              │   [Circular Photo]          │
              │   Dr. Priya Sharma          │
              │   BDS, MDS                  │
              │   ── ── ── ── ── ──         │
              │   2-line bio in plain       │
              │   language                  │
              │   [Cosmetic] [Implants]     │  ← tag pills
              └────────────────────────────┘
```

**Structure:**
```html
<section id="team">
  <div class="section__header">
    <span class="label-md">Your Care Team</span>
    <h2>Doctors Who Listen</h2>
  </div>
  <div class="team__grid">
    <div class="team__card">
      <div class="team__photo-wrapper">  <!-- gradient border shell wrapper -->
        <img class="team__photo">        <!-- circular: border-radius: 9999px -->
      <div class="team__info">
        <h3 class="team__name">
        <span class="team__title label-md">
        <p class="team__bio body-md">
        <div class="team__tags">
          <span class="tag">            <!-- pill tag: border-radius: 9999px -->
```

**APEX Notes:**
- Photo wrapper: gradient border shell (orange → pink → purple), `border-radius: 9999px`
- Tag pills: `border-radius: 9999px`, background `#F4F2EB`, text `label-md`
- 1–3 doctors: auto-center layout with `justify-content: center` in grid

---

### `#reviews` — Section 6: Testimonials

```
" [Large decorative quote mark]

┌───────────────┐  ┌───────────────┐  ┌───────────────┐
│  ★★★★★        │  │  ★★★★★        │  │  ★★★★★        │
│  "I was so    │  │  "Best clinic │  │  "My kids     │
│   nervous...  │  │   I've ever   │  │   love it..." │
│   but they    │  │   been to."   │  │               │
│   made it     │  │               │  │               │
│   easy."      │  │  — Ravi K.    │  │  — Meena S.   │
│  — Anjali R.  │  │  Root Canal   │  │  Kids Dental  │
└───────────────┘  └───────────────┘  └───────────────┘
```

**Structure:**
```html
<section id="reviews">
  <div class="section__header">
    <span class="label-md">Patient Stories</span>
    <h2>Real People. Real Results.</h2>
  </div>
  <div class="reviews__grid">
    <div class="review__card">
      <div class="review__stars">      <!-- 5× star SVG -->
      <blockquote class="body-md">
      <div class="review__author">
        <span class="review__name label-md">
        <span class="review__treatment">
```

**APEX Notes:**
- Card shadow: `rgba(236, 72, 153, 0.1) 0px 10px 15px -3px` (pink glow — per APEX spec)
- Background: `#F4F2EB` surface
- Large `"` quote mark: decorative, `color: #F97316`, `opacity: 0.15`, positioned behind card
- Mobile: swipeable carousel (CSS scroll-snap)

---

### `#gallery` — Section 7: Before & After Gallery

```
  ┌────────────────────────────────────────────┐
  │  [BEFORE ←────────────────────→ AFTER]    │
  │   [drag handle divider]                    │
  │   Label: Teeth Whitening                   │
  └────────────────────────────────────────────┘
  ◀  ●  ○  ○  ▶    ← Carousel dots navigation
```

**Structure:**
```html
<section id="gallery">
  <div class="section__header">
    <span class="label-md">Transformations</span>
    <h2>See the Difference</h2>
  </div>
  <div class="gallery__carousel">
    <div class="gallery__item">
      <div class="before-after">
        <img class="before">
        <img class="after">
        <div class="divider-handle">   <!-- draggable reveal handle -->
      <span class="label-md">Teeth Whitening</span>
  <div class="gallery__nav">          <!-- dot navigation -->
```

**APEX Notes:**
- Section background: `#F4F2EB`
- Divider handle: orange `#F97316` pill with left/right arrows
- Before label: `label-md`, uppercase, left-aligned; After label: right-aligned
- JS: CSS clip-path reveal on drag (no external library needed)

---

### `#book` — Section 8: Appointment Booking Form ← PRIMARY CONVERSION

```
┌───────────────────────────────────────────────────────────────┐
│  [Gradient Background: orange → pink → indigo]                │
│                                                               │
│   ┌────────────────────────────────────────────────────┐     │
│   │  Book Your Appointment                              │     │
│   │  We'll confirm your slot within 2 hours.           │     │
│   │                                                     │     │
│   │  [Full Name ___________________]                    │     │
│   │  [Mobile Number _______________]                    │     │
│   │  [Service ▼ ___________________]                    │     │
│   │  [Mon] [Tue] [Wed] [Thu] [Fri] [Sat]                │     │
│   │  ○ Morning  ○ Afternoon  ○ Evening                  │     │
│   │  [Message (optional) ___________]                   │     │
│   │                                                     │     │
│   │  [Book My Appointment →]                            │     │
│   │  🔒 Your details are safe with us. No spam.         │     │
│   └────────────────────────────────────────────────────┘     │
└───────────────────────────────────────────────────────────────┘
```

**Structure:**
```html
<section id="book">
  <div class="book__bg">           <!-- gradient + overlay -->
  <div class="book__card">         <!-- glass card, gradient border shell -->
    <div class="book__header">
      <span class="label-md">Get Started Today</span>
      <h2>Book Your Appointment</h2>
      <p class="body-md">We'll call you within 2 hours to confirm.</p>
    <form id="appointment-form" novalidate>
      <div class="form__field">
        <label for="name">Full Name</label>
        <input type="text" id="name" required>
      <div class="form__field">
        <label for="phone">Mobile Number</label>
        <input type="tel" id="phone" required>
      <div class="form__field">
        <label for="service">I'm Interested In</label>
        <select id="service">
          <option>General Check-up</option>
          <option>Teeth Whitening</option>
          <option>Braces & Aligners</option>
          <option>Root Canal</option>
          <option>Dental Implants</option>
          <option>Kids Dentistry</option>
          <option>Other</option>
      <div class="form__field">
        <label>Preferred Day</label>
        <div class="day-selector">   <!-- pill toggle buttons -->
          <button type="button" data-day="Mon">Mon</button> ×6
      <div class="form__field">
        <label>Preferred Time</label>
        <div class="time-selector">  <!-- radio group styled as pills -->
      <div class="form__field">
        <label for="message">Anything we should know? (Optional)</label>
        <textarea id="message">
      <button type="submit" class="btn-primary btn-full">
        Book My Appointment →
      <p class="form__privacy label-md">
        🔒 Your details are safe with us. No spam, ever.
    <!-- Success state (hidden by default, shown on submit) -->
    <div class="form__success" hidden>
      <h3>You're all set! 🎉</h3>
      <p>We'll call you at [number] within 2 hours to confirm your slot.</p>
```

**APEX Notes:**
- Section background: `bg-gradient-to-r from-orange-400 via-pink-500 to-indigo-500`
- Form card: `background: rgba(255,255,255,0.4); backdrop-filter: blur(12px);`
- Gradient border shell: orange → pink → purple
- Day selector: pill buttons, selected state = `background: #F97316; color: #FFFFFF`
- Submit button: full-width, `background: #F4F2EB`, `color: #27272A`, `border-radius: 3px`, `padding: 16px`
- Input min-height: 48px (mobile tap target compliance)
- Validation: inline red error text below field, no alert() popups

---

### `#location` — Section 9: Location & Hours

```
┌───────────────────────────────────┬───────────────────────────┐
│                                   │  📍 Address               │
│   [Google Maps Embed]             │  123 Main Street,         │
│                                   │  [Landmark], Chennai      │
│                                   │  ─────────────────────    │
│                                   │  🕐 Opening Hours         │
│                                   │  Mon–Sat   9AM – 8PM      │
│                                   │  Sunday    10AM – 2PM     │
│                                   │  ─────────────────────    │
│                                   │  [Get Directions ↗]       │
│                                   │  [WhatsApp Us]            │
└───────────────────────────────────┴───────────────────────────┘
```

**Structure:**
```html
<section id="location">
  <div class="location__grid">     <!-- 2-col: map | info -->
    <div class="location__map">
      <iframe>                     <!-- Google Maps embed -->
    <div class="location__info">
      <div class="location__address">
        <span class="label-md">Find Us</span>
        <address>
      <div class="location__hours">
        <span class="label-md">Opening Hours</span>
        <table class="hours__table">
          <tr><td>Mon – Sat</td><td>9:00 AM – 8:00 PM</td></tr>
          <tr><td>Sunday</td><td>10:00 AM – 2:00 PM</td></tr>
      <div class="location__actions">
        <a class="btn-primary" href="[maps-url]">Get Directions ↗</a>
        <a class="btn-secondary" href="[whatsapp-url]">WhatsApp Us</a>
```

**APEX Notes:**
- Map: rounded `0px` (flat corners), full height of info column
- Hours table: `border-collapse: separate; border-spacing: 0 8px;`
- "Today" row: highlight with `color: #F97316` if JS detects current day

---

### `<footer>` — Section 10

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]                                                     │
│  Gentle dental care for every smile.                        │
│                                                             │
│  Services  |  About  |  Contact  |  Privacy Policy         │
│                                                             │
│  📞 [Phone]   💬 [WhatsApp]   📧 [Email]                   │
│                                                             │
│  [Instagram]  [Facebook]                                    │
│                                                             │
│  © 2025 [Clinic Name]. All rights reserved.                 │
└─────────────────────────────────────────────────────────────┘
```

**APEX Notes:**
- Background: `#18181B` (neutral dark)
- Text: `#A1A1AA` (text-secondary) for links, `#FFFFFF` for primary text
- Logo: white version
- Thin top border: `1px solid #27272A`
- Social icons: Solar set, 20px, hover → `#F97316`

---

## CSS Architecture

### `tokens.css`
```css
:root {
  /* Colors */
  --color-primary:        #F97316;
  --color-secondary:      #EC4899;
  --color-tertiary:       #6366F1;
  --color-neutral:        #18181B;
  --color-background:     #FFFFFF;
  --color-surface:        #F4F2EB;
  --color-text-primary:   #18181B;
  --color-text-secondary: #A1A1AA;
  --color-border:         #E2E0D8;
  --color-accent:         #F97316;

  /* Typography */
  --font-family:          'Inter', sans-serif;
  --font-display-size:    clamp(48px, 10vw, 128px);
  --font-body-size:       14px;
  --font-label-size:      12px;

  /* Spacing */
  --space-base:    4px;
  --space-sm:      8px;
  --space-md:      16px;
  --space-lg:      24px;
  --space-xl:      32px;
  --space-2xl:     48px;
  --space-3xl:     64px;
  --space-4xl:     96px;

  /* Radii */
  --radius-sm:     3px;
  --radius-md:     4px;
  --radius-lg:     8px;
  --radius-xl:     32px;
  --radius-full:   9999px;

  /* Blur */
  --blur-sm:  4px;
  --blur-md:  12px;

  /* Shadows */
  --shadow-lg:   rgba(0,0,0,0.25) 0px 25px 50px -12px;
  --shadow-pink: rgba(236,72,153,0.1) 0px 10px 15px -3px,
                 rgba(236,72,153,0.1) 0px 4px 6px -4px;
  --shadow-sm:   rgba(0,0,0,0.05) 0px 1px 2px 0px;

  /* Gradients */
  --gradient-hero:   linear-gradient(to right, #FB923C, #EC4899, #6366F1);
  --gradient-border: linear-gradient(to right bottom, #FB923C, #EC4899, #9333EA);
  --gradient-fade:   linear-gradient(to top, rgba(244,242,235,0.4), transparent);

  /* Motion */
  --duration-fast:   150ms;
  --duration-base:   300ms;
  --duration-slow:   500ms;
  --ease-default:    ease;
  --ease-out:        cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Utility Classes (base.css)
```css
.label-md   { font-size: 12px; font-weight: 500; letter-spacing: 1.2px; text-transform: uppercase; }
.body-md    { font-size: 14px; font-weight: 400; line-height: 22.75px; }
.display-lg { font-size: var(--font-display-size); font-weight: 500; letter-spacing: -0.05em; }

.glass      { background: rgba(255,255,255,0.4); backdrop-filter: blur(var(--blur-sm)); }
.glass-md   { background: rgba(255,255,255,0.4); backdrop-filter: blur(var(--blur-md)); }

/* Gradient border shell helper */
.gradient-border-shell {
  padding: 1px;
  border-radius: 8px;
  background: var(--gradient-border);
}
.gradient-border-shell > * {
  border-radius: 7px; /* 1px less than shell */
  background: var(--color-background);
}
```

---

## JavaScript Architecture

### `main.js`
- Nav transparency toggle on scroll
- Smooth scroll for all `href="#..."` anchors
- Mobile menu open/close
- GSAP + ScrollTrigger import and init
- Current day highlight in hours table

### `gsap-animations.js`
```
Page Load:
  - Hero headline: y:40 → y:0, opacity 0→1, delay 0ms
  - Hero sub:      y:40 → y:0, opacity 0→1, delay 150ms
  - Hero CTAs:     y:40 → y:0, opacity 0→1, delay 300ms

ScrollTrigger (each section):
  - section__header: fade + slide up, trigger at 80% viewport
  - .service__card:  stagger 0.08s, slide up from y:30
  - .why__card:      stagger 0.1s, alternating left/right
  - .review__card:   stagger 0.08s, slide up
  - .team__card:     scale 0.95→1, fade in

Duration: 500ms | Ease: cubic-bezier(0.4, 0, 0.2, 1)
```

### `form.js`
- Real-time validation (blur event per field)
- Day selector toggle (single-select)
- Time selector radio styling
- Submit handler:
  1. Validate all required fields
  2. Show loading state on button
  3. POST to backend / form service endpoint
  4. On success: hide form, show `.form__success`
  5. On error: show inline error message
- Analytics event: `gtag('event', 'appointment_form_submit')`

---

## Responsive Breakpoints

| Breakpoint | Width | Changes |
|---|---|---|
| Mobile | < 640px | 1-column grid, stacked sections, hamburger nav |
| Tablet | 640px–1024px | 2-column services, hero card narrower |
| Desktop | > 1024px | 3-column services, 2-column location, full nav |

---

## Analytics Event Map

| Event Name | Trigger |
|---|---|
| `cta_hero_book` | Click "Book Free Consultation" in hero |
| `cta_hero_call` | Click "Call Us Now" in hero |
| `cta_nav_book` | Click "Book Now" in nav |
| `appointment_form_submit` | Successful form submission |
| `click_to_call_sticky` | Sticky call button tap (mobile) |
| `click_whatsapp` | WhatsApp button click |
| `scroll_depth_50` | User scrolls past 50% of page |
| `scroll_depth_form` | User reaches `#book` section |

---

## SEO Checklist

- [ ] `<title>` tag with clinic name + city + keyword
- [ ] `<meta name="description">` ≤ 155 characters
- [ ] `<meta property="og:*">` Open Graph tags
- [ ] `<link rel="canonical">` URL
- [ ] LocalBusiness JSON-LD in `<head>` (name, address, phone, hours, geo)
- [ ] `<h1>` used once (hero headline)
- [ ] `<h2>` per section header
- [ ] All images have descriptive `alt=""` attributes
- [ ] Google Maps embed with `title` attribute
- [ ] `loading="lazy"` on below-fold images
- [ ] `fetchpriority="high"` on hero image
- [ ] `robots.txt` and `sitemap.xml` at root

---

## Third-Party Dependencies

| Library | Purpose | Load Strategy |
|---|---|---|
| Google Fonts (Inter) | Typography | `<link rel="preconnect">` in `<head>` |
| GSAP + ScrollTrigger | Scroll animations | Defer, load from CDN |
| Google Maps Embed | Location map | Lazy iframe load |
| Google Analytics 4 | Tracking | Async in `<head>` |
| Google reCAPTCHA v3 | Form spam protection | Load on form focus |

---

*End of Structure.md v1.0*
