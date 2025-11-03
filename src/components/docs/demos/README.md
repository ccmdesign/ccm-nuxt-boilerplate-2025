# Component Demo Scaffolding

- Vue SFCs live in this directory and use the naming pattern `ccm-<component>-demo.vue`.
- Each demo includes a sibling metadata file named `ccm-<component>-demo.meta.json` describing variants, states, tokens, and dependencies.
- Automation from `scripts/generate-component-demos.ts` writes to both files; manual edits should preserve schema compatibility.
- Static HTML snapshots generated during review belong in `src/public/component-docs/` using the same component slug.
- Foundational imagery or shared assets for guidelines belong under `src/content/docs/guidelines/assets/`.
