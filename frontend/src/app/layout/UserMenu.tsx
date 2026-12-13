import { Popover } from "radix-ui"

import { ExitIcon, PersonIcon } from "@/shared/ui"

import * as styles from "./UserMenu.css"

interface UserMenuProps {
  userName?: string
  onLogout: () => void
}

export const UserMenu = ({ userName, onLogout }: UserMenuProps) => {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button type="button" className={styles.trigger}>
          <PersonIcon className={styles.icon} />
          <span className={styles.name}>{userName ?? "..."}</span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content side="top" sideOffset={4} className={styles.content}>
          <button type="button" onClick={onLogout} className={styles.logout}>
            <ExitIcon className={styles.icon} />
            Logout
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}
