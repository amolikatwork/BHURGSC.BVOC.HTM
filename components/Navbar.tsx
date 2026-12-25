"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ALL_ROUTES, PRIMARY_NAV, SITE_CONFIG, type NavGroup } from "@/data/site";

function isGroup(item: (typeof PRIMARY_NAV)[number]): item is NavGroup {
  return "items" in item;
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="container-portal flex h-16 items-center justify-between gap-4">
        {/* Brand Emblem */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded-sm"
          aria-label="RGSC BHU B.Voc HTM Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-royal bg-royal text-white shadow-xs transition-colors group-hover:bg-royal-hover">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M4 19h16M6 19V9l6-4 6 4v10M10 19v-5h4v5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9.5" r="1.15" fill="#fbbf24" />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-[17px] font-semibold tracking-tight text-ink">
              {SITE_CONFIG.shortName}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
              RGSC · BHU
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
          ref={dropdownRef}
        >
          {PRIMARY_NAV.map((item) => {
            if (isGroup(item)) {
              const groupActive = item.items.some((sub) => isActive(sub.href));
              const expanded = openDropdown === item.label;
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(expanded ? null : item.label)}
                    className={`inline-flex items-center gap-1 rounded-sm px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                      groupActive || expanded
                        ? "bg-royal-soft text-royal"
                        : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                    }`}
                    aria-expanded={expanded}
                    aria-haspopup="menu"
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expanded && (
                    <div
                      className="absolute right-0 top-full mt-2 w-72 rounded-sm border border-line bg-surface p-1.5 shadow-lg"
                      role="menu"
                    >
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          role="menuitem"
                          className={`block rounded-sm px-3 py-2.5 transition-colors ${
                            isActive(sub.href)
                              ? "bg-royal-soft text-royal"
                              : "hover:bg-surface-muted"
                          }`}
                        >
                          <div className="text-[13px] font-semibold text-ink">
                            {sub.label}
                          </div>
                          {sub.description && (
                            <div className="mt-0.5 text-[12px] text-ink-muted">
                              {sub.description}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-royal-soft text-royal"
                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink hover:bg-surface-muted lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface lg:hidden">
          <nav
            className="container-portal grid grid-cols-1 gap-1 py-3 sm:grid-cols-2"
            aria-label="Mobile navigation"
          >
            {ALL_ROUTES.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={`rounded-sm px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive(route.href)
                    ? "bg-royal-soft text-royal"
                    : "text-ink-secondary hover:bg-surface-muted hover:text-ink"
                }`}
              >
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
