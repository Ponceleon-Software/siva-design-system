const HEX_COLOR = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;
const DEFAULT_PRIMARY = '#0f6b4a';
const DEFAULT_RADIUS = 0.75;

export const SIVA_THEME_CAPABILITIES = Object.freeze({
  erp: Object.freeze(['primary']),
  pos: Object.freeze(['primary']),
  'social-commerce': Object.freeze(['primary', 'background', 'radius']),
});

export const SIVA_STORE_RADIUS_PRESETS = Object.freeze({
  square: '0.375rem',
  balanced: '0.75rem',
  rounded: '1rem',
});

export function normalizeHexColor(value) {
  if (typeof value !== 'string') return null;
  const color = value.trim();
  if (!HEX_COLOR.test(color)) return null;
  if (color.length === 4) {
    return `#${color.slice(1).split('').map((channel) => channel + channel).join('')}`.toLowerCase();
  }
  return color.toLowerCase();
}

function linearChannel(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const color = normalizeHexColor(hex) ?? DEFAULT_PRIMARY;
  const channels = [1, 3, 5].map((index) => Number.parseInt(color.slice(index, index + 2), 16));
  return 0.2126 * linearChannel(channels[0]) +
    0.7152 * linearChannel(channels[1]) +
    0.0722 * linearChannel(channels[2]);
}

export function contrastRatio(first, second) {
  const high = Math.max(luminance(first), luminance(second));
  const low = Math.min(luminance(first), luminance(second));
  return (high + 0.05) / (low + 0.05);
}

/** Selects the stronger black/white text color and exposes its measured ratio. */
export function resolvePrimaryTokens(primary = DEFAULT_PRIMARY) {
  const color = normalizeHexColor(primary) ?? DEFAULT_PRIMARY;
  const darkForeground = '#111614';
  const lightForeground = '#ffffff';
  const darkRatio = contrastRatio(color, darkForeground);
  const lightRatio = contrastRatio(color, lightForeground);
  const foreground = darkRatio >= lightRatio ? darkForeground : lightForeground;
  const ratio = Math.max(darkRatio, lightRatio);

  return Object.freeze({
    color,
    foreground,
    contrastRatio: ratio,
    accessible: ratio >= 4.5,
    variables: Object.freeze({
      '--siva-color-primary': color,
      '--siva-color-primary-foreground': foreground,
      '--siva-color-primary-soft': `color-mix(in srgb, ${color} 14%, transparent)`,
      '--siva-color-primary-hover': `color-mix(in srgb, ${color} 88%, #000)`,
      '--siva-color-ring': color,
    }),
  });
}

/**
 * Resolves only theme fields enabled for a product. Tenant data is never
 * written here; callers decide where to persist and scope the returned vars.
 */
export function resolveThemeVariables(preferences = {}, product = 'erp') {
  const capabilities = SIVA_THEME_CAPABILITIES[product] ?? [];
  const variables = { ...resolvePrimaryTokens(
    capabilities.includes('primary') ? preferences.primary : DEFAULT_PRIMARY,
  ).variables };

  if (capabilities.includes('background')) {
    const background = normalizeHexColor(preferences.background);
    if (background) variables['--siva-store-canvas'] = background;
  }

  if (capabilities.includes('radius')) {
    const radiusPreset = SIVA_STORE_RADIUS_PRESETS[preferences.radiusPreset];
    const numericRadius = Number(preferences.radius);
    if (radiusPreset) {
      variables['--siva-store-radius'] = radiusPreset;
    } else if (Number.isFinite(numericRadius)) {
      variables['--siva-store-radius'] = `${Math.max(0, Math.min(2.5, numericRadius))}rem`;
    }
  }

  return Object.freeze(variables);
}
