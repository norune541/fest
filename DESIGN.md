---
tokens:
  color:
    canvas: "#f4f7fc"
    surface: "#ffffff"
    ink: "var(--foreground)"
    primary: "var(--primary)"
    accent: "var(--accent)"
    muted: "var(--muted-foreground)"
    line: "var(--border)"
  typography:
    display: "Geist Variable, sans-serif"
    body: "Geist Variable, sans-serif"
    code: "ui-monospace, SFMono-Regular, monospace"
  spacing:
    base: 8
    section: 96
---

# EdTech visual direction

## Direction

- **Design read:** An EdTech landing page about integrating AI into learning; help learners and educators understand an AI-supported study session and start an account.
- **Name:** fest.
- **Macrostructure:** Editorial learning studio: a bold course-like title leads to a lesson workspace, then a learning-path diagram, an AI tutoring interaction, and a concise set of next steps.
- **Type personality:** Contemporary grotesk with restrained monospace for lesson and AI interface metadata.
- **Palette family:** The existing cool paper, primary purple and warm yellow accent from `frontend/src/index.css`; auth illustrations provide supporting lavender and deep indigo tones.
- **Motion character:** Expressive but brief: one hero entrance and one-time section reveals. The SVG learning path stays still while its containing section reveals. No scroll-linked motion or scroll-jacking.
- **Rejected default:** Centered SaaS hero with violet gradient, generic dashboard, and equal feature cards.
- **Signature element:** A large lesson-workspace mockup crossing a bright green editorial hero, showing the learner and AI taking turns.

## Rules

- The page demonstrates AI-assisted learning with clearly illustrative lesson text and interface content.
- Preserve a readable learning sequence: learner question, contextual AI hint, learner action.
- Use the existing warm yellow accent for the expressive hero surface and small highlights; use the established purple primary for actions and focus states.
- Keep all illustrative content labeled as a demo; do not add real user outcomes, customer proof, or performance claims.
- Scroll reveals are one-shot, brief opacity and transform transitions. Reduced-motion users see content immediately.
- Keep responsive behavior, keyboard focus, semantic headings, and existing sign-up routes.

## Don'ts

- No unrelated green palette, glow cards, glass effects, or generic chatbot-only hero.
- No equal-weight feature-card rows as the page's main structure.
- No fabricated student outcomes, testimonials, ratings, or usage statistics.
- No motion that hides content, follows scroll position, or changes document layout.
