import { HardDrive, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { formatStorageSize } from "@/lib/userStore";

interface StorageIndicatorProps {
  used: number;
  limit: number;
  showDetails?: boolean;
}

const StorageIndicator = ({ used, limit, showDetails = true }: StorageIndicatorProps) => {
  const percentage = Math.min((used / limit) * 100, 100);
  const isNearLimit = percentage > 80;
  const isCritical = percentage > 95;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <HardDrive className={`w-4 h-4 ${isCritical ? 'text-destructive' : isNearLimit ? 'text-warning' : 'text-muted-foreground'}`} />
          <span className="text-sm font-medium text-foreground">Stockage</span>
        </div>
        {showDetails && (
          <span className="text-sm text-muted-foreground">
            {formatStorageSize(used)} / {formatStorageSize(limit)}
          </span>
        )}
      </div>
      
      <Progress 
        value={percentage} 
        className={`h-2 ${isCritical ? '[&>div]:bg-destructive' : isNearLimit ? '[&>div]:bg-warning' : ''}`}
      />
      
      {isCritical && (
        <div className="flex items-center gap-2 text-xs text-destructive">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Stockage presque plein ! Passez au plan Pro pour plus d'espace.</span>
        </div>
      )}
    </div>
  );
};

export default StorageIndicator;
