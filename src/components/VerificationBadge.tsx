import { BadgeCheck, ShieldCheck, Award } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface VerificationBadgeProps {
  type: "verified" | "trusted" | "premium";
  size?: "sm" | "md" | "lg";
}

const badgeConfig = {
  verified: {
    icon: BadgeCheck,
    color: "text-primary",
    bg: "bg-primary/10",
    label: "Compte vérifié",
    description: "Ce compte a été vérifié par EduCred"
  },
  trusted: {
    icon: ShieldCheck,
    color: "text-success",
    bg: "bg-success/10",
    label: "Institution de confiance",
    description: "Établissement partenaire certifié"
  },
  premium: {
    icon: Award,
    color: "text-warning",
    bg: "bg-warning/10",
    label: "Membre Premium",
    description: "Accès à toutes les fonctionnalités"
  },
};

const sizeConfig = {
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const VerificationBadge = ({ type, size = "md" }: VerificationBadgeProps) => {
  const { icon: Icon, color, bg, label, description } = badgeConfig[type];
  const iconSize = sizeConfig[size];

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className={`inline-flex items-center justify-center p-1 rounded-full ${bg} cursor-help`}>
            <Icon className={`${iconSize} ${color}`} />
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <div className="text-sm">
            <p className="font-medium">{label}</p>
            <p className="text-muted-foreground">{description}</p>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default VerificationBadge;
