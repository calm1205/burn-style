import type { ComponentType } from "react"
import { NavLink } from "react-router"

import { UserMenu } from "./UserMenu"

import * as styles from "./LayoutLaptop.css"

interface NavItem {
  label: string
  to: string
  icon?: ComponentType<{ className?: string }>
}

interface LayoutLaptopProps {
  navItems: NavItem[]
  userName?: string
  onLogout: () => void
}

export const LayoutLaptop = ({ navItems, userName, onLogout }: LayoutLaptopProps) => {
  return (
    <aside className={styles.aside}>
      <div className={styles.brand}>BurnStyle</div>
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.linkActive}` : styles.link
            }
          >
            {item.icon && <item.icon className={styles.icon} />}
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className={styles.footer}>
        <UserMenu userName={userName} onLogout={onLogout} />
      </div>
    </aside>
  )
}
