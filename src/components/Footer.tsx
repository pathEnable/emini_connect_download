"use client";

import { Shield, Mail } from "lucide-react";
import { Github, Twitter, Linkedin } from "./Icons";

export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border bg-secondary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center md:text-left">
        <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-6">
            <div className="bg-primary p-2 rounded-xl">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">Emini Connect</span>
          </div>
          <p className="text-foreground/40 max-w-sm leading-relaxed mb-8">
            La solution de communication corporate sécurisée pour les entreprises exigeantes. 
            Développé avec passion pour la protection de la vie privée.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-3 rounded-full bg-foreground/5 hover:bg-primary/20 hover:text-primary transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-3 rounded-full bg-foreground/5 hover:bg-primary/20 hover:text-primary transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com/pathEnable/Corporate_connect" target="_blank" className="p-3 rounded-full bg-foreground/5 hover:bg-primary/20 hover:text-primary transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href="mailto:support@emini-connect.com" className="p-3 rounded-full bg-foreground/5 hover:bg-primary/20 hover:text-primary transition-all">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-foreground">Produit</h4>
          <ul className="space-y-4 text-foreground/50 text-sm">
            <li><a href="#features" className="hover:text-primary transition-colors">Fonctionnalités</a></li>
            <li><a href="#download" className="hover:text-primary transition-colors">Téléchargement</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Sécurité</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Feuille de route</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-foreground">Légal</h4>
          <ul className="space-y-4 text-foreground/50 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Confidentialité</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Conditions d&apos;utilisation</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Mentions légales</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-foreground/30 text-center">
        <p>© 2026 Emini Connect. Tous droits réservés.</p>
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
          <span>Version v2.1.0</span>
          <span>Status: Stable</span>
        </div>
      </div>
    </footer>
  );
}
