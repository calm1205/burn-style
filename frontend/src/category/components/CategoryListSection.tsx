import { useNavigate } from "react-router"

import { PlusIcon } from "../../common/icons"
import type { useCategoriesPage } from "../hooks/useCategoriesPage"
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
          onEdit={(uuid) => navigate(`/category/${uuid}`)}
          onMerge={page.setMergingFrom}
          onMove={page.moveCategory}
        />
      )}

      <button type="button" onClick={() => navigate("/category/new")} className={styles.add}>
        <PlusIcon className={styles.icon} />
        New category
      </button>
    </div>
  )
}
