export type SivaThemeProduct = 'erp' | 'pos' | 'social-commerce';

export const SIVA_THEME_CAPABILITIES: Readonly<Record<SivaThemeProduct, readonly string[]>>;
export const SIVA_STORE_RADIUS_PRESETS: Readonly<Record<'square' | 'balanced' | 'rounded', string>>;

export interface ResolvedPrimaryTokens {
  readonly color: string;
  readonly foreground: string;
  readonly contrastRatio: number;
  readonly accessible: boolean;
  readonly variables: Readonly<Record<string, string>>;
}

export function normalizeHexColor(value: unknown): string | null;
export function contrastRatio(first: string, second: string): number;
export function resolvePrimaryTokens(primary?: string): ResolvedPrimaryTokens;
export function resolveThemeVariables(
  preferences?: { primary?: string; background?: string; radius?: number; radiusPreset?: string },
  product?: SivaThemeProduct,
): Readonly<Record<string, string>>;
