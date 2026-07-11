"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, Mic, Video, Bell, ArrowLeft } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

export default function Header() {
  const { toggleMobile, toggleCollapsed } = useSidebar();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-neutral-200 bg-white px-3 sm:px-4">
      {/* Mobile search overlay */}
      {mobileSearchOpen ? (
        <div className="flex w-full items-center gap-2">
          <button
            aria-label="Close search"
            onClick={() => setMobileSearchOpen(false)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-neutral-100"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-1 items-center rounded-full border border-neutral-300 pl-4">
            <input
              autoFocus
              type="text"
              placeholder="Search"
              className="w-full bg-transparent py-2 text-base outline-none"
            />
            <button
              aria-label="Search"
              className="flex h-10 w-12 shrink-0 items-center justify-center rounded-r-full border-l border-neutral-300 bg-neutral-50"
            >
              <Search size={18} />
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Left: menu + logo */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-label="Toggle menu"
              onClick={() => {
                toggleMobile();
                toggleCollapsed();
              }}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100"
            >
              <Menu size={22} />
            </button>
            <Link href="/" className="flex items-center gap-1 pl-1">
              <svg viewBox="0 0 90 20" className="h-5 w-auto sm:h-[18px]">
                <g>
                  <path
                    d="M27.9727 3.12324C27.6435 1.89323 26.6768 0.926623 25.4468 0.597366C23.2197 2.24288e-07 14.285 0 14.285 0C14.285 0 5.35042 2.24288e-07 3.12323 0.597366C1.89323 0.926623 0.926623 1.89323 0.597366 3.12324C2.24288e-07 5.35042 0 10 0 10C0 10 2.24288e-07 14.6496 0.597366 16.8768C0.926623 18.1068 1.89323 19.0734 3.12323 19.4026C5.35042 20 14.285 20 14.285 20C14.285 20 23.2197 20 25.4468 19.4026C26.6768 19.0734 27.6435 18.1068 27.9727 16.8768C28.5701 14.6496 28.5701 10 28.5701 10C28.5701 10 28.5677 5.35042 27.9727 3.12324Z"
                    fill="#FF0000"
                  />
                  <path d="M11.4253 14.2854L18.8477 10.0004L11.4253 5.71533V14.2854Z" fill="white" />
                </g>
                <text
                  x="34"
                  y="15.5"
                  fontFamily="Roboto, Arial, sans-serif"
                  fontWeight="500"
                  fontSize="16"
                  fill="#0F0F0F"
                  letterSpacing="-0.5"
                >
                  YouTube
                </text>
              </svg>
            </Link>
          </div>

          {/* Center: search (desktop) */}
          <div className="hidden max-w-xl flex-1 items-center justify-center md:flex">
            <div className="flex w-full max-w-[600px] items-center">
              <div className="flex flex-1 items-center rounded-l-full border border-neutral-300 pl-4 focus-within:border-blue-500">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full bg-transparent py-1.5 text-base outline-none"
                />
              </div>
              <button
                aria-label="Search"
                className="flex h-9 w-16 shrink-0 items-center justify-center rounded-r-full border border-l-0 border-neutral-300 bg-neutral-50 hover:bg-neutral-100"
              >
                <Search size={20} />
              </button>
              <button
                aria-label="Search with voice"
                className="ml-3 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 hover:bg-neutral-200 lg:flex"
              >
                <Mic size={18} />
              </button>
            </div>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              aria-label="Search"
              onClick={() => setMobileSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 md:hidden"
            >
              <Search size={20} />
            </button>
            <button
              aria-label="Create"
              className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 sm:flex"
            >
              <Video size={22} />
            </button>
            <button
              aria-label="Notifications"
              className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-neutral-100 sm:flex"
            >
              <Bell size={20} />
            </button>
            <button
              aria-label="Account"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 text-sm font-medium text-white"
            >
              U
            </button>
          </div>
        </>
      )}
    </header>
  );
}
