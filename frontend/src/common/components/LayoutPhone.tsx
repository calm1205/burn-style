import type { ComponentType } from "react"
import { NavLink } from "react-router"

import { focusShim } from "../libs/focusShim"

import * as styles from "./LayoutPhone.css"

interface NavItem {
  label: string
  to: string
  icon?: ComponentType<{ className?: string }>
  accent?: boolean
}

interface LayoutPhoneProps {
  navItems: NavItem[]
}

export const LayoutPhone = ({ navItems }: LayoutPhoneProps) => {
  return (
    <nav className={styles.nav}>
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end
          onPointerDown={item.to === "/expense/new" ? focusShim : undefined}
          className={({ isActive }) =>
            `${styles.link} ${isActive && !item.accent ? styles.linkTone.active : styles.linkTone.idle}`
          }
        >
          {item.icon &&
            (item.accent ? (
              <span className={styles.accent}>
                <item.icon className={styles.iconSm} />
              </span>
            ) : (
              <span className={styles.iconSlot}>
                <item.icon className={styles.iconMd} />
              </span>
            ))}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
