"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import React, { useState } from "react"
import {
  IoIosArrowUp,
  IoIosArrowDown,
  IoIosArrowForward,
  IoIosArrowBack,
  IoMdHome,
  IoIosDocument,
  IoMdGitBranch,
} from "react-icons/io"

const menuItems = [
  { label: "Dashboard", href: "/", icon: IoMdHome },
  {
    label: "Laporan Harian",
    href: null,
    icon: IoIosDocument,
    child: [
      {
        label: "Laporan Per Hari",
        href: "/reports/day",
      },
    ],
  },
  { label: "Master Gerbang", href: "/gate", icon: IoMdGitBranch },
]

export default function NavBar() {
  const pathname = usePathname()
  const [openChildMenu, setOpenChildMenu] = useState<string | null>(null)
  const [openMenu, setOpenMenu] = useState<boolean>(true)

  const matchPath = (href?: string | null) => {
    if (!href) return false
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  const toggleChildMenu = (key: string) => {
    setOpenChildMenu((prev) => (prev === key ? null : key))
  }

  const toggleMenu = () => {
    setOpenMenu((prev) => {
      if (prev) {
        setOpenChildMenu(null)
      }
      return !prev
    })
  }

  return (
    <div className="flex">
      <header className="h-14 px-4 flex items-center border-b w-full fixed top-0 z-10 bg-white gap-x-4">
        <span className="font-semibold text-lg">Jasa Marga</span>
        <button onClick={toggleMenu} className="cursor-pointer">
          {openMenu ? <IoIosArrowBack /> : <IoIosArrowForward />}
        </button>
      </header>

      <aside
        className={[
          "pt-14 h-screen border-r bg-white flex flex-col transition-all duration-200",
          openMenu ? "w-60" : "w-16",
        ].join(" ")}
      >
        <nav className="flex-1 px-2 py-4 space-y-1">
          {menuItems.map((item) => {
            const hasChild = !!item.child?.length
            const Icon = item.icon

            const isActiveParent =
              hasChild && item.child!.some((child) => pathname.startsWith(child.href))

            const isActiveSelf = matchPath(item.href)
            const isActive = isActiveSelf || isActiveParent

            const isOpenChild =
              hasChild && (openChildMenu === item.label || isActiveParent)

            return (
              <div key={item.label}>
                {item.href ? (
                  <Link
                    href={item.href}
                    className={[
                      "flex items-center rounded-lg text-sm font-medium transition-colors",
                      openMenu ? "px-3 py-2" : "px-2 py-2 justify-center",
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900",
                    ].join(" ")}
                  >
                    {Icon && <Icon size={18} className={openMenu ? "mr-2" : ""} />}
                    {openMenu && <span>{item.label}</span>}
                  </Link>
                ) : (
                  <button
                    className={[
                      "flex items-center rounded-lg text-sm font-medium w-full transition-colors",
                      openMenu ? "px-3 py-2 justify-between" : "px-2 py-2 justify-center",
                      isActive
                        ? "text-blue-600 bg-blue-50/40"
                        : "text-gray-500 hover:bg-gray-100",
                    ].join(" ")}
                    onClick={() => hasChild && openMenu && toggleChildMenu(item.label)}
                  >
                    <div className="flex items-center">
                      {Icon && <Icon size={18} className={openMenu ? "mr-2" : ""} />}
                      {openMenu && <span>{item.label}</span>}
                    </div>
                    {openMenu && hasChild && (
                      <div>
                        {isOpenChild ? (
                          <IoIosArrowUp size={16} />
                        ) : (
                          <IoIosArrowDown size={16} />
                        )}
                      </div>
                    )}
                  </button>
                )}

                {openMenu && hasChild && isOpenChild && (
                  <div className="ml-7 mt-1 space-y-1">
                    {item.child!.map((child) => {
                      const isActiveChild = pathname === child.href
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={[
                            "block px-3 py-1.5 rounded-lg text-sm",
                            isActiveChild
                              ? "bg-blue-50 text-blue-600"
                              : "text-gray-500 hover:bg-gray-100 hover:text-gray-900",
                          ].join(" ")}
                        >
                          {child.label}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="px-2 py-3 text-xs text-gray-400 border-t">
          {openMenu && <>© {new Date().getFullYear()} Jasa Marga</>}
        </div>
      </aside>
    </div>
  )
}
