# Design review — 10 fixes

A critical review of the whole site (desktop 1440px and mobile 375px), covering the 10 weakest visual/UX points and what
changed in each. The side-by-side comparisons are in [`docs/revisao-design/`](revisao-design/).

| #   | Where            | Problem (before)                                                                                   | Fix (after)                                                                                                                  |
| --- | ---------------- | -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 1   | Hero (desktop)   | Trust badges wrapped onto 2 misaligned lines and the column ended "loose".                         | Badge strip in 3 columns with dividers and a baseline, closing the composition.                                              |
| 2   | Hero (mobile)    | Floating cards covered the tooth and overlapped each other.                                        | Smaller cards, chips hidden on phones and positions redistributed.                                                           |
| 3   | Numbers          | Suffixes ("anos", "/5") had the same weight as the number; long labels wrapped.                    | Smaller, lighter suffix, dividers between items on desktop and short labels.                                                 |
| 4   | Treatments       | Chips wrapped unevenly, cards were tall on mobile and had no action.                               | Icon next to the title on mobile, highlights as a checklist and a "Agendar" (Book) link on each card.                        |
| 5   | Features (bento) | A decorative ring ran behind the text; content was "pushed" down.                                  | Decoration in the top corner and content aligned to the top in all cards.                                                    |
| 6   | How it works     | Narrow timeline on desktop (lots of empty space) and right-aligned text that was hard to read.     | Horizontal 4-column timeline on desktop (section ~50% shorter), text always left-aligned and the step number as a watermark. |
| 7   | Section rhythm   | Testimonials and Insurance plans shared the same white background, breaking the alternation.       | Backgrounds alternate again (Insurance tinted, FAQ white).                                                                   |
| 8   | Insurance plans  | The insurance card had leftover space at the bottom and unbalanced heights.                        | Flexible column card with the note pinned to the bottom, separated by a line.                                                |
| 9   | Booking          | Placeholders with different sizes (Input smaller than Select on desktop) and an empty left column. | Uniform typography across fields and a WhatsApp card plus opening hours on the left.                                         |
| 10  | Header           | No indication of where the user is on the page.                                                    | Scrollspy: the current section's item is underlined and has `aria-current` (desktop and mobile menu).                        |

## Comparisons

![Hero desktop](revisao-design/01-hero.png)
![Hero mobile](revisao-design/02-hero-mobile.png)
![Numbers](revisao-design/03-numeros.png)
![Treatments mobile](revisao-design/04-tratamentos-mobile.png)
![Features](revisao-design/05-diferenciais.png)
![How it works](revisao-design/06-como-funciona.png)
![Backgrounds and insurance plans](revisao-design/07-08-fundos-e-convenios.png)
![Booking](revisao-design/09-agendamento.png)
