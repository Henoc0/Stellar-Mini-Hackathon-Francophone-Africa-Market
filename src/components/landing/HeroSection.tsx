import { ArrowRight, Shield, Zap, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-12 pb-10">
      {/* Dynamic Background Mesh */}
      <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-float-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px] animate-float-slow" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 w-[30%] h-[30%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]" />
      </div>

      {/* Animated Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-card/50 backdrop-blur-sm border border-white/10 rounded-xl shadow-lg flex items-center justify-center animate-float"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              width: `${Math.random() * 40 + 40}px`,
              height: `${Math.random() * 50 + 50}px`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${10 + i * 2}s`,
              transform: `rotate(${Math.random() * 360}deg)`,
              opacity: 0.6
            }}
          >
            {i % 3 === 0 ? <Shield className="text-primary w-6 h-6" /> : 
             i % 3 === 1 ? <Globe className="text-accent w-6 h-6" /> : 
             <Zap className="text-yellow-500 w-6 h-6" />}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        
        {/* Central Visual Element (MetaMask-like focal point) */}
        <div className="relative w-24 h-24 md:w-32 md:h-32 mb-8 animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-[40px] opacity-40" />
            <div className="relative w-full h-full bg-card/30 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.1)]">
                <div className="absolute inset-2 rounded-full border border-dashed border-white/20 animate-spin-slow" />
                <Shield className="w-12 h-12 md:w-16 md:h-16 text-foreground drop-shadow-[0_0_15px_rgba(var(--primary),0.5)]" />
            </div>
            
            {/* Orbiting Elements */}
            <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "20s" }}>
                <div className="absolute -top-3 left-1/2 w-8 h-8 bg-card border border-border rounded-lg shadow-lg flex items-center justify-center -translate-x-1/2">
                    <Globe className="w-4 h-4 text-primary" />
                </div>
            </div>
            <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                <div className="absolute -bottom-3 left-1/2 w-8 h-8 bg-card border border-border rounded-lg shadow-lg flex items-center justify-center -translate-x-1/2">
                    <Zap className="w-4 h-4 text-accent" />
                </div>
            </div>
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium mb-6 animate-fade-in backdrop-blur-sm shadow-[0_0_20px_rgba(var(--primary),0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Propulsé par la blockchain Stellar
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-foreground mb-6 animate-fade-in-up tracking-tight" style={{ animationDelay: "0.1s" }}>
          Partagez <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient-x bg-clip-text text-transparent drop-shadow-sm">
            Sans Limites
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 animate-fade-in-up leading-relaxed" style={{ animationDelay: "0.2s" }}>
          L'ère de la certification illimitée est arrivée. Enregistrez, sécurisez et partagez vos documents avec le monde entier grâce à la puissance de Stellar.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Link to="/signup">
            <Button size="xl" className="h-14 px-8 text-lg rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all hover:scale-105 shadow-[0_0_30px_rgba(0,0,0,0.2)]">
              Commencer l'expérience
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </Link>
          <Link to="/verify">
            <Button variant="outline" size="xl" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-primary/5 hover:border-primary transition-all hover:scale-105 backdrop-blur-sm">
              Vérifier un document
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
