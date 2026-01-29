import { useState, useEffect } from "react";
import { Wifi, WifiOff, Server, Activity, Zap } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface NetworkStatusProps {
  compact?: boolean;
}

const NetworkStatus = ({ compact = false }: NetworkStatusProps) => {
  const [status, setStatus] = useState<"connected" | "degraded" | "offline">("connected");
  const [latency, setLatency] = useState(45);
  const [blockHeight, setBlockHeight] = useState(52847391);

  // Simulate network status updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate latency changes
      setLatency(Math.floor(Math.random() * 80) + 20);
      // Simulate block height increase
      setBlockHeight((prev) => prev + Math.floor(Math.random() * 3));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const statusConfig = {
    connected: { 
      icon: Wifi, 
      color: "text-success", 
      bg: "bg-success/10", 
      label: "Connecté",
      pulse: "bg-success"
    },
    degraded: { 
      icon: Activity, 
      color: "text-warning", 
      bg: "bg-warning/10", 
      label: "Dégradé",
      pulse: "bg-warning"
    },
    offline: { 
      icon: WifiOff, 
      color: "text-destructive", 
      bg: "bg-destructive/10", 
      label: "Hors ligne",
      pulse: "bg-destructive"
    },
  };

  const { icon: StatusIcon, color, bg, label, pulse } = statusConfig[status];

  if (compact) {
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${bg}`}>
              <span className={`w-2 h-2 rounded-full ${pulse} animate-pulse`} />
              <StatusIcon className={`w-4 h-4 ${color}`} />
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <div className="text-sm">
              <p className="font-medium">Réseau Stellar ({label})</p>
              <p className="text-muted-foreground">Latence: {latency}ms</p>
              <p className="text-muted-foreground">Bloc: #{blockHeight.toLocaleString()}</p>
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <div className={`rounded-xl border border-border p-4 ${bg}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <StatusIcon className={`w-5 h-5 ${color}`} />
          <span className="font-medium text-foreground">Réseau Stellar</span>
        </div>
        <span className={`flex items-center gap-1.5 text-sm ${color}`}>
          <span className={`w-2 h-2 rounded-full ${pulse} animate-pulse`} />
          {label}
        </span>
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <Zap className="w-3.5 h-3.5" />
            <span className="text-xs">Latence</span>
          </div>
          <p className="text-sm font-semibold text-foreground">{latency}ms</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <Server className="w-3.5 h-3.5" />
            <span className="text-xs">Bloc</span>
          </div>
          <p className="text-sm font-semibold text-foreground">#{blockHeight.toLocaleString()}</p>
        </div>
        <div>
          <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
            <Activity className="w-3.5 h-3.5" />
            <span className="text-xs">TPS</span>
          </div>
          <p className="text-sm font-semibold text-foreground">~1,000</p>
        </div>
      </div>
    </div>
  );
};

export default NetworkStatus;
