import { CheckCircle, Clock, ExternalLink, FileText, Shield } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Button } from "@/components/ui/button";

export interface TimelineEvent {
  id: string;
  type: "created" | "certified" | "verified" | "shared";
  title: string;
  description: string;
  timestamp: Date;
  transactionId?: string;
  blockNumber?: number;
}

interface BlockchainTimelineProps {
  events: TimelineEvent[];
  documentName?: string;
}

const eventConfig = {
  created: { 
    icon: FileText, 
    color: "text-muted-foreground",
    borderColor: "border-muted-foreground",
    label: "Document créé"
  },
  certified: { 
    icon: Shield, 
    color: "text-success",
    borderColor: "border-success",
    label: "Certifié sur blockchain"
  },
  verified: { 
    icon: CheckCircle, 
    color: "text-primary",
    borderColor: "border-primary",
    label: "Vérifié"
  },
  shared: { 
    icon: Clock, 
    color: "text-accent",
    borderColor: "border-accent",
    label: "Partagé"
  },
};

const BlockchainTimeline = ({ events, documentName }: BlockchainTimelineProps) => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
      
      <div className="space-y-6">
        {events.map((event, index) => {
          const { icon: Icon, color, borderColor } = eventConfig[event.type];
          
          return (
            <div
              key={event.id}
              className="relative pl-10 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon circle */}
              <div className={`absolute left-0 w-8 h-8 rounded-full bg-card border-2 ${borderColor} flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              
              {/* Content */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-medium text-foreground">{event.title}</h4>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(event.timestamp, "dd MMM yyyy HH:mm", { locale: fr })}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {event.description}
                </p>
                
                {event.transactionId && (
                  <div className="flex items-center gap-2 pt-2 border-t border-border">
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono text-muted-foreground">
                      TX: {event.transactionId.slice(0, 12)}...
                    </code>
                    <a
                      href={`https://stellar.expert/explorer/testnet/tx/${event.transactionId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="ghost" size="sm" className="h-7 px-2">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </a>
                  </div>
                )}
                
                {event.blockNumber && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Bloc #{event.blockNumber.toLocaleString()}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BlockchainTimeline;
