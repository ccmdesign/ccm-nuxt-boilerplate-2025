# Token Inconsistency Audit

## Executive Summary
- Two competing token systems (`src/public/css/tokens/` vs. `src/public/css/vars/`) ship different naming conventions, so components and utilities resolve to whichever file loads last, leading to unpredictable colors.
- The primitive layer references tokens that never exist (e.g., `--color-base`, `--black-hsl`), so every generated tint/shade/alpha custom property in `primitive-colors-shades-and-tints.css` falls back to `initial`.
- Semantic tokens rely on names that are never defined (`--color-base-02`, `--color-primary`), so consumer components inherit invalid values or leak theme primitives directly.

## Detailed Findings

### 1. Primitive Layer Breaks Its Own Contracts
- `--hsl-yellow` omits the hue/saturation comma in both primitive and legacy sources (`src/public/css/tokens/primitive-colors.css:8`, `src/public/css/vars/colors.css:12`), producing an invalid HSL tuple that browsers ignore.
- The tint map bootstraps from `var(--color-base)`, yet primitives never define `--color-base`; only the theme layer does (`src/public/css/tokens/primitive-colors-shades-and-tints.css:4` vs. `src/public/css/themes/default/colors.css:13`). That inverts the intended dependency (primitive → semantic → theme) and makes the generated tints useless until a theme file is loaded.
- Shade aliases mix the new `--color-*` convention with legacy `--*-color` variables (`src/public/css/tokens/primitive-colors-shades-and-tints.css:99`), so half the formulas reference tokens that do not exist.
- Alpha tokens pull from `--black-hsl`, `--white-hsl`, `--base-hsl`, etc. (`src/public/css/tokens/primitive-colors-shades-and-tints.css:193`), but primitives only expose `--hsl-*` names. Every alpha variable therefore resolves to `hsla(var(undefined), ...)` and collapses to transparent.

### 2. Semantic Layer Depends on Undefined Inputs
- `--color-light: var(--color-base-02);` attempts to consume a token that is never emitted anywhere (`src/public/css/tokens/semantic-colors.css:6`). The intended source is the primitive tint `--color-base-tint-02`, so semantic tokens currently resolve to `inherit`.
- Semantic tokens for success/fail/warning/info point straight at primitive colors (`src/public/css/tokens/semantic-colors.css:11-14`), bypassing the semantic naming that the utilities expect (e.g., `--success-color` in `vars/colors.css:53`). This keeps legacy utilities coupled to primitives and blocks a clean semantic contract.
- `--outline-focus` in the miscellaneous semantic layer reads `var(--color-primary)` (`src/public/css/tokens/semantic-misc.css:11`), which only exists after a theme file executes. Without that theme import the focus ring falls back to transparent, contradicting the goal of theme-independent semantics.

### 3. Legacy `vars/` Layer Conflicts With New Primitives
- Legacy files emit the mirror image naming convention (`--base-color`, `--primary-color`) (`src/public/css/vars/colors.css:30-41`). Because utilities still import these files first, they mask the new primitives and keep the codebase locked to the old naming.
- The alias section in the legacy file (`src/public/css/vars/colors.css:47-56`) is the only place `--light-color`, `--success-color`, etc., are defined. Semantic tokens reintroduce different names (`--color-light`, `--color-success`), so consumers must guess which naming family is active.

### 4. Utility Layer Hard-Codes Legacy Tokens
- All color utility layers (`src/public/css/utils/color-utils-color.css:2`) resolve to `--base-color-*`, `--primary-color-*`, etc. None of these match the new `--color-*` tokens, so migrating components to the new convention instantly breaks the utility helpers.
- Utilities expect dozens of `--*-color-XX-shade` variables that only exist in the legacy files; the new primitives export `--color-*-shade-XX`. Until one system is retired, both variants must be maintained, multiplying the surface area for mistakes.

### 5. Theme Layer Coverage Is Incomplete
- The default theme defines HSL primitives (`--hsl-base`, `--hsl-primary`) and corresponding `--color-*` tokens (`src/public/css/themes/default/colors.css:4-15`), but it never emits any of the derived tint/shade variables expected by components (e.g., `--color-primary-tint-10`). As a result, semantic tokens fall back to the primitive layer that is already broken.
- Theme misc tokens rely on spacing and border primitives (`src/public/css/themes/default/misc.css:3-5`), but there is no guardrail ensuring those primitives exist if a consumer only imports the theme file. The lack of composition scripts makes ordering critical and fragile.

## Recommended Actions
- Collapse on a single naming scheme (`--color-*`), regenerate the tint/shade/alpha maps from a canonical source, and remove the legacy `src/public/css/vars/` layer.
- Fix primitive dependencies so every derived token is computed from values defined in the same layer (e.g., add `--color-base` + `--hsl-base` to primitives and reference those names consistently).
- Update semantic tokens to map to primitives explicitly (`--color-base-light: var(--color-base-tint-11)`), then refactor utilities/components to consume semantic tokens instead of primitives.
- Introduce validation (stylelint/Vitest snapshot) that asserts every exported semantic token resolves to a valid color to prevent silent regressions.
