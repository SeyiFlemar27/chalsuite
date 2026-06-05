"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  Trophy,
  Calendar,
  Heart,
  User,
  LogOut,
  Plus,
  Users,
  Star,
  ChevronRight,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Dashboard" },
  { href: "/feed", icon: Compass, label: "Feed" },
  { href: "/challenges", icon: Trophy, label: "Challenges" },
  { href: "/my-challenges", icon: Star, label: "My Challenges" },
  { href: "/live-events", icon: Calendar, label: "Live Events" },
  { href: "/leaderboards", icon: Users, label: "Leaderboards" },
  { href: "/tournaments", icon: Trophy, label: "Tournaments" },
  { href: "/winners", icon: Star, label: "Winners" },
  { href: "/favorites", icon: Heart, label: "Favorites" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-neutral-900 rounded-lg text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-neutral-900 border-r border-neutral-800
          transform transition-transform duration-300 ease-in-out z-50
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-6">
          <Link href="/" className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-lime-500 rounded-lg flex items-center justify-center">
              <span className="text-neutral-900 font-bold text-xl">P</span>
            </div>
            <span className="text-white font-bold text-xl">Photobox</span>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${
                      isActive
                        ? "bg-lime-500/10 text-lime-500"
                        : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
                    }
                  `}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {user && (
            <div className="mt-8 pt-8 border-t border-neutral-800">
              <Link
                href="/challenges/create"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-lime-500 hover:bg-lime-600 text-neutral-900 font-semibold py-3 rounded-lg transition-colors"
              >
                <Plus size={20} />
                Create Challenge
              </Link>
            </div>
          )}
        </div>

        {user && (
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-neutral-800">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{user.name}</p>
                <p className="text-neutral-500 text-xs truncate">{user.email}</p>
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="p-2 text-neutral-400 hover:text-white transition-colors"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}

interface NavbarProps {
  title?: string;
  actions?: React.ReactNode;
}

export function Navbar({ title, actions }: NavbarProps) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-neutral-900/95 backdrop-blur border-b border-neutral-800">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <h1 className="text-white text-xl font-semibold">{title || "Dashboard"}</h1>
        </div>
        <div className="flex items-center gap-4">
          {actions}
          {user && (
            <Link href="/profile" className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-white text-sm hidden sm:block">{user.name}</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-neutral-400 mb-6">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <ChevronRight size={14} />}
          {item.href ? (
            <Link href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-white">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}