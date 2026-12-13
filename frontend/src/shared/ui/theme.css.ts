import { createGlobalTheme, createGlobalThemeContract } from "@vanilla-extract/css"

export const vars = createGlobalThemeContract({
  color: {
    primary: "--color-primary",
    primaryHover: "--color-primary-hover",
    gray50: "--color-gray-50",
    gray100: "--color-gray-100",
    gray200: "--color-gray-200",
    gray300: "--color-gray-300",
    gray400: "--color-gray-400",
    gray500: "--color-gray-500",
    gray600: "--color-gray-600",
    gray700: "--color-gray-700",
    gray800: "--color-gray-800",
    gray900: "--color-gray-900",
  },
  fontSize: {
    xs: "--font-size-xs",
    sm: "--font-size-sm",
    md: "--font-size-md",
    lg: "--font-size-lg",
    xl: "--font-size-xl",
    "2xl": "--font-size-2xl",
    "3xl": "--font-size-3xl",
    "4xl": "--font-size-4xl",
  },
  fontWeight: {
    light: "--font-weight-light",
    medium: "--font-weight-medium",
    semibold: "--font-weight-semibold",
    bold: "--font-weight-bold",
  },
  space: {
    xs: "--space-xs",
    sm: "--space-sm",
    md: "--space-md",
    lg: "--space-lg",
    xl: "--space-xl",
    "2xl": "--space-2xl",
    "3xl": "--space-3xl",
    "4xl": "--space-4xl",
    "5xl": "--space-5xl",
    "6xl": "--space-6xl",
  },
})

createGlobalTheme(":root", vars, {
  color: {
    primary: "#2f74d0",
    primaryHover: "#1e5bb8",
    gray50: "#f7fafc",
    gray100: "#edf2f7",
    gray200: "#e2e8f0",
    gray300: "#cbd5e0",
    gray400: "#b3bed0",
    gray500: "#a0aec0",
    gray600: "#718096",
    gray700: "#4a5568",
    gray800: "#2d3748",
    gray900: "#1a1a1a",
  },
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.25rem",
    xl: "1.5rem",
    "2xl": "1.875rem",
    "3xl": "2.25rem",
    "4xl": "3.75rem",
  },
  fontWeight: {
    light: "300",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  space: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "2rem",
    "4xl": "2.5rem",
    "5xl": "5rem",
    "6xl": "6rem",
  },
})

export const fontSize = vars.fontSize
export const fontWeight = vars.fontWeight
export const space = vars.space

/** `@media` の条件には CSS 変数を使えないので、ここだけ JS の定数にする。 */
export const media = {
  md: "(min-width: 768px)",
} as const
