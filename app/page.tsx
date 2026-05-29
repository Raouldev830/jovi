'use client';

import Navigation from '@/components/Navigation';
import StatsCard from '@/components/StatsCard';
import IncidentCard from '@/components/IncidentCard';
import HeatmapChart from '@/components/HeatmapChart';
import { Shield, AlertTriangle, MapPin, TrendingUp, Filter } from 'lucide-react';
import { useState } from 'react';

const mockIncidents = [
  {
    id: 'INC-001',
    type: 'child-missing' as const,
    title: 'Missing Child - Yaoundé Central',
    location: 'Yaoundé, Cameroon',
    description: '8-year-old girl missing since 3 PM from school area',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    status: 'active' as const,
    reporter: 'School Principal',
    priority: 'critical' as const,
  },
  {
    id: 'INC-002',
    type: 'suspicious-activity' as const,
    title: 'Suspicious Vehicle Activity',
    location: 'Douala, Maritime Region',
    description: 'Multiple reports of unfamiliar van in school zone',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    status: 'investigating' as const,
    reporter: 'Community Watch',
    priority: 'high' as const,
  },
  {
    id: 'INC-003',
    type: 'trafficking-alert' as const,
    title: 'Potential Trafficking Network Alert',
    location: 'Bamenda, North-West Region',
    description: 'AI detected pattern matching known trafficking routes',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    status: 'investigating' as const,
    reporter: 'System Alert',
    priority: 'critical' as const,
  },
  {
    id: 'INC-004',
    type: 'abuse-report' as const,
    title: 'Child Abuse Report',
    location: 'Garoua, North Region',
    description: 'Reported through community SMS hotline',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    status: 'resolved' as const,
    reporter: 'Anonymous',
    priority: 'high' as const,
  },
];

export default function Dashboard() {
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'investigating' | 'resolved'>('all');

  const filteredIncidents =
    filterStatus === 'all'
      ? mockIncidents
      : mockIncidents.filter((i) => i.status === filterStatus);

  return (
    <>
      <Navigation />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              label="Active Incidents"
              value="7"
              icon={AlertTriangle}
              trend="up"
              trendValue="2 from yesterday"
              color="danger"
            />
            <StatsCard
              label="High-Risk Zones"
              value="12"
              icon={MapPin}
              trend="down"
              trendValue="1 zone safer"
              color="secondary"
            />
            <StatsCard
              label="Cases Resolved"
              value="156"
              icon={Shield}
              trend="up"
              trendValue="12% success rate"
              color="success"
            />
            <StatsCard
              label="Community Reports"
              value="2,847"
              icon={TrendingUp}
              trend="up"
              trendValue="23 new today"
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
              <h2 className="text-lg font-bold text-foreground">Recent Incidents</h2>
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

            <div className="grid gap-4">
              {filteredIncidents.map((incident) => (
                <IncidentCard key={incident.id} {...incident} />
              ))}
            </div>

            {filteredIncidents.length === 0 && (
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
