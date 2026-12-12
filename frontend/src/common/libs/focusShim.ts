const AMOUNT_INPUT = "[data-expense-amount]"

/** iOSキーボードをユーザージェスチャー内で立ち上げるためのshim input参照。 */
export const focusShimRef: { current: HTMLInputElement | null } = { current: null }

/** ユーザージェスチャー内で同期的に金額欄、未表示ならshimへfocusし、iOSテンキーを表示。 */
export const focusShim = () => {
  const amount = document.querySelector<HTMLInputElement>(AMOUNT_INPUT)
  const target = amount ?? focusShimRef.current
  target?.focus({ preventScroll: true })
}
