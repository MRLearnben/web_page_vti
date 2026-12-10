# EdTech Static Website Plan — VTI Solutions

> **Status**: Updated with VTI Solutions branding, calm navy/slate palette, expanded programs, and contact details. Ready for final approval to start implementation in `d:\VTI`.  
> **Target Audience**: UG/PG Arts & Science students, Engineering students (B.E/B.Tech/M.Tech), Working Professionals, and College Institutions (MoUs).

---

## 1. Brand Identity & Contact Details

- **Company Name**: **VTI Solutions**
- **Phone / WhatsApp**: `+91 84284 60424`
- **LinkedIn**: [https://www.linkedin.com/company/vtisolutions/](https://www.linkedin.com/company/vtisolutions/)
- **Brand Tone**: Calm, clear, and reliable—structured like a trusted academic and career partner rather than a high-pressure sales site.

---

## 2. Audience Strategy & Conversion Funnels

| Segment | Primary Goal | Key Hook | Schedule & Pricing Angle |
| :--- | :--- | :--- | :--- |
| **UG / PG Arts & Science** *(B.Sc, B.Com, BBA, BA, M.Sc, M.Com, MBA, MCA)* | First job readiness, internships, bridging non-CS backgrounds | *"No prior coding needed"* • Clear step-by-step career roadmap | Weekday evenings / weekends • Student-friendly fees & installments |
| **Engineering Students** *(B.E, B.Tech, M.Tech)* | Practical software/core depth, final-year capstones, campus placements | Production capstones, GitHub portfolio, DSA & technical interviews | Evenings / weekends / semester breaks • Campus hybrid |
| **Working Professionals** | Career transition, role upgrade, or structured upskilling | Weekend live cohorts + recorded sessions + mentor code/project reviews | Weekend live / evening batches • Flexible installments |
| **Colleges & Institutions (B2B2C)** | NAAC/NBA value-added courses (VAC), campus placement drives, FDPs | Institutional MoUs, structured syllabi, campus bootcamps | On-campus or hybrid aligned to the academic calendar |

---

## 3. Visual Design System & Layout Blueprint

### Color Palette (Calm, Crisp & Reliable)
- **Canvas & Surfaces**:
  - Primary Background: Crisp White `#FFFFFF`
  - Alternating Section Surface: Soft Gray `#F8FAFC`
  - Card / Input Subtle Surface: Cool Mist `#F1F5F9`
  - Hairline Borders: Slate Border `#E2E8F0`
- **Brand & Ink**:
  - Primary Navy (Headers, Primary Text, Hero Accents): Deep Navy `#0F172A` & Classic Navy `#1E3A5F`
  - Secondary Body Text: Slate Gray `#475569`
  - Interactive Accent (Primary Buttons, Active Tabs, Links): Slate Blue `#2563EB` (hover `#1D4ED8`)
  - Muted Secondary Accent (Outcome Tags, Verified Badges): Deep Slate Teal `#0F766E`

### Typography
- **Headings**: `Plus Jakarta Sans` (clean, confident geometric clarity)
- **Body**: `Inter` (`16px` base, `1.65` line-height for effortless reading)
- **Tech / Tool Tags**: `JetBrains Mono` (subtle pill tags for skills & tools)

### Sticky Navigation & Homepage Wireframe
- **Sticky Header**: Logo (`VTI Solutions`) | `Programs` | `For Students ▾` (`Arts & Science`, `Engineering`) | `Working Pros` | `For Colleges` | `Outcomes` | `[Counseling: +91 84284 60424]` / `[Explore Programs]`
- **Homepage Sections**:
  1. **Segmented Hero**: Calm, high-clarity headline + 3 clean quick-select cards (*Arts & Science*, *Engineering*, *Working Professionals*).
  2. **Trust & Credibility Strip**: Learners trained, college MoUs, industry mentors, structured project outcomes.
  3. **Filterable Programs Grid**: Clean tabs (`All`, `Arts & Science`, `Engineering`, `Working Professionals`) showcasing the 9 programs below.
  4. **3-Step Learning Method**: `Structured Foundations` → `Guided Capstone Projects` → `Interview & Career Readiness`.
  5. **Alumni Outcomes & Testimonials**: Calm, factual Before/After transition cards across non-tech, engineering, and working-pro cohorts.
  6. **For Colleges Banner**: Campus MoUs, Value-Added Courses (VAC), Faculty Development Programs (FDP).
  7. **FAQ Accordion**: Clear answers on eligibility, schedules, certificates, and student/installment support.
  8. **Final CTA & Footer**: Counseling CTA, direct phone/WhatsApp (`+91 84284 60424`), LinkedIn link, and legal pages.

---

## 4. Information Architecture (Routes)

```text
/                              → Segmented Homepage
/programs                      → Filterable Program Catalog (Audience, Domain, Format, Prerequisite)
/programs/[slug]               → Program Detail Page (Syllabus Accordion, Capstones, Roles, CTAs)
/tracks/arts-and-science       → Dedicated Landing Page for UG/PG Arts & Science Students
/tracks/engineering            → Dedicated Landing Page for B.E/B.Tech/M.Tech Students
/tracks/working-professionals  → Dedicated Landing Page for Working Professionals
/for-colleges                  → Campus MoUs, VAC, FDP & Placement Partnerships
/outcomes                      → Alumni Transitions & Success Stories
/mentors                       → Industry & Academic Mentors
/resources                     → Career Guides, Placement Prep & Articles
/contact                       → Free Career Counseling & Campus Inquiry Form (+91 84284 60424)
/legal/privacy & /legal/terms  → Privacy Policy & Terms
```

---

## 5. Page-by-Page Content & Expanded Program Catalog

### Homepage Hero Copy
- **Eyebrow**: `VTI Solutions • Skill & Career Development`
- **H1**: **Practical Skills Built for College Degrees and Working Careers.**
- **Subheadline**: Structured, mentor-led programs for **UG/PG Arts & Science students**, **Engineering graduates**, and **Working Professionals**—designed to turn classroom knowledge into job-ready capability.
- **Quick-Select Cards**:
  1. **Arts & Science (UG/PG)** — *Start without prior coding. Build practical skills in Data Analytics, Financial Tech, UI/UX & Digital Growth.*
  2. **Engineering (B.E / B.Tech / M.Tech)** — *Strengthen core software, Java/MERN, AI & Cloud skills with real capstones and placement prep.*
  3. **Working Professionals** — *Reliable weekend & evening cohorts built for steady career growth and domain transitions.*

### Trust Metrics Strip *(Editable placeholders in `src/data/site.ts`)*
- **Structured Cohorts**: Small-batch live & hybrid mentorship
- **Hands-On Capstones**: Portfolio-ready projects in every program
- **Campus & Industry Aligned**: Curriculum built for UG/PG & working schedules
- **Direct Support**: Dedicated career counseling & mock interviews

### Expanded Program Catalog (9 Programs)

| # | Program Title | Target Audience | Prerequisite | Schedule & Duration | Tools & Skills Covered | Target Roles |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Applied Data Analytics & Business Intelligence** | Arts & Science (B.Sc, B.Com, BBA, M.Sc) & Pros | No prior coding needed | 12 Weeks • Evening / Weekend | Excel, SQL, Power BI, Python Basics | Data Analyst, Business Analyst, MIS Analyst |
| **2** | **Full-Stack Web Engineering (MERN)** | Engineering & Career Switchers | Basic logic / Any degree | 16 Weeks • Live + Capstone | HTML/CSS, JS, React, Node.js, MongoDB, Git | Full-Stack Developer, Frontend/Backend Engineer |
| **3** | **Java & Spring Boot Enterprise Development** | Engineering (CS/IT/ECE) & Software Pros | Basic programming | 14 Weeks • Evening / Weekend | Core Java, OOP, Spring Boot, REST APIs, MySQL | Java Backend Developer, Software Engineer |
| **4** | **Python, Data Science & Applied AI** | Engineering, M.Sc/MCA & Tech Pros | Basic programming | 16 Weeks • Weekend Live | Python, Pandas, Scikit-Learn, SQL, LLM APIs | Junior Data Scientist, ML Engineer, AI App Dev |
| **5** | **Cloud & DevOps Foundations (AWS)** | Engineering & IT/Support Pros | Basic OS & networking | 12 Weeks • Weekend Live | Linux, AWS, Docker, GitHub Actions, Terraform | Cloud Engineer, DevOps Associate, SRE |
| **6** | **UI/UX & Product Design** | Arts & Science, Design & Pros | No coding needed | 10 Weeks • Live Studio | Figma, Wireframing, Design Systems, Prototyping | UI/UX Designer, Product Designer |
| **7** | **Digital Marketing, Analytics & Growth** | Arts & Science (B.Com, BBA, BA) & Pros | No coding needed | 10 Weeks • Evening / Weekend | SEO, Performance Ads, GA4, Content & Funnel Strategy | Digital Marketing Analyst, Growth Associate |
| **8** | **Accounting Tech, Tally & Financial Analytics** | Commerce & Management (B.Com, M.Com, BBA, MBA) | Commerce / Finance interest | 10 Weeks • Evening / Weekend | Tally Prime, Advanced Excel, Power BI, Financial Modeling | Accounts Executive, Financial Analyst, MIS |
| **9** | **Campus Placement & Career Readiness Accelerator** | Pre-final & Final-Year UG/PG Students | Open to all streams | 8 Weeks • Campus / Hybrid | Aptitude, DSA Foundations, Resume, Mock Interviews | Campus Placements & Entry-Level Tech/Analyst Roles |

### Track Landing Page Headlines
- **Arts & Science (`/tracks/arts-and-science`)**: *"Your Degree Is the Foundation. Practical Skills Complete It."* — Zero-to-one tracks in Data Analytics, Accounting Tech, Digital Marketing, and UI/UX tailored for B.Sc, B.Com, BBA, BA, M.Sc, and MBA learners.
- **Engineering (`/tracks/engineering`)**: *"Move Beyond Theory to Production-Grade Engineering."* — Build portfolio capstones in Java, MERN, Cloud, or AI/ML while preparing systematically for campus and off-campus technical interviews.
- **Working Professionals (`/tracks/working-professionals`)**: *"Steady, Structured Upskilling Around Your Workweek."* — Weekend live sessions, recorded backups, 1:1 mentor reviews, and practical transition roadmaps.
- **For Colleges (`/for-colleges`)**: *"Reliable Academic & Placement Partnerships for Institutions."* — NAAC/NBA-aligned Value-Added Courses (VAC), Skill Labs, Faculty Development Programs (FDP), and Final-Year Placement Bootcamps.

### Homepage FAQs
1. **I am from a B.Com, B.Sc, or BBA background. Can I join tech or analytics programs?** — Yes. Programs like Applied Data Analytics, Accounting Tech, UI/UX, and Digital Marketing start from first principles and require zero prior coding experience.
2. **Will sessions clash with my college classes or work hours?** — No. Student programs run in evening/weekend slots (or integrated campus hours for partner colleges), and working-professional batches run on weekends/evenings with session recordings.
3. **What kind of certification and project proof do I receive?** — You receive a verifiable VTI Solutions completion certificate alongside 2–3 documented, portfolio-ready capstone projects.
4. **How can I speak with a counselor or request a college MoU?** — Call or message us directly at **+91 84284 60424**, use the counseling form on `/contact`, or connect via LinkedIn.

---

## 6. Technical Architecture & Repository Structure

### Tech Stack
- **Framework**: **Astro 5** (`output: 'static'`) + **TypeScript**
- **Styling**: **Tailwind CSS** (clean design tokens for crisp white, soft gray, deep navy, and slate blue)
- **Content Engine**: **Astro Content Collections** (`.mdx` & `.json` validated with Zod schemas)
- **Search & Filtering**: Instant client-side program filtering + **Pagefind** static full-text search
- **SEO**: Auto-generated `sitemap.xml`, `robots.txt`, OpenGraph metadata, and `Schema.org` JSON-LD (`Course`, `EducationalOrganization`, `FAQPage`)
- **Zero-Backend Integrations**:
  - **Forms / Counseling Requests**: Web3Forms or Formspree (zero-server email/sheet submission)
  - **Direct Outreach**: Click-to-call & WhatsApp link (`+91 84284 60424`) + Cal.com embed option
  - **Payments / LMS**: External payment links & separate LMS subdomain when needed

### Folder Structure (`d:\VTI`)

```text
├── public/
│   ├── brochures/             # Downloadable PDF syllabi
│   ├── images/                # Brand assets, partner logos, OG images
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── common/            # Header, Footer, SEOHead, ContactStrip
│   │   ├── programs/          # ProgramCard, AudienceFilterIsland, SyllabusAccordion
│   │   ├── home/              # SegmentedHero, StatsStrip, OutcomesGrid, FAQAccordion
│   │   └── forms/             # CounselingForm, SyllabusModal, CollegeMoUForm
│   ├── content/
│   │   ├── config.ts          # Zod schemas for programs, outcomes, mentors, resources
│   │   ├── programs/          # 9 flagship program MDX files
│   │   ├── outcomes/          # Alumni transition stories
│   │   ├── mentors/           # Mentor profiles
│   │   └── resources/         # SEO articles & career guides
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   └── ProgramLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── programs/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── tracks/
│   │   │   ├── arts-and-science.astro
│   │   │   ├── engineering.astro
│   │   │   └── working-professionals.astro
│   │   ├── for-colleges.astro
│   │   ├── outcomes.astro
│   │   ├── mentors.astro
│   │   ├── resources/
│   │   └── contact.astro
│   └── data/
│       ├── site.ts            # VTI Solutions name, +91 84284 60424, LinkedIn URL
│       └── partners.ts        # Partner colleges & hiring network
├── astro.config.mjs
└── package.json
```

---

## 7. Free Static Hosting Comparison (Commercial EdTech Use)

| Platform | Free Bandwidth | Build / Resource Limits | Commercial Use Allowed? | Custom Domain + SSL | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Cloudflare Pages** *(Recommended)* | **Unlimited** static bandwidth | 500 builds/mo, max 20,000 files, 25 MiB/file | **Yes** | Yes | **Best Choice.** Commercial use allowed + unlimited static traffic protects against campus/ad traffic spikes. |
| **2. Netlify (Free)** | ~15 GB/mo *(within 300 credits/mo)* | ~20 production deploys/mo *(shared from 300 credits)* | **Yes** | Yes | Good secondary option; site pauses when 300 monthly credits run out. |
| **3. Firebase Hosting (Spark)** | 10 GB/mo | 10 GB storage, CLI/GitHub deploy | **Yes** | Yes | Solid Google CDN; convenient if pairing with Firebase later. |
| **4. Vercel (Hobby)** | 100 GB/mo | Fair-use builds | **No (Personal only)** | Yes | Requires paid Pro plan (\$20/mo) for commercial business sites. |
| **5. GitHub Pages** | 100 GB/mo (soft) | 1 GB repo/site max | **No (Non-commercial / OSS only)** | Yes | Not permitted for commercial company websites per GitHub terms. |

---

## 8. Implementation Roadmap (Starts After Your Approval)

1. **Phase 1 — Scaffold & Design System**: Initialize Astro + Tailwind + TypeScript in `d:\VTI`, configure `Plus Jakarta Sans` / `Inter`, crisp white/soft gray/deep navy/slate blue tokens, `BaseLayout`, Header, and Footer with VTI Solutions contact info.
2. **Phase 2 — Content Collections & Schemas**: Define Zod schemas in `src/content/config.ts` and populate all 9 programs, alumni outcomes, mentors, and FAQs.
3. **Phase 3 — Pages & Interactive Filters**: Build Homepage, `/programs` filterable catalog, `/programs/[slug]` detail template, `/tracks/*` pages, `/for-colleges`, `/outcomes`, and `/contact`.
4. **Phase 4 — SEO, Search & Verification**: Add `sitemap.xml`, JSON-LD schemas, Pagefind search, run `npm run build`, and visually verify all pages in the browser.
5. **Phase 5 — Deployment Prep**: Connect GitHub repo to **Cloudflare Pages** (`npm run build` → `dist/`) and bind your custom domain.
