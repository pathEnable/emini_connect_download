"use client";

import { motion } from "framer-motion";
import { Monitor, Smartphone, Apple } from "lucide-react";
import Image from "next/image";

export default function DownloadSection() {
  const apkUrl = "https://github.com/pathEnable/Corporate_connect/releases/download/v2.1.0%2B2008/app-arm64-v8a-release.apk";

  return (
    <section id="download" className="py-16 md:py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[150px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <Image 
            src="/features-mockup.png" 
            alt="Multi-screen App Preview" 
            width={600} 
            height={600}
            className="drop-shadow-2xl"
          />
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center lg:text-left"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Prêt à passer à la <br className="hidden md:block" />
            <span className="text-primary">Vitesse Supérieure ?</span>
          </h2>
          
          <p className="text-foreground/60 text-lg mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Téléchargez l&apos;application dès maintenant et rejoignez l&apos;écosystème de communication le plus sécurisé. Simple à installer, impossible de s&apos;en passer.
          </p>

          <div className="flex flex-col gap-6 items-center lg:items-start">
            <a 
              href={apkUrl}
              className="flex items-center gap-6 p-6 rounded-3xl bg-secondary border border-border hover:border-primary/50 transition-all group lg:max-w-md"
            >
              <div className="p-4 rounded-2xl bg-primary/20 group-hover:bg-primary transition-colors">
                <Smartphone className="w-8 h-8 text-primary group-hover:text-background" />
              </div>
              <div className="text-left">
                <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Android</p>
                <p className="text-xl font-bold">Télécharger l&apos;APK</p>
                <p className="text-sm text-foreground/30 mt-1">Version v2.1.0 (arm64-v8a)</p>
              </div>
            </a>

            <div className="flex items-center gap-6 p-6 rounded-3xl bg-secondary border border-border opacity-50 lg:max-w-md cursor-not-allowed">
              <div className="p-4 rounded-2xl bg-foreground/5">
                <Apple className="w-8 h-8 text-foreground/50" />
              </div>
              <div className="text-left">
                <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">iOS</p>
                <p className="text-xl font-bold underline decoration-dotted">Bientôt disponible</p>
                <p className="text-sm text-foreground/30 mt-1">App Store</p>
              </div>
            </div>

            <div className="flex items-center gap-6 p-6 rounded-3xl bg-secondary border border-border opacity-50 lg:max-w-md cursor-not-allowed">
              <div className="p-4 rounded-2xl bg-foreground/5">
                <Monitor className="w-8 h-8 text-foreground/50" />
              </div>
              <div className="text-left">
                <p className="text-xs text-foreground/40 uppercase tracking-widest font-bold mb-1">Desktop</p>
                <p className="text-xl font-bold underline decoration-dotted">En développement</p>
                <p className="text-sm text-foreground/30 mt-1">Web, macOS, Windows</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
