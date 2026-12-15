# Operandai design system

Read `DESIGN_SYSTEM.md` before any design or code work here. It holds the rules (match Figma, invent nothing, tokens only), the motion, hover and status conventions, and the generated token and component reference.

- Figma source of truth: CRAFT file, Design System page (file key `w06xFGAfNuBRs5x5HpooJL`). Each component's header comment names its Figma node.
- After changing anything in `tokens/`, a component, or `keel.json`, run `npm run tokens`: it regenerates the CSS and the generated parts of `DESIGN_SYSTEM.md`.
- Check with `npm run check` and `npm run build` before committing. Work on a branch; `main` deploys the style guide.
