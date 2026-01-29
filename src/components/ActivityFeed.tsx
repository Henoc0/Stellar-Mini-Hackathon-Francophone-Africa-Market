import { 
  CheckCircle, 
  Eye, 
  Share2, 
  Upload, 
  Download,
  Clock 
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { fr } from "date-fns/locale";

export interface Activity {
  id: string;
  type: "certification" | "verification" | "share" | "download" | "upload";
  title: string;
  description: string;
  timestamp: Date;
  documentName?: string;
}

interface ActivityFeedProps {
  activities: Activity[];
  maxItems?: number;
}

const activityIcons = {
  certification: { icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
  verification: { icon: Eye, color: "text-primary", bg: "bg-primary/10" },
  share: { icon: Share2, color: "text-accent", bg: "bg-accent/10" },
  download: { icon: Download, color: "text-muted-foreground", bg: "bg-muted" },
  upload: { icon: Upload, color: "text-warning", bg: "bg-warning/10" },
};

const ActivityFeed = ({ activities, maxItems = 5 }: ActivityFeedProps) => {
  const displayedActivities = activities.slice(0, maxItems);

  if (displayedActivities.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
        <p className="text-muted-foreground">Aucune activité récente</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {displayedActivities.map((activity, index) => {
        const { icon: Icon, color, bg } = activityIcons[activity.type];
        return (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors animate-fade-in-up"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className={`w-9 h-9 rounded-full ${bg} flex items-center justify-center shrink-0`}>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {activity.title}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {activity.description}
              </p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {formatDistanceToNow(activity.timestamp, { addSuffix: true, locale: fr })}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default ActivityFeed;
