"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, User, ArrowUpRight, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useSession } from "next-auth/react";

export function Navbar({ logoOnlyOnDesktop = false, overHero = false }: { logoOnlyOnDesktop?: boolean; overHero?: boolean }) {
  const { data: session } = useSession();
  const isAdmin = (session?.user as { role?: string } | undefined)?.role === "ADMIN";
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when drawer is open
  React.useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Rooms", href: "/rooms" },
    { name: "Banquet", href: "/rooms/rooftop-banquet-marriage-hall" },
    { name: "Destinations", href: "/destinations" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    ...(isAdmin ? [{ name: "Admin", href: "/admin" }] : []),
  ];

  return (
    <>
      <header
        className={`w-full bg-transparent py-3 sm:py-4 ${overHero ? "absolute inset-x-0 top-0 z-40" : ""}`}
      >
        <div className="max-w-[1440px] 2xl:max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Hotel Brand */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                <Image
                  src="/kohinoor-logo-gold-cuts.png"
                  alt="Hotel Kohinoor Diamond Logo"
                  width={64}
                  height={64}
                  className="object-contain group-hover:scale-105 transition-transform"
                  priority
                />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className={`text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase ${overHero ? "text-white/90" : "text-neutral-500"}`}>
                  HOTEL
                </span>
                <span className={`text-xl sm:text-2xl font-semibold tracking-wide ${overHero ? "text-white" : "text-neutral-900"}`}>
                  KOHINOOR
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className={logoOnlyOnDesktop ? "hidden" : "hidden md:flex items-center gap-8 lg:gap-10"}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${overHero ? "text-white hover:text-white/80" : "text-neutral-700 hover:text-black"}`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Right Action Group */}
            <div className={logoOnlyOnDesktop ? "flex md:hidden items-center gap-3" : "flex items-center gap-3"}>
              {/* Sign In Button (hidden on mobile) */}
              <Link
                href={session?.user ? "/my-bookings" : "/login"}
                className={`hidden md:flex items-center gap-2.5 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium tracking-wide transition-all shadow-md hover:shadow-lg active:scale-95 cursor-pointer ${overHero ? "bg-surface text-brand hover:bg-background" : "bg-black text-white hover:bg-neutral-800"}`}
              >
                <User size={18} />
                <span>{session?.user ? "My Bookings" : "Sign In"}</span>
              </Link>

              {/* Clean Menu Button (Visible on mobile, hidden on desktop) */}
              <button
                onClick={() => setMenuOpen(true)}
                className={`cursor-pointer p-1.5 transition-opacity hover:opacity-70 active:scale-95 sm:p-2 md:hidden ${overHero ? "bg-surface text-brand shadow-sm" : "text-neutral-900"}`}
                aria-label="Open menu"
              >
                <Menu size={28} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* AnimatePresence for Smooth Motion Transitions */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop Fade */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            />

            {/* Right-Side Slide-in Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-sm sm:max-w-md bg-white shadow-2xl flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between pb-6 border-b border-neutral-100">
                  <div className="flex flex-col -space-y-1">
                    <span className="text-[10px] font-medium tracking-[0.25em] uppercase text-neutral-500">
                      HOTEL
                    </span>
                    <span className="text-lg font-semibold tracking-wide text-neutral-900">
                      KOHINOOR
                    </span>
                  </div>
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="p-1.5 text-neutral-700 hover:text-black transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={26} />
                  </button>
                </div>

                {/* Staggered Navigation Links */}
                <nav className="flex flex-col gap-5 mt-8">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.1, duration: 0.25 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center justify-between text-2xl font-light tracking-wide text-neutral-800 hover:text-black transition-all"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-200">
                          {link.name}
                        </span>
                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-neutral-400" size={20} />
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Drawer Footer with Motion */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.3 }}
                className="pt-6 border-t border-neutral-100 flex flex-col gap-4"
              >
                <Link
                  href={session?.user ? "/my-bookings" : "/login"}
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-full text-sm font-medium tracking-wide bg-black text-white shadow-md hover:opacity-90 active:scale-98 transition-all cursor-pointer"
                >
                  <User size={18} />
                  <span>{session?.user ? `My Bookings (${session.user.name?.split(" ")[0]})` : "Sign In"}</span>
                </Link>
                <p className="text-xs text-neutral-400 text-center tracking-widest uppercase">
                  Luxury & Elegance
                </p>
              </motion.div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
