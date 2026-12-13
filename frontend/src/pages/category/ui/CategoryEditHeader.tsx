import { useNavigate } from "react-router"

import type { useCategoryEditForm } from "../model"

import * as styles from "./CategoryEditHeader.css"

interface CategoryEditHeaderProps {
  form: ReturnType<typeof useCategoryEditForm>
}

export const CategoryEditHeader = ({ form }: CategoryEditHeaderProps) => {
  const navigate = useNavigate()

  return (
    <div className={styles.bar}>
      <button
        type="button"
        onClick={() => {
          void navigate("/category")
        }}
        className={styles.textButton}
      >
        Cancel
      </button>
      <h1 className={styles.title}>{form.isNew ? "New category" : "Edit category"}</h1>
      <button
        type="button"
        onClick={() => {
          void form.saveCategory()
        }}
        disabled={!form.canSave || form.loading}
        className={styles.save}
      >
        Save
      </button>
    </div>
  )
}
