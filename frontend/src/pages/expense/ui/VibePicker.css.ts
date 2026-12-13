import { style } from "@vanilla-extract/css"

import { vars, space } from "@/shared/ui/theme.css"

export const grid = style({
  display: "grid",
  gridTemplateColumns: "1fr 16px 1fr",
  rowGap: `${space.md}`,
})

export const separator = style({
  height: "1px",
  width: "100%",
  alignSelf: "center",
  backgroundColor: vars.color.gray200,
  opacity: 0.6,
  selectors: { ".dark &": { backgroundColor: vars.color.gray700 } },
})
