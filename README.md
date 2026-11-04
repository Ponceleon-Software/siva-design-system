# SIVA Design System

This repository publishes the framework-neutral `@ponceleon-software/siva-design-tokens` package for the SIVA ERP, POS, and Social Commerce products. It contains semantic CSS defaults and a small theme resolver; product-specific React primitives and layouts remain in their existing repositories.

## Package

The package is published privately to GitHub Packages. The organization scope is required by the registry.

```ini
@ponceleon-software:registry=https://npm.pkg.github.com
```

Installers need GitHub Packages read access and a short-lived `GITHUB_TOKEN` in Actions or a personal access token with `read:packages` for local npm operations. Never commit a token. The package repository's release workflow publishes tagged versions using the workflow `GITHUB_TOKEN`.

## Contract

- `tokens.css` declares SIVA base, semantic, state, surface, radius, and shadow tokens. ERP values define the light default; dark mode values preserve the existing SIVA dark palette. Brand accent foreground and text colors are explicit tokens to keep content readable on accent fills and surfaces.
- `resolvePrimaryTokens(color)` normalizes a hex color and chooses the higher-contrast black or white foreground. It returns CSS variable values plus the measured contrast ratio.
- `resolveThemeVariables(preferences, product)` applies only the capabilities enabled for that product. ERP and POS enable the primary color; Social Commerce also has future background and radius extension points.
- Tenant persistence and DOM scope belong to each product. The resolver does not read storage, network data, or React.
- Success, warning, danger, and information colors are semantic and are never changed by tenant primary color.

## Component sizing contract

The three products share these visual metrics even when their React primitives differ:

- Controls: 32 px default, 28 px small, 36 px large; 10 px horizontal padding and 14 px label text.
- Radii: 10 px for menu and control surfaces, 12 px for buttons and inputs, 16 px for cards.
- Sidebar: 256 px expanded, 48 px collapsed; 32 px menu rows, 16 px icons, and 10 px monospace uppercase group labels.
- Cards: 16 px padding and a 1 px ring or border; badges: 20 px height and 12 px text.
- Product primitives keep their own interaction behavior, but they map to these metrics through local adapters.

The package does not include components, fonts, screens, or layout behavior. Consumers load their existing component primitives and map their local aliases to these tokens.
