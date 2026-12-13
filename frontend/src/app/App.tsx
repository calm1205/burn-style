import { RouterProvider } from "react-router"

import { initTheme } from "@/shared/config"

import { router } from "../router"

initTheme()

export const App = () => {
  return <RouterProvider router={router} />
}
