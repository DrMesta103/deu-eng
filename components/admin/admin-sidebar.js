"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const navSections = [
  {
    title: "MAIN",
    items: [
      {
        href: "/admin",
        label: "Dashboard",
        exact: true,
        icon: "fa-solid fa-table-cells-large",
      },
      {
        href: "/admin/leads",
        label: "Leads",
        icon: "fa-regular fa-envelope",
      },
    ],
  },
  {
    title: "CONTENT",
    items: [
      {
        href: "/admin/courses",
        label: "Courses",
        icon: "fa-solid fa-graduation-cap",
      },
      {
        href: "/admin/teachers",
        label: "Teachers",
        icon: "fa-solid fa-chalkboard-user",
      },
      {
        href: "/admin/posts",
        label: "Blog",
        icon: "fa-regular fa-newspaper",
      },
      {
        href: "/admin/faqs",
        label: "FAQ",
        icon: "fa-regular fa-circle-question",
      },
      {
        href: "/admin/pages",
        label: "Pages",
        icon: "fa-regular fa-file-lines",
        children: [
          { href: "/admin/pages", label: "All Pages", exact: true },
          { href: "/admin/pages/contact", label: "Contact Editor" },
        ],
      },
    ],
  },
  {
    title: "SYSTEM",
    adminOnly: true,
    items: [
      {
        href: "/admin/users/admins",
        label: "Users",
        matchPrefix: "/admin/users",
        icon: "fa-regular fa-user",
        children: [
          { href: "/admin/users/admins", label: "Admins & Editors" },
          { href: "/admin/users/students", label: "Students" },
        ],
      },
    ],
  },
];

function isItemActive(item, activePath) {
  if (item.exact) {
    return activePath === item.href;
  }

  if (item.matchPrefix) {
    return activePath === item.matchPrefix || activePath.startsWith(`${item.matchPrefix}/`);
  }

  return activePath === item.href || activePath.startsWith(`${item.href}/`);
}

function getInitials(name) {
  return (name || "A")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function AdminSidebar({ activePath, user, logoutSlot, compactDefault = false }) {
  const [collapsed, setCollapsed] = useState(compactDefault);
  const [search, setSearch] = useState("");
  const [openMenus, setOpenMenus] = useState(() => ({
    "/admin/pages": activePath.startsWith("/admin/pages"),
    "/admin/users/admins": activePath.startsWith("/admin/users"),
  }));

  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase();

    return navSections
      .filter((section) => !section.adminOnly || user?.role === "ADMIN")
      .map((section) => {
        const items = section.items.filter((item) => {
          if (!q) return true;
          const matchesSelf = item.label.toLowerCase().includes(q);
          const matchesChild = item.children?.some((c) => c.label.toLowerCase().includes(q));
          return matchesSelf || matchesChild;
        });

        return { ...section, items };
      })
      .filter((section) => section.items.length > 0);
  }, [search, user?.role]);

  function toggleMenu(href) {
    setOpenMenus((prev) => ({ ...prev, [href]: !prev[href] }));
  }

  return (
    <>
      <aside
        className={`relative hidden shrink-0 lg:block transition-all duration-200 ${
          collapsed ? "w-[88px]" : "w-[268px]"
        }`}
      >
        <div className="sticky top-4 flex h-[calc(100vh-2rem)] flex-col rounded-[1.75rem] border border-slate-200/80 bg-white p-4 shadow-sm">
          {/* Collapse / Expand toggle button on right edge */}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3 top-7 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-bold text-slate-600 shadow-sm transition hover:border-brand-purple hover:text-brand-purple"
          >
            {collapsed ? ">" : "<"}
          </button>

          {/* Brand Header */}
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-1 py-1 ${collapsed ? "justify-center" : ""}`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-purple text-sm font-extrabold text-white shadow-sm shadow-brand-purple/25">
              E
            </span>
            {!collapsed ? (
              <span className="min-w-0">
                <span className="block truncate text-sm font-extrabold tracking-tight text-slate-900">
                  Engel Admin
                </span>
                <span className="block text-[11px] font-medium text-slate-400">
                  DeutschAkademie
                </span>
              </span>
            ) : null}
          </Link>

          {/* Search Bar */}
          <div className="mt-5">
            {collapsed ? (
              <button
                type="button"
                onClick={() => setCollapsed(false)}
                title="Search menu"
                className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:border-brand-purple hover:text-brand-purple"
              >
                <i className="fa-solid fa-magnifying-glass text-xs" />
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 focus-within:border-brand-purple focus-within:bg-white">
                <i className="fa-solid fa-magnifying-glass text-xs text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search"
                  className="w-full bg-transparent text-xs font-medium text-slate-700 outline-none placeholder:text-slate-400"
                />
                <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400">
                  /
                </span>
              </div>
            )}
          </div>

          {/* Navigation Sections */}
          <nav className="mt-5 flex-1 space-y-5 overflow-y-auto pr-1">
            {filteredSections.map((section) => (
              <div key={section.title}>
                {!collapsed ? (
                  <p className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                    {section.title}
                  </p>
                ) : (
                  <div className="mx-auto mb-2 h-px w-6 bg-slate-200" />
                )}

                <div className="space-y-1">
                  {section.items.map((item) => {
                    const active = isItemActive(item, activePath);
                    const hasChildren = Array.isArray(item.children) && item.children.length > 0;
                    const isOpen = openMenus[item.href] || active;

                    if (collapsed) {
                      return (
                        <div key={item.href} className="group relative flex justify-center">
                          <Link
                            href={item.href}
                            title={item.label}
                            className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                              active
                                ? "bg-brand-purple text-white shadow-sm shadow-brand-purple/25"
                                : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <i className={`${item.icon} text-sm`} />
                          </Link>

                          {/* Floating popover on hover when collapsed */}
                          <div className="pointer-events-none absolute left-full top-0 z-30 ml-3 hidden min-w-[170px] rounded-2xl border border-slate-200 bg-white p-2 shadow-lg group-hover:pointer-events-auto group-hover:block">
                            <p className="px-2.5 py-1 text-xs font-bold text-slate-900">{item.label}</p>
                            {hasChildren ? (
                              <div className="mt-1 space-y-0.5 border-t border-slate-100 pt-1">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.href}
                                    href={child.href}
                                    className={`block rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                                      activePath === child.href
                                        ? "bg-brand-purple/10 font-semibold text-brand-purple"
                                        : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={item.href}>
                        <div className="flex items-center">
                          <Link
                            href={item.href}
                            className={`flex flex-1 items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                              active
                                ? "bg-brand-purple/10 font-semibold text-brand-purple"
                                : "font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <i
                              className={`${item.icon} w-4 text-center text-sm ${
                                active ? "text-brand-purple" : "text-slate-400"
                              }`}
                            />
                            <span className="truncate">{item.label}</span>
                          </Link>

                          {hasChildren ? (
                            <button
                              type="button"
                              onClick={() => toggleMenu(item.href)}
                              className="ml-1 flex h-7 w-7 items-center justify-center rounded-lg text-xs text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                              aria-label={`Toggle ${item.label}`}
                            >
                              {isOpen ? "−" : "+"}
                            </button>
                          ) : null}
                        </div>

                        {hasChildren && isOpen ? (
                          <div className="ml-5 mt-1 space-y-1 border-l border-slate-200 pl-3">
                            {item.children.map((child) => {
                              const childActive = child.exact
                                ? activePath === child.href
                                : activePath === child.href || activePath.startsWith(`${child.href}/`);

                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={`block rounded-xl px-3 py-1.5 text-xs transition ${
                                    childActive
                                      ? "bg-brand-purple/10 font-semibold text-brand-purple"
                                      : "font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Bottom Profile Card */}
          <div className="mt-4 border-t border-slate-100 pt-3">
            {collapsed ? (
              <div className="flex flex-col items-center gap-2">
                <div
                  title={`${user?.name ?? "Admin"} (${user?.role ?? "ADMIN"})`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-xs font-bold text-white"
                >
                  {getInitials(user?.name)}
                </div>
                {logoutSlot}
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-purple text-xs font-bold text-white">
                    {getInitials(user?.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">{user?.name ?? "Admin User"}</p>
                    <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-brand-purple">
                      {user?.role ?? "ADMIN"}
                    </p>
                  </div>
                </div>
                {logoutSlot}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Nav Bar */}
      <div className="mb-4 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs lg:hidden">
        <div className="flex flex-wrap items-center gap-2">
          {filteredSections.flatMap((s) => s.items).map((item) => {
            const active = isItemActive(item, activePath);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-brand-purple text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <i className={item.icon} />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="ml-auto">{logoutSlot}</div>
        </div>
      </div>
    </>
  );
}
