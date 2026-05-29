'use client';

import Navigation from '@/components/Navigation';
import StatsCard from '@/components/StatsCard';
import IncidentCard from '@/components/IncidentCard';
import HeatmapChart from '@/components/HeatmapChart';
import RealtimeAlerts from '@/components/RealtimeAlerts';
import { Shield, AlertTriangle, MapPin, TrendingUp, Filter, Heart } from 'lucide-react';
import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface Incident {
  id: string;
  type: string;
  title: string;
  location: string;
  description: string;
  created_at: string;
  status: string;
  reporter: string;
  priority: string;
}

export default function Dashboard() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [stats, setStats] = useState({
    activeIncidents: 0,
    riskZones: 0,
    resolvedCases: 0,
    communityReports: 0,
    missingChildren: 0,
  });
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'investigating' | 'resolved'>('all');
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch incidents
        const { data: incidentsData } = await supabase
          .from('incidents')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(20);

        // Fetch missing children count
        const { data: childrenData } = await supabase
          .from('missing_children')
          .select('id')
          .eq('status', 'active');

        // Fetch risk zones
        const { data: zonesData } = await supabase
          .from('risk_zones')
          .select('id');

        setIncidents(incidentsData || []);
        setStats({
          activeIncidents: incidentsData?.filter((i) => i.status === 'active').length || 0,
          riskZones: zonesData?.length || 0,
          resolvedCases: incidentsData?.filter((i) => i.status === 'resolved').length || 0,
          communityReports: incidentsData?.length || 0,
          missingChildren: childrenData?.length || 0,
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();

    // Real-time subscription
    const subscription = supabase
      .channel('incidents_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'incidents' },
        () => {
          fetchDashboardData();
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const filteredIncidents =
    filterStatus === 'all'
      ? incidents
      : incidents.filter((i) => i.status === filterStatus);

  return (
    <>
      <Navigation />
      <RealtimeAlerts />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Shield className="w-8 h-8 text-primary" />
              Safety Dashboard
            </h1>
            <p className="text-muted-foreground mt-2">
              Real-time monitoring of child safety incidents across Central Africa
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <StatsCard
              label="Active Incidents"
              value={stats.activeIncidents.toString()}
              icon={AlertTriangle}
              trend="up"
              trendValue="Live updates"
              color="danger"
            />
            <StatsCard
              label="Missing Children"
              value={stats.missingChildren.toString()}
              icon={Heart}
              trend="up"
              trendValue="Active cases"
              color="danger"
            />
            <StatsCard
              label="High-Risk Zones"
              value={stats.riskZones.toString()}
              icon={MapPin}
              trend="down"
              trendValue="Under monitoring"
              color="secondary"
            />
            <StatsCard
              label="Cases Resolved"
              value={stats.resolvedCases.toString()}
              icon={Shield}
              trend="up"
              trendValue="This month"
              color="success"
            />
            <StatsCard
              label="Total Reports"
              value={stats.communityReports.toString()}
              icon={TrendingUp}
              trend="up"
              trendValue="Real-time data"
              color="primary"
            />
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-4">Incident Timeline</h2>
              <HeatmapChart type="timeline" />
            </div>

            <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
              <h2 className="text-lg font-bold text-foreground mb-4">Risk by Zone</h2>
              <HeatmapChart type="zones" />
            </div>
          </div>

          {/* Incidents Section */}
          <div className="bg-card rounded-lg p-6 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-foreground">Recent Incidents (Real-Time)</h2>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <select
                  value={filterStatus}
                  onChange={(e) =>
                    setFilterStatus(e.target.value as 'all' | 'active' | 'investigating' | 'resolved')
                  }
                  className="text-sm px-3 py-1.5 rounded-lg border border-border bg-background text-foreground cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="investigating">Investigating</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">Loading live incident data...</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredIncidents.map((incident) => (
                  <IncidentCard
                    key={incident.id}
                    id={incident.id}
                    type={incident.type as any}
                    title={incident.title}
                    location={incident.location}
                    description={incident.description}
                    timestamp={new Date(incident.created_at)}
                    status={incident.status as any}
                    reporter={incident.reporter}
                    priority={incident.priority as any}
                  />
                ))}
              </div>
            )}

            {!loading && filteredIncidents.length === 0 && (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No incidents found for the selected filter.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
