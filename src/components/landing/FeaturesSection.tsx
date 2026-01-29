import { 
  Upload, 
  Shield, 
  Search, 
  Share2, 
  Clock, 
  FileCheck,
  Lock,
  Globe
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Upload simplifié",
    description: "Glissez-déposez vos documents PDF, JPG, PNG ou DOCX. C'est aussi simple que Google Drive.",
  },
  {
    icon: Shield,
    title: "Certification blockchain",
    description: "Chaque document est hashé en SHA256 et enregistré sur la blockchain Stellar de manière immuable.",
  },
  {
    icon: Search,
    title: "Vérification instantanée",
    description: "Vérifiez l'authenticité de n'importe quel document en moins de 2 secondes.",
  },
  {
    icon: Share2,
    title: "Partage sécurisé",
    description: "Partagez vos certificats via un lien unique ou un QR code, avec contrôle de confidentialité.",
  },
  {
    icon: Clock,
    title: "Preuve temporelle",
    description: "Horodatage précis et vérifiable. Prouvez quand un document a été certifié.",
  },
  {
    icon: FileCheck,
    title: "Tableau de bord complet",
    description: "Gérez tous vos documents certifiés, suivez les statistiques et l'historique.",
  },
  {
    icon: Lock,
    title: "Confidentialité totale",
    description: "Seul le hash est stocké sur la blockchain. Vos documents restent privés.",
  },
  {
    icon: Globe,
    title: "Accessible partout",
    description: "Vos certifications sont vérifiables depuis n'importe où dans le monde, 24/7.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-32 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-full h-full bg-gradient-to-b from-transparent via-primary/5 to-transparent -z-10" />
      
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary font-bold text-sm uppercase tracking-[0.2em] mb-4 block animate-fade-in">
            Fonctionnalités
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-8">
            La Puissance de la Blockchain <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Sans la Complexité
            </span>
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Une suite complète d'outils conçue pour rendre la certification et le partage de documents aussi simple qu'un email, mais aussi sécurisé qu'un coffre-fort bancaire.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 bg-card/50 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(var(--primary),0.2)] animate-fade-in-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-white/10">
                  <feature.icon className="w-7 h-7 text-foreground group-hover:text-primary transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
