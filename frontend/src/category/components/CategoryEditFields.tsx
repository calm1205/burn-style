import type { useCategoryEditForm } from "../hooks/useCategoryEditForm"
import { CategoryGlyphPicker } from "./CategoryGlyphPicker"

import * as styles from "./CategoryEditFields.css"

interface CategoryEditFieldsProps {
  form: ReturnType<typeof useCategoryEditForm>
}

export const CategoryEditFields = ({ form }: CategoryEditFieldsProps) => {
  return (
    <div className={styles.fields}>
      <div className={styles.previewWrap}>
        <div className={styles.preview}>{form.glyph || "·"}</div>
      </div>
      <div className={styles.previewName}>{form.trimmed || "Untitled"}</div>

      <div className={styles.label}>Name</div>
      <input
        type="text"
        value={form.name}
        onChange={(e) => form.setName(e.target.value)}
        placeholder="e.g. Coffee"
        maxLength={50}
        className={styles.nameInput}
      />

      <CategoryGlyphPicker glyph={form.glyph} onChange={form.setGlyph} />

      {!form.isNew && (
        <button
          type="button"
          onClick={() => form.setConfirmingDelete(true)}
          disabled={form.loading}
          className={styles.deleteButton}
        >
          Delete category
        </button>
      )}
    </div>
  )
}
