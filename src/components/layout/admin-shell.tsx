"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Bell, ChevronDown, ChevronLeft, ChevronRight, Command, LogOut, Menu, Search, Settings, User, X } from "lucide-react";
import { allNavigationItems, navigationGroups } from "@/data/mock/navigation";
import { cn } from "@/lib/cn";

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return <>
    <div className="sidebar__brand"><Link href="/admin" aria-label="Mauritius Hotels Admin" onClick={onNavigate}><Image src="/brand/mauritius-holidays-direct-logo.webp" alt="Mauritius Holidays Direct" width={305} height={72} priority/></Link>{!collapsed && <span>Admin workspace</span>}</div>
    <nav className="sidebar__nav" aria-label="Admin navigation">{navigationGroups.map((group, groupIndex) => <div className="nav-group" key={group.label ?? groupIndex}>{group.label && !collapsed && <p>{group.label}</p>}{group.items.map((item) => { const Icon = item.icon; const active = item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href); return <Link key={item.href} href={item.href} className={cn("nav-item", active && "nav-item--active")} title={collapsed ? item.label : undefined} aria-current={active ? "page" : undefined} onClick={onNavigate}>{Icon && <Icon aria-hidden="true"/>}<span>{item.label}</span></Link>})}</div>)}</nav>
    <div className="sidebar__footer"><span className="avatar">MH</span>{!collapsed && <div><strong>Mauritius Hotels</strong><span>Frontend preview</span></div>}</div>
  </>;
}

function HeaderMenu({ type, onClose }: { type: "notifications" | "profile"; onClose: () => void }) {
  return <div className={cn("header-menu", type === "profile" && "header-menu--profile")}>
    <div className="header-menu__heading"><strong>{type === "notifications" ? "Notifications" : "Amira Patel"}</strong><span>{type === "notifications" ? "3 unread updates" : "Administrator"}</span></div>
    {type === "notifications" ? <div className="notification-list"><button><span className="notification-dot notification-dot--cyan"/><span><strong>New honeymoon enquiry</strong><small>Received 12 minutes ago</small></span></button><button><span className="notification-dot notification-dot--amber"/><span><strong>Offer review due today</strong><small>Winter sun promotion</small></span></button><button><span className="notification-dot notification-dot--green"/><span><strong>Booking confirmed</strong><small>Reference MH-2084</small></span></button></div> : <div className="menu-links"><Link href="/admin/settings/users" onClick={onClose}><User/>Profile</Link><Link href="/admin/settings/website" onClick={onClose}><Settings/>Workspace settings</Link><Link href="/login" onClick={onClose}><LogOut/>Sign out</Link></div>}
    {type === "notifications" && <Link className="header-menu__all" href="/admin/settings/activity" onClick={onClose}>View all activity</Link>}
  </div>;
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<"notifications" | "profile" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const mobileDrawer = useRef<HTMLElement>(null);
  useEffect(() => { if (searchOpen) searchInput.current?.focus(); }, [searchOpen]);
  useEffect(() => { const handler = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key === "k") { event.preventDefault(); setSearchOpen(true); } if (event.key === "Escape") { setMobileOpen(false); setMenu(null); setSearchOpen(false); } }; window.addEventListener("keydown", handler); return () => window.removeEventListener("keydown", handler); }, []);
  useEffect(() => { if (!mobileOpen) return; const previous=document.activeElement as HTMLElement|null; const trigger=mobileTrigger.current; const drawer=mobileDrawer.current; const focusable=()=>Array.from(drawer?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')??[]); focusable()[0]?.focus(); document.body.style.overflow="hidden"; const trap=(event:KeyboardEvent)=>{if(event.key!=="Tab")return;const items=focusable();if(!items.length)return;const first=items[0],last=items[items.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}};document.addEventListener("keydown",trap);return()=>{document.removeEventListener("keydown",trap);document.body.style.overflow="";(previous??trigger)?.focus()}},[mobileOpen]);
  const crumbs = useMemo(() => pathname.split("/").filter(Boolean).slice(1).map((segment) => segment === "new" ? "New" : segment.replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase())), [pathname]);
  return <div className={cn("admin-shell", collapsed && "admin-shell--collapsed")}>
    <aside className="sidebar"><SidebarContent collapsed={collapsed}/><button className="sidebar__collapse" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <ChevronRight/> : <ChevronLeft/>}</button></aside>
    {mobileOpen && <div className="mobile-drawer-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setMobileOpen(false)}><aside ref={mobileDrawer} className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation"><button className="mobile-drawer__close icon-button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X/></button><SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)}/></aside></div>}
    <div className="admin-main">
      <header className="topbar">
        <button ref={mobileTrigger} className="mobile-menu icon-button" aria-label="Open navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><Menu/></button>
        <button className="global-search" onClick={() => setSearchOpen(true)}><Search/><span>Search hotels, bookings, customers…</span><kbd><Command/>K</kbd></button>
        <div className="topbar__actions"><div className="menu-anchor"><button className="icon-button" aria-label="Notifications" aria-expanded={menu === "notifications"} onClick={() => setMenu(menu === "notifications" ? null : "notifications")}><Bell/><span className="unread-dot"/></button>{menu === "notifications" && <HeaderMenu type="notifications" onClose={() => setMenu(null)}/>}</div><div className="menu-anchor"><button className="profile-button" aria-expanded={menu === "profile"} onClick={() => setMenu(menu === "profile" ? null : "profile")}><span className="avatar">AP</span><span><strong>Amira Patel</strong><small>Administrator</small></span><ChevronDown/></button>{menu === "profile" && <HeaderMenu type="profile" onClose={() => setMenu(null)}/>}</div></div>
      </header>
      <div className="breadcrumb" aria-label="Breadcrumb"><Link href="/admin">Dashboard</Link>{crumbs.map((crumb, index) => <span key={`${crumb}-${index}`}><ChevronRight/>{index === crumbs.length - 1 ? <span aria-current="page">{crumb}</span> : <span>{crumb}</span>}</span>)}</div>
      <main>{children}</main>
    </div>
    {searchOpen && <div className="search-overlay" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSearchOpen(false)}><section className="search-dialog" role="dialog" aria-modal="true" aria-label="Global search"><div className="search-dialog__input"><Search/><input ref={searchInput} placeholder="Search the admin workspace" aria-label="Search the admin workspace"/><kbd>ESC</kbd></div><div className="search-dialog__body"><p>Quick links</p>{allNavigationItems.slice(0, 7).map((item) => { const Icon=item.icon; return <Link key={item.href} href={item.href} onClick={() => setSearchOpen(false)}>{Icon && <Icon/>}<span><strong>{item.label}</strong><small>Open admin module</small></span><ChevronRight/></Link>})}</div></section></div>}
  </div>;
}
