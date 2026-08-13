# Pop-Up FTL funnel, Phase A preview

Three standalone pages. No build step, no frameworks, no external requests.

- `index.html` landing page
- `checkout.html` registration checkout
- `thank-you.html` confirmation

## View it

From this folder:

```
python3 -m http.server 8080
```

Then open http://localhost:8080/index.html

A local server is recommended (the .ics download and clipboard copy behave best over
http). Double clicking `index.html` also works for reviewing the visual design.

## Font substitutions for the local preview

Aegan and Brittany are licensed fonts already loaded site-wide in GoHighLevel, so they
cannot be embedded here. The CSS font stacks list the real names first and fall through
to free stand-ins bundled in `assets/fonts`:

| Brand font | Used for | Local stand-in |
| --- | --- | --- |
| Aegan | headers | Bodoni Moda |
| Brittany | script subheaders | Parisienne |
| Playfair Display | editorial moments | Playfair Display, real |
| Montserrat | body | Montserrat, real |

Nothing needs to change for GoHighLevel. The stacks are written as
`'Aegan','AeganSub',Georgia,serif`, so the real Aegan resolves first once the page is
in GHL and the stand-in is never used.

## Placeholders still open

1. Ticket price, Logistics section and checkout summary
2. Seat count urgency line, final CTA
3. Refund policy, FAQ
4. Ticket inclusions, FAQ
5. Virginia testimonial quote, Virginia proof section, fallback copy is included there
6. Hotel recommendation, Logistics section

Also open: Instagram and Skool links on the thank you page, and the real photography
for the hero, the Virginia proof slot, and the eight speaker headshots.
