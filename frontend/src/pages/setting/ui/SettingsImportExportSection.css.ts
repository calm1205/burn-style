import { style } from "@vanilla-extract/css"

import { vars } from "@/shared/ui/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const file = style({ display: "none" })
