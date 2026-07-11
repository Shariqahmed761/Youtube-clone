"use client";

import Link from "next/link";
import {
  Home,
  Compass,
  Clapperboard,
  Library,
  History,
  PlaySquare,
  Clock,
  ThumbsUp,
  Music2,
  Gamepad2,
  Newspaper,
  Trophy,
  Lightbulb,
  Shirt,
  ChevronRight,
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

const mainLinks = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Clapperboard, label: "Shorts", href: "/shorts" },
  { icon: Library, label: "Subscriptions", href: "/subscriptions" },
];

const youLinks = [
  { icon: History, label: "History", href: "/history" },
  { icon: PlaySquare, label: "Your videos", href: "/your-videos" },
  { icon: Clock, label: "Watch later", href: "/watch-later" },
  { icon: ThumbsUp, label: "Liked videos", href: "/liked" },
];

const exploreLinks = [
  { icon: Music2, label: "Music", href: "/category/music" },
  { icon: Gamepad2, label: "Gaming", href: "/category/gaming" },
  { icon: Newspaper, label: "News", href: "/category/news" },
  { icon: Trophy, label: "Sports", href: "/category/sports" },
  { icon: Lightbulb, label: "Learning", href: "/category/learning" },
  { icon: Shirt, label: "Fashion", href: "/category/fashion" },
];

function SidebarLink({
  icon: Icon,
  label,
  href,
  collapsed,
  onClick,
}: {
  icon: typeof Home;
  label: string;
  href: string;
  collapsed: boolean;
  onClick?: () => void;
}) {
  if (collapsed) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="flex flex-col items-center gap-1 rounded-xl px-1 py-4 text-center hover:bg-neutral-100"
      >
        <Icon size={22} strokeWidth={1.75} />
        <span className="text-[10px] leading-none">{label}</span>
      </Link>
    );
  }
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-4 rounded-xl px-3 py-2.5 text-sm hover:bg-neutral-100"
    >
      <Icon size={20} strokeWidth={1.75} />
      <span>{label}</span>
    </Link>
  );
}

function SidebarContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  if (collapsed) {
    return (
      <nav className="flex flex-col">
        {mainLinks.map((l) => (
          <SidebarLink key={l.label} {...l} collapsed onClick={onNavigate} />
        ))}
      </nav>
    );
  }

  return (
    <nav className="flex flex-col gap-1 px-2 pb-4">
      <div className="flex flex-col gap-0.5 border-b border-neutral-200 pb-3 pt-2">
        {mainLinks.map((l) => (
          <SidebarLink
            key={l.label}
            {...l}
            collapsed={false}
            onClick={onNavigate}
          />
        ))}
      </div>

      <div className="flex flex-col gap-0.5 border-b border-neutral-200 py-3">
        <div className="flex items-center gap-1 px-3 pb-1 pt-1 text-base font-medium">
          You
          <ChevronRight size={16} />
        </div>
        {youLinks.map((l) => (
          <SidebarLink
            key={l.label}
            {...l}
            collapsed={false}
            onClick={onNavigate}
          />
        ))}
      </div>

      <div className="flex flex-col gap-0.5 py-3">
        <div className="px-3 pb-1 text-base font-medium">Explore</div>
        {exploreLinks.map((l) => (
          <SidebarLink
            key={l.label}
            {...l}
            collapsed={false}
            onClick={onNavigate}
          />
        ))}
      </div>

      <div className="border-t border-neutral-200 px-3 pt-3 text-xs text-neutral-500">
        <p>&copy; {new Date().getFullYear()} Tube Clone — built with Next.js</p>
      </div>
    </nav>
  );
}

export default function Sidebar() {
  const { isMobileOpen, setIsMobileOpen, isCollapsed } = useSidebar();

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={`sticky top-14 hidden h-[calc(100vh-56px)] shrink-0 overflow-y-auto border-r border-neutral-200 bg-white md:block ${
          isCollapsed ? "w-[72px]" : "w-60"
        }`}
      >
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            aria-label="Close menu"
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-full w-64 overflow-y-auto bg-white pt-2 shadow-xl">
            <div className="px-4 py-3 text-lg font-medium">Menu</div>
            <SidebarContent
              collapsed={false}
              onNavigate={() => setIsMobileOpen(false)}
            />
          </aside>
        </div>
      )}
    </>
  );
}
