"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Lock scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  // Fixed Variants with explicit Types to stop TS errors
  const menuVariants: Variants = {
    closed: { 
      opacity: 0, 
      x: "100%", 
      transition: { 
        staggerChildren: 0.05, 
        staggerDirection: -1, 
        duration: 0.4, 
        ease: [0.4, 0, 0.2, 1] // Using cubic-bezier instead of string to fix TS error
      } 
    },
    open: { 
      opacity: 1, 
      x: 0, 
      transition: { 
        staggerChildren: 0.1, 
        delayChildren: 0.2, 
        duration: 0.5, 
        ease: [0.4, 0, 0.2, 1] 
      } 
    }
  };

  const itemVariants: Variants = {
    closed: { opacity: 0, x: 50 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <>
      <nav className="mx-auto flex max-w-6xl items-center justify-between p-6 sticky top-0 bg-zinc-50/80 dark:bg-black/80 backdrop-blur-xl z-[100] border-b border-zinc-200/50 dark:border-zinc-800/50">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 group z-[130]">
          <motion.div 
            whileHover={{ rotate: 90, scale: 1.1 }}
            className="h-5 w-5 rounded-sm bg-black dark:bg-white" 
          />
          <span className="text-xl font-bold tracking-tighter transition-colors group-hover:opacity-70">RelentisHQ</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
          <Link href="/about" className="hover:text-black dark:hover:text-white transition-colors">About Us</Link>
          <Link href="/contact" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link>
          <Link href="/#audit" className="text-black dark:text-white border-b-2 border-emerald-500 pb-0.5">Try audit</Link>
        </div>

        {/* HAMBURGER TOGGLE: Highest Z-index to ensure it's always clickable */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden flex flex-col items-end gap-1.5 z-[130] p-2 outline-none touch-none"
          aria-label="Toggle Menu"
        >
          <motion.div 
            animate={isOpen ? { rotate: 45, y: 8, width: "32px" } : { rotate: 0, y: 0, width: "24px" }} 
            className="h-0.5 bg-black dark:bg-white rounded-full" 
          />
          <motion.div 
            animate={isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0, width: "32px" }} 
            className="h-0.5 bg-black dark:bg-white rounded-full" 
          />
          <motion.div 
            animate={isOpen ? { rotate: -45, y: -8, width: "32px" } : { rotate: 0, y: 0, width: "16px" }} 
            className="h-0.5 bg-black dark:bg-white rounded-full" 
          />
        </button>
      </nav>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-white dark:bg-black z-[120] md:hidden flex flex-col items-start justify-center px-12"
          >
            <div className="flex flex-col gap-10">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Contact", href: "/contact" },
                { name: "Try Audit", href: "/#audit", color: "text-emerald-500" }
              ].map((item) => (
                <motion.div key={item.name} variants={itemVariants}>
                  <Link 
                    onClick={() => setIsOpen(false)} 
                    href={item.href}
                    className={`text-6xl font-extrabold tracking-tighter ${item.color || 'text-black dark:text-white'}`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="absolute bottom-12 left-12 text-zinc-500 font-mono text-[10px] tracking-[0.3em] uppercase"
            >
              System // RelentisHQ // Bangalore
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}