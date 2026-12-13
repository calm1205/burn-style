import { useNavigate } from "react-router"

import { PlusIcon } from "@/shared/ui"

import type { useCategoriesPage } from "../model"
import { CategoryList } from "./CategoryList"

import * as styles from "./CategoryListSection.css"

interface CategoryListSectionProps {
  page: ReturnType<typeof useCategoriesPage>
}

export const CategoryListSection = ({ page }: CategoryListSectionProps) => {
  const navigate = useNavigate()

  return (
    <div className={styles.section}>
      {page.categories.length === 0 ? (
        <p className={styles.empty}>No categories yet</p>
      ) : (
        <CategoryList
          categories={page.categories}
          usage={page.usage}
          onEdit={(uuid) => {
            void navigate(`/category/${uuid}`)
          }}
          onMerge={page.setMergingFrom}
          onMove={(uuid, direction) => {
            void page.moveCategory(uuid, direction)
          }}
        />
      )}

      <button
        type="button"
        onClick={() => {
          void navigate("/category/new")
        }}
        className={styles.add}
      >
        <PlusIcon className={styles.icon} />
        New category
      </button>
    </div>
  )
}
