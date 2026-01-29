import { ShoppingBag, Infinity, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
  return (
    <section id="pricing" className="py-32 relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background -z-10" />
      <div className="absolute right-0 top-1/3 w-1/3 h-1/3 bg-accent/10 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block">
            Notre Mission
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-8">
            La Blockchain au service de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              l'Humanité
            </span>
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Notre objectif est de permettre à tout le monde d'enregistrer et de partager ses documents en illimité avec tous le monde.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Unlimited Access Card */}
          <div className="relative group bg-card/30 backdrop-blur-md border border-primary/20 rounded-3xl p-10 overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_-10px_rgba(var(--primary),0.3)] hover:border-primary/50">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-background p-4 rounded-full border border-primary shadow-[0_0_20px_rgba(var(--primary),0.3)] z-10 group-hover:scale-110 transition-transform duration-500">
              <Infinity className="w-10 h-10 text-primary" />
            </div>
            
            <div className="text-center mt-8 mb-10 relative z-10">
              <h3 className="text-3xl font-bold text-foreground mb-4">Accès Illimité</h3>
              <p className="text-muted-foreground text-lg">
                Profitez d'une liberté totale pour tous vos documents.
              </p>
            </div>

            <ul className="space-y-6 mb-10 relative z-10">
              {[
                "Documents illimités",
                "Partage mondial sans frontières",
                "Certification blockchain sécurisée",
                "Aucun frais caché"
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/signup" className="relative z-10">
              <Button className="w-full h-12 text-lg rounded-xl shadow-lg hover:shadow-primary/25 transition-all" size="lg">
                Commencer maintenant
              </Button>
            </Link>
          </div>

          {/* Marketplace Card */}
          <div className="relative group bg-card/30 backdrop-blur-md border border-white/10 rounded-3xl p-10 overflow-hidden transition-all duration-500 hover:shadow-lg hover:border-white/20">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-background p-4 rounded-full border border-border shadow-sm z-10">
              <ShoppingBag className="w-10 h-10 text-muted-foreground group-hover:text-accent transition-colors" />
            </div>

            <div className="text-center mt-8 mb-10 relative z-10">
              <h3 className="text-3xl font-bold text-foreground mb-4">Marketplace</h3>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-bold tracking-wide mb-4 border border-accent/20">
                BIENTÔT DISPONIBLE
              </div>
              <p className="text-muted-foreground text-lg">
                Une place de marché pour vendre et acheter des produits digitaux en toute confiance.
              </p>
            </div>

            <ul className="space-y-6 mb-10 opacity-75 relative z-10">
              {[
                "Vente de produits digitaux",
                "Paiements sécurisés",
                "Commissions transparentes",
                "Réseau international"
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full border border-muted-foreground/30 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-muted-foreground/50" />
                  </div>
                  <span className="text-muted-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Button variant="outline" className="w-full h-12 text-lg rounded-xl" disabled>
              Arrive bientôt
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
