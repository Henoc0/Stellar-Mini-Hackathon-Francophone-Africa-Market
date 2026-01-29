import { ArrowRight, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-32 relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold tracking-wide text-sm mb-8 animate-fade-in backdrop-blur-md">
            <Shield className="w-4 h-4" />
            SÉCURISÉ PAR STELLAR
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-8 tracking-tight">
            Prêt à Révolutionner <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Vos Documents ?
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
            Rejoignez une communauté mondiale et commencez à partager vos documents en toute liberté et sécurité. L'avenir est décentralisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/signup">
              <Button size="xl" className="h-16 px-10 text-xl rounded-full shadow-[0_20px_50px_-10px_rgba(var(--primary),0.3)] hover:shadow-[0_20px_50px_-5px_rgba(var(--primary),0.5)] hover:scale-105 transition-all duration-300">
                Créer un compte gratuit
                <ArrowRight className="ml-3 w-6 h-6" />
              </Button>
            </Link>
            <Link to="/verify">
              <Button variant="outline" size="xl" className="h-16 px-10 text-xl rounded-full border-2 hover:bg-white/5 transition-all hover:scale-105 backdrop-blur-sm">
                Vérifier un document
              </Button>
            </Link>
          </div>

          <p className="text-base font-medium text-muted-foreground mt-8 opacity-80">
            Accès illimité pour tous • Aucune carte bancaire requise
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
