"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  LogIn,
} from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Dark transparent navbar on the full-bleed cinematic homepage hero before scrolling
  const overDarkHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleEnter = (label: string) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(label);
  };

  const handleLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenDropdown(null), 130);
  };

  const isActive = (href: string, children?: readonly { href: string }[]) => {
    if (href === "/") return pathname === "/";
    if (pathname === href || pathname.startsWith(href + "/")) return true;
    if (children) {
      return children.some(
        (c) => !c.href.includes("#") && (pathname === c.href || pathname.startsWith(c.href + "/"))
      );
    }
    return false;
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_30px_rgba(7,21,39,0.05)]"
          : overDarkHero
          ? "bg-gradient-to-b from-navy-950/60 to-transparent border-b border-transparent"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Authentic Bubll Automation Logo */}
        <Link
          href="/"
          className={cn(
            "relative flex items-center shrink-0 rounded-xl transition-all duration-300 focus-visible:outline-offset-4",
            overDarkHero ? "bg-white/95 px-2.5 py-1 shadow-md backdrop-blur-md" : "px-0 py-0"
          )}
          aria-label="Bubll Automation Home"
        >
          <Image
            src="/logos/Bubll_automation_logo.png"
            alt="Bubll Automation"
            width={226}
            height={130}
            priority
            className={cn(
              "w-auto object-contain transition-all duration-300 hover:scale-[1.02]",
              overDarkHero ? "h-9" : "h-11"
            )}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const hasChildren = "children" in item && Boolean(item.children);
            const active = isActive(
              item.href,
              hasChildren ? item.children : undefined
            );

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg",
                    overDarkHero
                      ? active
                        ? "text-white"
                        : "text-slate-200 hover:text-white"
                      : active
                      ? "text-navy-900"
                      : "text-slate-600 hover:text-navy-900"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full",
                        overDarkHero ? "bg-cyan-soft" : "bg-electric"
                      )}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => handleEnter(item.label)}
                onMouseLeave={handleLeave}
              >
                <button
                  type="button"
                  aria-expanded={openDropdown === item.label}
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === item.label ? null : item.label
                    )
                  }
                  className={cn(
                    "relative inline-flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg cursor-pointer",
                    overDarkHero
                      ? active || openDropdown === item.label
                        ? "text-white"
                        : "text-slate-200 hover:text-white"
                      : active || openDropdown === item.label
                      ? "text-navy-900"
                      : "text-slate-600 hover:text-navy-900"
                  )}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openDropdown === item.label && (overDarkHero ? "rotate-180 text-cyan-soft" : "rotate-180 text-electric")
                    )}
                  />
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full",
                        overDarkHero ? "bg-cyan-soft" : "bg-electric"
                      )}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </button>

                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-full pt-3 w-80"
                    >
                      <div className="rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_24px_60px_rgba(7,21,39,0.12)]">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="group flex items-start justify-between gap-3 rounded-lg p-3 transition-colors hover:bg-slate-50"
                          >
                            <div>
                              <div className="text-[14px] font-semibold text-navy-900 group-hover:text-electric transition-colors">
                                {sub.label}
                              </div>
                              <div className="mt-0.5 text-[12.5px] leading-snug text-slate-500">
                                {sub.description}
                              </div>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:text-electric group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE_CONFIG.clientLoginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-1.5 px-3.5 py-2 text-[13.5px] font-medium transition-colors",
              overDarkHero
                ? "text-slate-100 hover:text-cyan-soft"
                : "text-navy-900 hover:text-electric"
            )}
          >
            <LogIn className="h-3.5 w-3.5" />
            Client Login
          </a>
          <Link
            href="/contact?type=demo"
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-4.5 py-2.5 text-[13.5px] font-semibold transition-all duration-200",
              overDarkHero
                ? "bg-white text-navy-950 hover:bg-cyan-soft shadow-[0_8px_24px_rgba(4,13,26,0.28)]"
                : "bg-navy-900 text-white hover:bg-electric shadow-[0_8px_20px_rgba(7,21,39,0.14)]"
            )}
          >
            Book a Demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={cn(
            "inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border cursor-pointer transition-colors",
            overDarkHero
              ? "border-white/25 bg-navy-950/50 text-white backdrop-blur-md"
              : "border-slate-200 bg-white/90 text-navy-900"
          )}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 5rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-y-auto border-t border-slate-200 bg-white"
          >
            <div className="flex flex-col px-5 py-6 space-y-1">
              {NAV_ITEMS.map((item) => {
                const hasChildren = "children" in item && Boolean(item.children);
                const expanded = mobileExpanded === item.label;

                if (!hasChildren) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-lg px-3 py-3.5 text-[16px] font-semibold transition-colors",
                        pathname === item.href
                          ? "bg-slate-50 text-electric"
                          : "text-navy-900 hover:bg-slate-50"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="border-b border-slate-100 pb-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3.5 text-[16px] font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 text-slate-500 transition-transform",
                          expanded && "rotate-180 text-electric"
                        )}
                      />
                    </button>
                    <AnimatePresence>
                      {expanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden pl-4"
                        >
                          {item.children.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              className="block rounded-lg px-3 py-2.5 text-[14.5px] font-medium text-slate-600 hover:bg-slate-50 hover:text-electric"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <div className="pt-6 space-y-3">
                <Link
                  href="/contact?type=demo"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3.5 text-[15px] font-semibold text-white hover:bg-electric transition-colors"
                >
                  Book a Demo
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.clientLoginUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-3.5 text-[15px] font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  Client Login
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
