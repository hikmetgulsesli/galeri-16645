/* design-tokens.ts — re-export design token values for JS usage */
export const TOKENS = {
  colors: {
    error: "#ffb4ab",
    secondary: "#b1c6f9",
    surfaceContainerHigh: "#222a3d",
    surfaceContainer: "#171f33",
    primaryContainer: "#4d8eff",
    background: "#0b1326",
    surfaceContainerLow: "#131b2e",
    surface: "#0b1326",
    primary: "#adc6ff",
    surfaceContainerHighest: "#2d3449",
    onBackground: "#dae2fd",
    onSurface: "#dae2fd",
    onSurfaceVariant: "#c2c6d6",
    tertiary: "#ffb786",
    outline: "#8c909f",
    outlineVariant: "#424754",
  },
  fonts: {
    headline: "'Manrope', sans-serif",
    body: "'Inter', sans-serif",
    label: "'Inter', sans-serif",
  },
  radius: {
    default: "0.25rem",
    lg: "1rem",
    xl: "1.25rem",
    full: "9999px",
  },
} as const;
