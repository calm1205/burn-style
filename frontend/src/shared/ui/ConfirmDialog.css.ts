import { style } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const dialog = style({
  position: "fixed",
  top: "50%",
  left: "50%",
  width: "60vw",
  transform: "translate(-50%, -50%)",
  borderRadius: "1rem",
  border: "none",
  padding: `${space["2xl"]}`,
  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  selectors: {
    "&::backdrop": { backgroundColor: "rgb(0 0 0 / 0.5)" },
    ".dark &": { backgroundColor: vars.color.gray800, color: vars.color.gray100 },
  },
})

export const message = style({ marginBottom: `${space["2xl"]}`, fontSize: fontSize.sm })

export const actions = style({ display: "flex", justifyContent: "center", gap: `${space.md}` })

export const cancel = style({
  borderRadius: "9999px",
  border: "none",
  padding: `${space.sm} ${space.lg}`,
  fontSize: fontSize.sm,
  color: vars.color.gray500,
  background: "transparent",
  selectors: {
    "&:hover": { backgroundColor: vars.color.gray100 },
    ".dark &": { color: vars.color.gray400 },
    ".dark &:hover": { backgroundColor: vars.color.gray700 },
    "&:disabled": { opacity: 0.5 },
  },
})

export const confirm = style({
  borderRadius: "9999px",
  border: "none",
  backgroundColor: "#dc2626",
  padding: `${space.sm} ${space.lg}`,
  fontSize: fontSize.sm,
  color: "white",
  selectors: {
    "&:hover": { backgroundColor: "#b91c1c" },
    ".dark &": { backgroundColor: "#b91c1c" },
    ".dark &:hover": { backgroundColor: "#dc2626" },
    "&:disabled": { opacity: 0.5 },
  },
})
