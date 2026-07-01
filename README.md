<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-pillflow-action-menu/banner-full.png" alt="Pillflow Action Menu" width="640">
</p>

# @crazygl/hero-pillflow-action-menu

A row of pill-shaped action buttons where each pill expands its label on hover — Apple-tab-bar grade affordance.

## Demo
[Pillflow Action Menu](https://crazygl.com/hero/pillflow-action-menu)

## Install

```bash
npm install @crazygl/hero-pillflow-action-menu
```

## Usage

```tsx
import PillflowActionMenu from '@crazygl/hero-pillflow-action-menu';

export default function Hero() {
  return (
    <PillflowActionMenu
      heading="Quick actions"
      items={'▶ | play\n♥ | favorite\n＋ | add'}
    />
  );
}
```

## Customise

- **Pills** — `items` (one `icon | label` per line), `heading`.
- **Style** — `pillBg`, `pillText`, `activeBg`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- Compact secondary navigation or toolbars where icons stay tidy until intent.
- Product hero CTAs that reward hover with a labelled affordance.
- Tab-bar / quick-action strips on landing pages.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
