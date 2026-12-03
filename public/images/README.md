# Site images

The site was designed to work **without any photos**: the hero uses an SVG/gradient composition
and the team uses avatars with initials. When you have real photos, put them in this folder and point to
their path in `src/config/content/pt.ts` — the components already use `next/image` (automatic optimization, lazy-loading and
modern formats).

## Where each photo goes

| Photo                                     | Field in `content/pt.ts` | Suggested size            | Notes                                                 |
| ----------------------------------------- | ------------------------ | ------------------------- | ----------------------------------------------------- |
| Hero highlight (reception, office, smile) | `hero.image`             | 1200 × 1400 px (portrait) | Replaces the tooth illustration inside the blue card. |
| Photo of each professional                | `team.items[n].photo`    | 600 × 600 px (square)     | Replaces the avatar with initials.                    |

## Example

```ts
// src/config/content/pt.ts
hero: {
  // ...
  image: {
    src: "/images/hero.jpg",
    alt: "Recepção iluminada da clínica Odonto Aurora", // "Bright reception area of the Odonto Aurora clinic"
    width: 1200,
    height: 1400,
  },
},

team: {
  items: [
    {
      name: "Dra. Helena Duarte",
      // ...
      photo: { src: "/images/equipe-helena.jpg", alt: "Dra. Helena Duarte sorrindo no consultório", width: 600, height: 600 }, // "Dr. Helena Duarte smiling in the office"
    },
  ],
},
```

## Tips

- Prefer **JPG/WebP** up to ~300 KB; `next/image` automatically generates smaller versions.
- Write a descriptive `alt` (accessibility and SEO).
- Only use photos you have the right to use (your own, commissioned, or from stock sites with a proper license).
