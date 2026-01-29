import { Upload, Hash, Link2, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Uploadez votre document",
    description: "Glissez-déposez votre fichier (PDF, JPG, PNG, DOCX) dans notre interface sécurisée.",
  },
  {
    icon: Hash,
    step: "02",
    title: "Génération du hash",
    description: "Notre système génère automatiquement une empreinte SHA256 unique de votre document.",
  },
  {
    icon: Link2,
    step: "03",
    title: "Enregistrement blockchain",
    description: "Le hash est inscrit de manière permanente sur la blockchain Stellar avec horodatage.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Certification complète",
    description: "Recevez votre preuve de certification avec lien vers l'explorateur Stellar.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Comment ça marche
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Certifiez en{" "}
            <span className="text-primary">4 étapes simples</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Plus simple que n'importe quel service cloud. 
            La blockchain en arrière-plan, la simplicité au premier plan.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.step}
              className="relative animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/10" />
              )}

              <div className="relative z-10 flex flex-col items-center text-center">
                {/* Step Number */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                    <step.icon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                    {step.step}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm max-w-xs">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
