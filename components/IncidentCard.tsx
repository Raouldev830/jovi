'use client';

import { AlertCircle, MapPin, Clock, User } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface IncidentCardProps {
  id: string;
  type: 'child-missing' | 'suspicious-activity' | 'trafficking-alert' | 'abuse-report';
  title: string;
  location: string;
  description: string;
  timestamp: Date;
  status: 'active' | 'resolved' | 'investigating';
  reporter?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
}

const typeColors = {
  'child-missing': 'bg-destructive/10 text-destructive border-destructive/20',
  'suspicious-activity': 'bg-secondary/10 text-secondary border-secondary/20',
  'trafficking-alert': 'bg-destructive/10 text-destructive border-destructive/20',
  'abuse-report': 'bg-destructive/10 text-destructive border-destructive/20',
};

const priorityColors = {
  low: 'bg-primary/20 text-primary',
  medium: 'bg-secondary/20 text-secondary',
  high: 'bg-destructive/20 text-destructive',
  critical: 'bg-destructive text-white',
};

const statusColors = {
  active: 'bg-destructive/10 text-destructive',
  investigating: 'bg-secondary/10 text-secondary',
  resolved: 'bg-primary/10 text-primary',
};

export default function IncidentCard({
  id,
  type,
  title,
  location,
  description,
  timestamp,
  status,
  reporter,
  priority,
}: IncidentCardProps) {
  return (
    <div className={`bg-card rounded-lg p-5 border-2 ${typeColors[type]} shadow-sm hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start gap-3 flex-1">
          <AlertCircle className="w-5 h-5 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="font-bold text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ml-2 ${priorityColors[priority]}`}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{formatDistanceToNow(timestamp, { addSuffix: true })}</span>
        </div>
        {reporter && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="w-4 h-4" />
            <span>Reported by: {reporter}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border">
        <span className={`px-2.5 py-1 rounded text-xs font-semibold ${statusColors[status]}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
        <span className="text-xs text-muted-foreground">#{id.substring(0, 8)}</span>
      </div>
    </div>
  );
}
