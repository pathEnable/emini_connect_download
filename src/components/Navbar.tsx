"use client";

import { motion } from "framer-motion";
import { Download, Shield } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass"
    >
      <div className="flex items-center gap-2">
        <div className="bg-primary p-2 rounded-xl">
          <Shield className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-foreground">Emini Connect</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/70">
        <a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a>
        <a href="#download" className="hover:text-primary transition-colors">Téléchargement</a>
        <a href="https://github.com/pathEnable/Corporate_connect" target="_blank" className="hover:text-primary transition-colors">GitHub</a>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        <a 
          href="#download"
          className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary/90 rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary/20 text-white"
        >
          <Download className="w-4 h-4" />
          <span>Télécharger</span>
        </a>
      </div>
    </motion.nav>
  );
}
