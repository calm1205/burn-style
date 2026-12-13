import { useParams } from "react-router"

import { CategoryDeleteModal } from "../components/CategoryDeleteModal"
import { CategoryEditFields } from "../components/CategoryEditFields"
import { CategoryEditHeader } from "../components/CategoryEditHeader"
import { useCategoryEditForm } from "../hooks/useCategoryEditForm"

import * as styles from "./CategoryEditPage.css"

export const CategoryEditPage = () => {
  const { uuid } = useParams<{ uuid: string }>()
  const categoryForm = useCategoryEditForm(uuid)

  return (
    <div className={styles.page}>
      <CategoryEditHeader form={categoryForm} />

      {categoryForm.error && <p className={styles.error}>{categoryForm.error}</p>}

      <CategoryEditFields form={categoryForm} />

      {categoryForm.confirmingDelete && !categoryForm.isNew && (
        <CategoryDeleteModal
          name={categoryForm.trimmed}
          used={categoryForm.usage}
          loading={categoryForm.loading}
          onDelete={categoryForm.deleteCategory}
          onClose={() => categoryForm.setConfirmingDelete(false)}
        />
      )}
    </div>
  )
}
