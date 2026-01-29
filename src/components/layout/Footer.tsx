import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={logo} alt="EduCred" className="w-10 h-10 rounded-lg" />
              <span className="text-xl font-bold text-foreground">
                Edu<span className="text-primary">Cred</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-md">
              La plateforme de certification blockchain pour sécuriser et vérifier 
              l'authenticité de vos documents académiques et professionnels.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Produit</h4>
            <ul className="space-y-2">
              <li>
                <a href="/#features" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Fonctionnalités
                </a>
              </li>
              <li>
                <a href="/#pricing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Tarifs
                </a>
              </li>
              <li>
                <Link to="/verify" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Vérification
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Légal</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Confidentialité
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Conditions d'utilisation
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EduCred. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Propulsé par</span>
            <a 
              href="https://stellar.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary font-medium hover:underline"
            >
              Stellar Blockchain
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
