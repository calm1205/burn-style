import { Navigate, createBrowserRouter } from "react-router"

import { AppLayout, ProtectedRoute } from "@/app"
import { SignInPage, SignupPage } from "@/pages/auth"
import { CategoriesPage, CategoryEditPage } from "@/pages/category"
import { ExpenseDetailPage, ExpenseMonthlyPage, ExpensesPage } from "@/pages/expense"
import { RecurringExpenseEditPage, RecurringExpenseListPage } from "@/pages/expense-recurring"
import { SettingsPage } from "@/pages/setting"

export const router = createBrowserRouter([
  { path: "/signup", element: <SignupPage /> },
  { path: "/signin", element: <SignInPage /> },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", element: <ExpenseMonthlyPage /> },
      {
        path: "/expense",
        children: [
          { path: "new", element: <ExpensesPage /> },
          { path: "recurring", element: <RecurringExpenseListPage /> },
          { path: "recurring/new", element: <RecurringExpenseEditPage /> },
          { path: "recurring/:uuid", element: <RecurringExpenseEditPage /> },
          { path: ":uuid", element: <ExpenseDetailPage /> },
        ],
      },
      {
        path: "/category",
        children: [
          { index: true, element: <CategoriesPage /> },
          { path: "new", element: <CategoryEditPage /> },
          { path: ":uuid", element: <CategoryEditPage /> },
        ],
      },
      { path: "/setting", element: <SettingsPage /> },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
])
