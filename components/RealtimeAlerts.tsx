'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { AlertTriangle, Bell, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Alert {
  id: string;
  message: string;
  type: 'critical' | 'high' | 'medium' | 'info';
  read: boolean;
  created_at: string;
}

export default function RealtimeAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showBanner, setShowBanner] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    const fetchAlerts = async () => {
      const { data } = await supabase
        .from('alerts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      if (data) {
        setAlerts(data);
        const unread = data.filter((a) => !a.read).length;
        setUnreadCount(unread);
        if (unread > 0) {
          setShowBanner(true);
        }
      }
    };

    fetchAlerts();

    // Real-time subscription
    const subscription = supabase
      .channel('alerts_changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'alerts' },
        (payload) => {
          const newAlert = payload.new as Alert;
          setAlerts((prev) => [newAlert, ...prev].slice(0, 10));
          setUnreadCount((prev) => prev + 1);
          setShowBanner(true);
          
          // Play audio alert for critical alerts
          if (newAlert.type === 'critical') {
            playAlert();
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const playAlert = () => {
    const audio = new Audio(
      'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA=='
    );
    audio.play().catch(() => {});
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical':
        return 'bg-danger text-white border-danger';
      case 'high':
        return 'bg-warning text-foreground border-warning';
      case 'medium':
        return 'bg-secondary text-foreground border-secondary';
      default:
        return 'bg-muted text-foreground border-border';
    }
  };

  const criticalAlerts = alerts.filter((a) => a.type === 'critical' || a.type === 'high');

  if (criticalAlerts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 max-w-md space-y-2">
      {criticalAlerts.slice(0, 3).map((alert) => (
        <div
          key={alert.id}
          className={`${getAlertColor(
            alert.type
          )} px-4 py-3 rounded-lg border-l-4 flex items-start gap-3 shadow-lg animate-in slide-in-from-top`}
        >
          <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="flex-1 text-sm">
            <p className="font-semibold">{alert.type.toUpperCase()}</p>
            <p className="opacity-90 mt-1">{alert.message}</p>
            <p className="text-xs opacity-75 mt-1">
              {formatDistanceToNow(new Date(alert.created_at), { addSuffix: true })}
            </p>
          </div>
          <button
            onClick={() => setAlerts((prev) => prev.filter((a) => a.id !== alert.id))}
            className="flex-shrink-0 opacity-75 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      {unreadCount > 0 && (
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground bg-card border border-border rounded-lg px-3 py-2">
          <Bell className="w-4 h-4" />
          {unreadCount} new alert{unreadCount !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
