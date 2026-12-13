import { useParams } from "react-router"

import { useCategoryEditForm } from "./model"
import { CategoryDeleteModal } from "./ui/CategoryDeleteModal"
import { CategoryEditFields } from "./ui/CategoryEditFields"
import { CategoryEditHeader } from "./ui/CategoryEditHeader"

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
          onDelete={() => {
            void categoryForm.deleteCategory()
          }}
          onClose={() => categoryForm.setConfirmingDelete(false)}
        />
      )}
    </div>
  )
}
