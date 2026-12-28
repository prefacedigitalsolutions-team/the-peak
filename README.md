# The PEAK analytical: Client Website

## Is README ko padhne wale AI ke liye
- Reply Hinglish mein do.
- Code ek file/section at a time do, **NEW** ya **REPLACE** likh kar, aur batao aur kahan change karna hai.
- Pehle banner, phir neeche ke sections. Har ek ki alag `.tsx` aur `.css`.
- Sirf code do. Screenshot/test image nahi banani.
- Naye section ke liye `page.tsx` ki sirf import line aur usage do.
- "Adhi line / ek line me batao" bola jaye to utna hi jawab do.
- `MagButton` ko bina zarurat change mat karo.
- Koi file badalni ho aur uska code na dikha ho, to pehle wo file maango.

## Project
- Reference: https://www.peak.unicominfosol.com/
- Stack: Next.js (App Router), TypeScript, three.js, vanilla CSS
- Images sirf reference site ki: `/peak-img/...` (rewrite `next.config.ts` mein)

## Design System
**Colors** (multicolour nahi)
| Use | Color |
|---|---|
| Black (main background) | `#05080a` |
| Dark panel | `#0a1114` |
| Dark border | `#1c2c32` |
| White | `#ffffff` |
| Cyan (accent) | `#00e5ff` |
| Cyan on white background | `#007c8c` |
| Red (sirf thoda highlight) | `#ff2a3d` |
| Muted text (dark / light) | `#9fb1b8` / `#52646b` |
| Light border | `#e1e8ea` |

- **Border radius:** `1px` har jagah
- **Fonts** (`next/font/google`): headings Bricolage Grotesque (`var(--head)`), body Manrope
- **Headings:** zyada bade nahi. Section H2 `clamp(26px, 3vw, 38px)`, inner page H1 lagbhag `clamp(28px, 3.6vw, 48px)`
- **Section label:** 11px, uppercase, letter-spacing 0.18em, aage chhoti red line
- **Container:** `width: min(1180px, calc(100% - 32px))`
- **Layout:** saaf, standard, professional. Basic ya boring nahi.

## Buttons: `components/ui/MagButton`
- Effect: magnetic pull, letters flip, cyan sweep with red edge, 4 dots
- Props: `href`, `label`, `tone="solid" | "line"`, `className`
- `solid` = white button, dark text. `line` = border wala, white text
- White background par section CSS mein override:
```css
.section .mag-solid { background: #05080a; color: #fff; }
.section .mag-solid:hover { color: #05080a; }
```

## Animations
| Kahan | Kya |
|---|---|
| Home banner | Scroll par pinned (JS se), 4 slides, three.js 3D machines assemble hoti hain |
| Navbar | Floating island, menu mein image preview, scroll progress, active page link (cyan + red square) |
| Sections | IntersectionObserver se scroll reveal, stagger delay ke saath |
| About | Image wipe reveal, scroll par bharti line aur cards highlight |
| Consultancy | Banner ke auto tabs (progress bar, hover par pause), cards ka hover fill, process line draw |
| Footer | Links par 3D flip hover |

**Rules**
- Animation smooth ho aur page load slow na kare.
- three.js `dynamic(..., { ssr: false })` se load karo.
- 3D render sirf tab chale jab section screen par ho; unmount par geometry/material dispose karo.
- Reveal class React state se lagao, `classList` se manually nahi.
- `useEffect` mein direct synchronous `setState` nahi (lint error).

## Structure
- `app/layout.tsx`: fonts, Navbar, Footer. **Pages mein Navbar/Footer dobara mat lagao.**

| Route | Components | CSS class prefix |
|---|---|---|
| `/` | Home: H-bannar, H-offer, H-work, H-partners, H-about, H-featured, H-spotlight | `bx-` `of-` `hw-` `partners-` `about-` `featured-` `spotlight-` |
| `/scientific` | Scientific: S-banner, S-flim, S-areas | `scibanner-` `sciflim-` `sciarea-` |
| `/products` | Catalogue (data: `catalogue-data.ts`) | `catalogue-` |
| `/ilab` | Ilab: I-banner, I-techniques, I-process | `ilabbanner-` `ilabtech-` `ilabstep-` |
| `/industrial` | Industrial: In-banner, In-solutions | `indbanner-` `indsolution-` |
| `/about` | About: A-banner, A-work | `aboutbanner-` `aboutwork-` |
| `/consultancy` | Consultancy: C-banner, C-training, C-process | `consultbanner-` `consulttrain-` `consultstep-` |
| `/contact` | Contact, ContactGlobe | `contact-` |
| sab pages | Navbar, Footer | `nx-` `footer-` |

Naya class naam hamesha file/section ke naam se rakho.

## Status
Saare pages ban gaye, client approval pending.

**Baaki kaam**
- [ ] Contact form abhi `mailto` se chalta hai; API route banana hai
- [ ] Footer ka About link `/about` hai ya nahi, check karna
- [ ] Client se confirm: process steps ka text, FESEM resolution (reference site par "0.1 nm" galat lagta hai)
- [ ] `npm run build` chala kar final check