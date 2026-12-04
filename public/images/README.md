# Site images

The site was designed to work **without any photos**: the hero uses an SVG/gradient composition
and the team uses avatars with initials. When you have real photos, put them in this folder and point to
their path in the content files (`src/config/content/pt/sections/`) — the components already use `next/image` (automatic optimization, lazy-loading and
modern formats).

## Where each photo goes

| Photo                                     | Field in `content/pt/`                | Suggested size            | Notes                                                 |
| ----------------------------------------- | ------------------------------------- | ------------------------- | ----------------------------------------------------- |
| Hero highlight (reception, office, smile) | `sections/hero.ts` → `image`          | 1200 × 1400 px (portrait) | Replaces the tooth illustration inside the blue card. |
| Photo of each professional                | `sections/team.ts` → `items[n].photo` | 600 × 600 px (square)     | Replaces the avatar with initials.                    |

## Example

```ts
// src/config/content/pt/sections/hero.ts
export const hero: HeroContent = {
  // ...
  image: {
    src: "/images/hero.jpg",
    alt: "Recepção iluminada da clínica Odonto Aurora", // "Bright reception area of the Odonto Aurora clinic"
    width: 1200,
    height: 1400,
  },
};

// src/config/content/pt/sections/team.ts
export const team: TeamContent = {
  items: [
    {
      name: "Dra. Helena Duarte",
      // ...
      photo: {
        src: "/images/equipe-helena.jpg",
        alt: "Dra. Helena Duarte sorrindo no consultório",
        width: 600,
        height: 600,
      }, // "Dr. Helena Duarte smiling in the office"
    },
  ],
};
```

The English files (`content/en/sections/`) spread the Portuguese ones, so add an English `alt` there too.

## Tips

- Prefer **JPG/WebP** up to ~300 KB; `next/image` automatically generates smaller versions.
- Write a descriptive `alt` (accessibility and SEO).
- Only use photos you have the right to use (your own, commissioned, or from stock sites with a proper license).
