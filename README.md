# Portfolio — Advanced CSS3 & Responsive Architecture

A fully responsive portfolio demonstrating CSS Grid, Flexbox,
CSS custom properties, and mobile-first design.

## Project Structure

```
portfolio/
├── index.html              ← Main HTML (semantic markup)
├── css/
│   ├── variables.css       ← Design tokens (light & dark mode)
│   ├── reset.css           ← Box model reset & base styles
│   ├── layout.css          ← CSS Grid & Flexbox page architecture
│   ├── components.css      ← All UI component styles
│   └── responsive.css      ← Mobile-first media queries
├── js/
│   └── theme.js            ← Light/dark mode toggle + localStorage
└── README.md
```

## How to Run

1. Open the `portfolio/` folder in VS Code
2. Install the **Live Server** extension (if not already installed)
3. Right-click `index.html` → **Open with Live Server**
4. The site opens at `http://127.0.0.1:5500`

## Key CSS Concepts Used

### CSS Grid
- `.shell`         — `grid-template-rows: auto 1fr auto` (nav/main/footer)
- `main`           — `grid-template-columns: 220px 1fr` (sidebar + content)
- `.hero-card`     — `grid-template-columns: 1fr auto` (text + stats)
- `.projects-grid` — `repeat(auto-fill, minmax(200px, 1fr))` (responsive cards)
- `.exp-card`      — `grid-template-columns: 40px 1fr auto` (logo/text/date)
- `.demo-grid`     — named `grid-template-areas` visualisation

### Flexbox
- `nav`            — space-between alignment
- `aside`          — vertical stack, horizontal on mobile
- `.hero-actions`  — wrapping button row
- `.skill-row`     — vertical skill list
- `.contact-list`  — icon + label rows

### CSS Custom Properties
- All colours, radii, shadows, and transitions live in `variables.css`
- `[data-theme="dark"]` overrides every token — one attribute flip = full dark mode

### Responsive Breakpoints (mobile-first)
- `< 400px`  — single column projects, smaller hero text
- `< 700px`  — collapsed sidebar, hidden nav links, 2-col projects
- `701–1023px` — tablet sidebar width
- `1024px+`  — full desktop layout
- `1280px+`  — wide desktop with extra padding
