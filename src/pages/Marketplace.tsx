import DashboardLayout from "@/components/layout/DashboardLayout";
import { ShoppingBag } from "lucide-react";

const Marketplace = () => {
  return (
    <DashboardLayout>
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-accent" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Marketplace
        </h1>
        <p className="text-xl text-muted-foreground max-w-md mb-8">
          Bientôt disponible
        </p>
        <div className="p-6 bg-card border border-border rounded-xl max-w-lg w-full">
          <p className="text-muted-foreground">
            Notre marketplace vous permettra bientôt d'acheter et de vendre des produits digitaux éducatifs certifiés.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Marketplace;