import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.75rem",
  border: "none",
  background: "transparent",
  padding: "0.875rem 1rem",
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-gray-50)" },
    ".dark &:hover": {
      backgroundColor: "color-mix(in srgb, var(--color-gray-700) 40%, transparent)",
    },
  },
})

export const danger = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.75rem",
  border: "none",
  borderTop: "1px solid var(--color-gray-100)",
  background: "transparent",
  padding: "0.875rem 1rem",
  textAlign: "left",
  color: "#dc2626",
  selectors: {
    "&:hover": { backgroundColor: "#fef2f2" },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderTopColor: "var(--color-gray-700)", color: "#f87171" },
    ".dark &:hover": { backgroundColor: "rgb(69 10 10 / 0.3)" },
  },
})

export const iconSlot = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: "var(--color-gray-100)",
  color: "var(--color-gray-500)",
  selectors: {
    ".dark &": {
      backgroundColor: "var(--color-gray-700)",
      color: "var(--color-gray-400)",
    },
  },
})

export const dangerIcon = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: "#fef2f2",
  color: "#dc2626",
  selectors: {
    ".dark &": { backgroundColor: "rgb(69 10 10 / 0.4)", color: "#f87171" },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const labelWrap = style({ minWidth: 0, flex: 1 })

export const label = style({ fontSize: fontSize.sm, fontWeight: 600 })
