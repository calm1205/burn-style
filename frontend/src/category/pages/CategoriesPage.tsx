import { CategoryListSection } from "../components/CategoryListSection"
import { CategoryMergeModal } from "../components/CategoryMergeModal"
import { useCategoriesPage } from "../hooks/useCategoriesPage"

import * as styles from "./CategoriesPage.css"

export const CategoriesPage = () => {
  const categoryPage = useCategoriesPage()

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Categories</h1>
      </div>
      {categoryPage.error && <p className={styles.error}>{categoryPage.error}</p>}

      <CategoryListSection page={categoryPage} />

      {categoryPage.mergingCategory && (
        <CategoryMergeModal
          source={categoryPage.mergingCategory}
          candidates={categoryPage.categories.filter((c) => c.uuid !== categoryPage.mergingFrom)}
          usage={categoryPage.usage}
          loading={categoryPage.loading}
          onMerge={categoryPage.mergeCategory}
          onClose={() => categoryPage.setMergingFrom(null)}
        />
      )}
    </div>
  )
}
