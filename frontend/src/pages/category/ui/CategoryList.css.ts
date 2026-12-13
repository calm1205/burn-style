import { globalStyle, style } from "@vanilla-extract/css"

import { vars } from "@/shared/ui/theme.css"

export const list = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: `1px solid ${vars.color.gray100}`,
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

globalStyle(`${list} > * + *`, {
  borderTop: `1px solid ${vars.color.gray100}`,
})

globalStyle(`.dark ${list} > * + *`, {
  borderTopColor: vars.color.gray700,
})
