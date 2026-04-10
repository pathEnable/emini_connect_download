"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Lock, Globe, MessageSquare, Phone } from "lucide-react";

const features = [
  {
    title: "Chiffrement Bout-en-Bout",
    description: "Toutes vos communications sont protégées par un chiffrement de niveau militaire.",
    icon: Lock,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Appels VoIP HD",
    description: "Des appels audio et vidéo cristallins avec une latence quasi nulle.",
    icon: Phone,
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    title: "Messagerie Instantanée",
    description: "Envoyez des messages, des fichiers et des médias en toute sécurité.",
    icon: MessageSquare,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    title: "Architecture Sécurisée",
    description: "Infrastructure robuste conçue pour la confidentialité totale des données.",
    icon: Shield,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  {
    title: "Synchro Instantanée",
    description: "Accédez à vos données sur tous vos appareils en temps réel.",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-500/10"
  },
  {
    title: "Multi-plateforme",
    description: "Disponible sur Android, iOS et prochainement sur le Web.",
    icon: Globe,
    color: "text-rose-500",
    bg: "bg-rose-500/10"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-16 md:py-24 px-6 relative bg-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Conçu pour la <span className="text-primary">Sécurité</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            Plus qu&apos;une simple application de messagerie, Emini Connect est votre sanctuaire de communication numérique.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-background border border-border hover:border-primary/30 transition-all group shadow-sm dark:shadow-none"
            >
              <div className={`p-3 rounded-2xl ${feature.bg} w-fit mb-6 transition-transform group-hover:scale-110`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-foreground/50 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
