"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NavigationMenu } from "@base-ui-components/react";
import { navLinks, RESUME_URL } from "@/portfolio/utils/constants";
import ThemeSwitch from "@/portfolio/components/switch";
import NavItems from "./components/nav-item";
import {
  ArrowUpRightIcon,
  CloseIcon,
  FileIcon,
  MenuIcon,
} from "@/portfolio/components/icons";

const NAVBAR_HEIGHT_PX = 64;

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const updateViewportAndScroll = () => {
      const desktop = window.innerWidth >= 768;
      const scrolled = window.scrollY > NAVBAR_HEIGHT_PX;
      setIsDesktop(desktop);
      setIsScrolled(scrolled);
      if (desktop) {
        setMobileMenuOpen(false);
      }
    };

    updateViewportAndScroll();
    window.addEventListener("scroll", updateViewportAndScroll, { passive: true });
    window.addEventListener("resize", updateViewportAndScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateViewportAndScroll);
      window.removeEventListener("resize", updateViewportAndScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      menuButtonRef.current?.focus();
    }, 0);
  };

  const showTopNavbar = isDesktop || !mobileMenuOpen;
  const showMobileDrawer = !isDesktop && mobileMenuOpen;

  const enterTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, damping: 28, stiffness: 320 };

  const exitTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.14, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <>
      {/* Sticky Top Navbar */}
      <AnimatePresence initial={false}>
        {showTopNavbar && (
          <motion.header
            key="top-navbar"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -16 }}
            animate={{ opacity: 1, y: 0, transition: enterTransition }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : -16,
              transition: exitTransition,
            }}
            className={`fixed top-0 inset-x-0 z-40 border-b border-border bg-background/95 backdrop-blur-md transition-shadow ${
              isScrolled ? "shadow-xs" : ""
            }`}
          >
            <div className="w-full px-5 sm:px-8 md:px-[3.75rem] h-16 flex items-center justify-between gap-4">
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center gap-2.5 text-small font-mono font-medium text-foreground hover:text-accent transition-colors rounded-[4px] px-1 -ml-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label="Back to top"
              >
                <span className="grid place-items-center size-7 rounded-[4px] border border-border-control bg-surface overflow-hidden shrink-0">
                  <Image
                    src="/images/pwa-icons/android-chrome-192x192.png"
                    alt=""
                    width={24}
                    height={24}
                    className="size-5 object-contain"
                    priority
                  />
                </span>
                <span className="tracking-tight">darenz.hicap</span>
              </a>

              <NavigationMenu.Root aria-label="Primary">
                <NavigationMenu.List className="hidden md:flex items-center gap-4 lg:gap-6">
                  <NavItems items={navLinks} variant="inline" />

                  <li className="h-4 w-px bg-border shrink-0" aria-hidden="true" />

                  <NavigationMenu.Item>
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Resume / CV (opens in a new tab)"
                      className="inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 rounded-[4px] text-xs font-mono font-medium border border-accent/70 bg-surface text-foreground hover:border-accent hover:bg-accent/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <FileIcon className="size-4 shrink-0 text-accent" />
                      <span>Resume</span>
                    </a>
                  </NavigationMenu.Item>

                  <NavigationMenu.Item>
                    <ThemeSwitch />
                  </NavigationMenu.Item>
                </NavigationMenu.List>

                <div className="flex md:hidden items-center gap-2">
                  <ThemeSwitch />
                  <button
                    ref={menuButtonRef}
                    type="button"
                    onClick={() => setMobileMenuOpen(true)}
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-nav-rail"
                    aria-label="Open navigation menu"
                    className="grid place-items-center size-11 rounded-[4px] border border-border-control bg-surface text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <MenuIcon className="size-4" />
                  </button>
                </div>
              </NavigationMenu.Root>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile backdrop & labeled drawer */}
      <AnimatePresence>
        {showMobileDrawer && (
          <motion.div
            key="mobile-rail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            onClick={closeMobileMenu}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-background/60 backdrop-blur-xs md:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMobileDrawer && (
          <motion.div
            id="mobile-nav-rail"
            key="mobile-nav-rail"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : -10,
              scale: shouldReduceMotion ? 1 : 0.97,
            }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: enterTransition }}
            exit={{
              opacity: 0,
              y: shouldReduceMotion ? 0 : -10,
              scale: shouldReduceMotion ? 1 : 0.97,
              transition: exitTransition,
            }}
            className="md:hidden fixed top-4 right-5 z-50 w-56 rounded-[6px] border border-border-control bg-surface/95 backdrop-blur-md shadow-xl p-2"
          >
            <div className="flex items-center justify-between gap-2 px-2 pb-2 mb-1 border-b border-border">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-mono font-medium text-foreground hover:text-accent transition-colors truncate"
              >
                <span className="grid place-items-center size-5 rounded-[3px] border border-border-control bg-background overflow-hidden shrink-0">
                  <Image
                    src="/images/pwa-icons/android-chrome-192x192.png"
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 object-contain"
                  />
                </span>
                <span className="truncate">darenz</span>
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="grid place-items-center size-11 rounded-[4px] border border-border-control bg-background text-foreground hover:border-accent hover:text-accent transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <CloseIcon className="size-4" />
              </button>
            </div>

            <NavigationMenu.Root aria-label="Mobile navigation">
              <NavigationMenu.List className="flex flex-col gap-0.5">
                <NavItems
                  items={navLinks}
                  variant="mobile-rail"
                  onItemClick={() => setMobileMenuOpen(false)}
                />

                <li className="my-1 border-t border-border" aria-hidden="true" />

                <NavigationMenu.Item>
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Resume / CV (opens in a new tab)"
                    className="flex min-h-[44px] items-center justify-between gap-2 px-2.5 py-2 rounded-[4px] text-xs font-mono text-foreground hover:text-accent hover:bg-surface-subtle/60 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FileIcon className="size-4 shrink-0" />
                      <span>Resume</span>
                    </span>
                    <ArrowUpRightIcon className="size-4 shrink-0" />
                  </a>
                </NavigationMenu.Item>
              </NavigationMenu.List>
            </NavigationMenu.Root>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
