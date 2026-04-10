"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Shield, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Fonctionnalités", href: "#features" },
    { name: "Téléchargement", href: "#download" },
    { name: "GitHub", href: "https://github.com/pathEnable/Corporate_connect" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass"
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-primary p-2 rounded-xl">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">Emini Connect</span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
        {navLinks.map((link) => (
          <a key={link.name} href={link.href} className="hover:text-primary transition-colors">
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:block">
          <ThemeToggle />
        </div>
        
        {/* Desktop Download Button */}
        <a 
          href="#download"
          className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary/20 text-white"
        >
          <Download className="w-4 h-4" />
          <span>Télécharger</span>
        </a>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 md:hidden text-foreground"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-foreground/70 hover:text-primary"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#download"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-4 bg-primary rounded-2xl text-white font-bold"
            >
              <Download className="w-5 h-5" />
              <span>Télécharger l&apos;application</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
