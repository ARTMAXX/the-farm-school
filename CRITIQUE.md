# 5-Dimension Critique — The Farm School Homepage

| Dimension | Score | Evidence |
|---|---|---|
| **Philosophy alignment** | 8/10 | Field-notebook metaphor consistent: numbered marginalia (01–07), hairline rules, mono labels, single honey accent, one green colour block. WhatsApp float feels generic (not notebook-native). |
| **Visual hierarchy** | 9/10 | Squint test passes: hero h1 dominates (4.5× body), numbered sections create rhythm, green band is sole colour inversion, rail reinforces structure. Type scale intentional (clamp, max-width 65ch). |
| **Craft quality** | 7/10 | 8pt-grid via clamp, ≤4 hues (paper, green, honey, ink), 3 font families (display/body/mono — mono marginalia justified). **Missing Tweaks panel** (required), variant exploration, some interaction states incomplete. |
| **Functionality** | 7/10 | Form → WhatsApp deep link (no backend), skip link, semantic landmarks, JSON-LD. **Missing**: form loading/disabled state, button :focus-visible on all variants, card :focus for keyboard nav. |
| **Originality** | 8/10 | Field-notebook for education is fresh. Numbered side rail + word-blur headline + single colour block = distinctive. Honey-on-paper contrast fix shows craft. |

**Overall: 7.8/10** — Strong concept, needs web-design-engineer compliance items.

---

## Severity-Sorted Fixes

### Critical (web-design-engineer requirements)
1. **Add Tweaks panel** — Live parameter adjustment (theme, spacing, motion, variant toggles)
2. **Expose 2+ creative variants** in Tweaks (e.g., "Editorial dense" vs "Field sparse" layout density; "Warm honey" vs "Cool sage" accent)
3. **Complete interaction states** — form loading/disabled, all buttons :active/:focus-visible, cards :focus for keyboard

### High
4. **Honest placeholders** — Current gradient slots are good; make them more explicit with aspect-ratio badges and "Image pending" copy
5. **Device frame wrapper** — Optional iframe embed for presentation contexts
6. **WhatsApp float redesign** — Make it feel like a field-notebook margin note, not a generic FAB

### Medium
7. **Variant: "Editorial" density** — Tighter spacing, smaller hero, more content visible
8. **Variant: "Cool accent"** — Swap honey for a muted sage/teal for brand exploration
9. **Focus styles on mobile sheet links** — Currently only hover
10. **Reduce motion: hero zoom** — Currently only disables blur, not the scale animation

### Quick Wins
- Add `text-wrap: pretty` to all headlines (already on body)
- Stagger tile reveal delays more visibly (0.08s → 0.12s)
- Chip hover: subtle scale + honey border