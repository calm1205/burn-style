import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const dialog = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  width: "60vw",
  transform: "translate(-50%, -50%)",
  borderRadius: "1rem",
  border: "none",
  padding: "1.5rem",
  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  selectors: {
    "&::backdrop": { backgroundColor: "rgb(0 0 0 / 0.5)" },
    ".dark &": { backgroundColor: "var(--color-gray-800)", color: "var(--color-gray-100)" },
  },
})

export const message = style({ marginBottom: "1.5rem", fontSize: fontSize.sm })

export const actions = style({ display: "flex", justifyContent: "center", gap: "0.75rem" })

export const cancel = style({
  borderRadius: "9999px",
  border: "none",
  padding: "0.5rem 1rem",
  fontSize: fontSize.sm,
  color: "var(--color-gray-500)",
  background: "transparent",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-gray-100)" },
    ".dark &": { color: "var(--color-gray-400)" },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)" },
    "&:disabled": { opacity: 0.5 },
  },
})

export const confirm = style({
  borderRadius: "9999px",
  border: "none",
  backgroundColor: "#dc2626",
  padding: "0.5rem 1rem",
  fontSize: fontSize.sm,
  color: "white",
  selectors: {
    "&:hover": { backgroundColor: "#b91c1c" },
    ".dark &": { backgroundColor: "#b91c1c" },
    ".dark &:hover": { backgroundColor: "#dc2626" },
    "&:disabled": { opacity: 0.5 },
  },
})
