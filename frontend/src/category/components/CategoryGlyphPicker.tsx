import * as styles from "./CategoryGlyphPicker.css"

const SUGGESTED_GLYPHS = [
  "🍴",
  "🚇",
  "🏠",
  "🎬",
  "🛍️",
  "💼",
  "💊",
  "✨",
  "☕",
  "🍷",
  "🛒",
  "✈️",
  "📚",
  "🎵",
  "🎮",
  "🐾",
  "💡",
  "💳",
]

export const DEFAULT_GLYPH = SUGGESTED_GLYPHS[0]

interface CategoryGlyphPickerProps {
  glyph: string
  onChange: (g: string) => void
}

/** グラフェムクラスタ単位で末尾1文字を抽出。Intl.Segmenter 未対応環境はコードポイントフォールバック。 */
const lastGrapheme = (v: string): string => {
  if (!v) return ""
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segments = [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(v)]
    return segments.length > 0 ? segments[segments.length - 1].segment : ""
  }
  const arr = [...v]
  return arr.length > 0 ? arr[arr.length - 1] : ""
}

export const CategoryGlyphPicker = ({ glyph, onChange }: CategoryGlyphPickerProps) => {
  const handleInput = (v: string) => {
    onChange(lastGrapheme(v))
  }

  return (
    <>
      <div className={styles.label}>Symbol</div>
      <input
        type="text"
        value={glyph}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="Type any emoji or character"
        maxLength={64}
        className={styles.input}
      />
      <div className={styles.hint}>Suggestions</div>
      <div className={styles.grid}>
        {SUGGESTED_GLYPHS.map((g, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onChange(g)}
            className={glyph === g ? styles.cell.on : styles.cell.off}
          >
            {g}
          </button>
        ))}
      </div>
    </>
  )
}
