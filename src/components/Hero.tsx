"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Github } from "./Icons";
import Image from "next/image";

export default function Hero() {
  const apkUrl = "https://github.com/pathEnable/Corporate_connect/releases/download/v2.1.0%2B2008/app-arm64-v8a-release.apk";

  return (
    <section className="relative min-h-screen pt-24 pb-16 md:pt-32 md:pb-20 px-6 flex flex-col items-center overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Nouvelle version v2.1.0 disponible
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] py-4 mb-6 text-foreground overflow-visible text-balance tracking-tight drop-shadow-sm">
            La Communication <br className="hidden sm:block" />
            <span className="text-primary">Corporate Réinventée.</span>
          </h1>

          <p className="text-lg text-foreground/60 mb-10 max-w-lg leading-relaxed">
            Emini Connect offre une solution de messagerie hautement sécurisée, 
            des appels VoIP cristallins et une intégration parfaite pour les entreprises modernes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={apkUrl}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-primary rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/30"
            >
              <Download className="w-5 h-5" />
              Télécharger l&apos;APK
            </motion.a>
            
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://github.com/pathEnable/Corporate_connect"
              target="_blank"
              className="flex items-center justify-center gap-3 px-8 py-4 bg-secondary border border-border rounded-2xl font-bold text-lg hover:bg-secondary/80 transition-all text-foreground"
            >
              <Github className="w-5 h-5" />
              Code Source
            </motion.a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-foreground/40">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center text-[10px] font-bold">
                  {i}
                </div>
              ))}
            </div>
            <span>Utilisé par plus de 500 collaborateurs</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 drop-shadow-[0_35px_35px_rgba(0,105,92,0.3)]">
            <Image 
              src="/hero-mockup.png" 
              alt="Emini Connect App Interface" 
              width={600} 
              height={800} 
              priority
              className="rounded-[3rem]"
            />
          </div>
          
          {/* Decorative elements around image */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-foreground/5 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
