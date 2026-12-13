import { useCallback, useEffect, useState } from "react"
import { Outlet, useNavigate } from "react-router"

import type { UserResponse } from "@/entities/user"
import { api } from "@/shared/api"
import { STORAGE_KEYS } from "@/shared/config"
import { GearIcon, PlusIcon, RowsIcon } from "@/shared/ui"

import { focusShimRef } from "./focusShim"
import { LayoutLaptop } from "./LayoutLaptop"
import { LayoutPhone } from "./LayoutPhone"

import * as styles from "./AppLayout.css"

const navItems = [
  { label: "Expense", to: "/", icon: RowsIcon },
  { label: "Add", to: "/expense/new", icon: PlusIcon, accent: true },
  { label: "Setting", to: "/setting", icon: GearIcon },
]

export const AppLayout = () => {
  const navigate = useNavigate()
  const [user, setUser] = useState<UserResponse | null>(null)

  const fetchUser = useCallback(async () => {
    try {
      setUser(await api.getMe())
    } catch {
      // Redirect handled by client.ts on auth expiry
    }
  }, [])

  useEffect(() => {
    void fetchUser()
  }, [fetchUser])

  const onLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    localStorage.removeItem(STORAGE_KEYS.LAST_USERNAME)
    void navigate("/signin")
  }

  return (
    <div className={styles.shell}>
      <LayoutLaptop navItems={navItems} userName={user?.name} onLogout={onLogout} />
      <div className={styles.mainColumn}>
        <main className={styles.main}>
          <Outlet context={{ user, onLogout, refreshUser: fetchUser }} />
        </main>
      </div>
      <LayoutPhone navItems={navItems} />
      <input
        ref={(el) => {
          focusShimRef.current = el
        }}
        type="text"
        inputMode="numeric"
        tabIndex={-1}
        autoComplete="off"
        className={styles.focusShim}
      />
    </div>
  )
}
