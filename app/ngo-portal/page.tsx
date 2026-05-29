'use client';

import Navigation from '@/components/Navigation';
import IncidentCard from '@/components/IncidentCard';
import StatsCard from '@/components/StatsCard';
import HeatmapChart from '@/components/HeatmapChart';
import { Users, Download, Filter, TrendingUp, Eye } from 'lucide-react';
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
];

export default function NGOPortal() {
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'critical' | 'high' | 'medium'>('all');

  const filteredIncidents =
    selectedPriority === 'all'
      ? mockIncidents
      : mockIncidents.filter((i) => i.priority === selectedPriority);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Users className="w-8 h-8 text-primary" />
              NGO & Authority Portal
            </h1>
            <p className="text-muted-foreground mt-2">
              Coordinated response dashboard for organizations and law enforcement
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              label="Pending Response"
              value="3"
              icon={TrendingUp}
              trend="up"
              trendValue="Needs coordination"
              color="danger"
            />
            <StatsCard
              label="Teams Engaged"
              value="7"
              icon={Users}
              trend="up"
              trendValue="2 more activated"
              color="primary"
            />
            <StatsCard
              label="Response Time Avg"
              value="22 min"
              icon={Eye}
              trend="down"
              trendValue="Improved by 5 min"
              color="success"
            />
            <StatsCard
              label="Cases This Month"
              value="47"
              icon={TrendingUp}
              trend="up"
              trendValue="Up 12% vs last month"
              color="secondary"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Incident Feed */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-foreground">Active Incidents Feed</h2>
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-muted-foreground" />
                    <select
                      value={selectedPriority}
                      onChange={(e) =>
                        setSelectedPriority(e.target.value as 'all' | 'critical' | 'high' | 'medium')
                      }
                      className="text-sm px-3 py-1.5 rounded-lg border border-border bg-background text-foreground cursor-pointer"
                    >
                      <option value="all">All Priorities</option>
                      <option value="critical">Critical</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  {filteredIncidents.map((incident) => (
                    <div key={incident.id}>
                      <IncidentCard {...incident} />
                      <div className="flex gap-2 mt-3 px-4">
                        <button className="flex-1 px-3 py-1.5 rounded text-xs font-semibold bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                          Assign Response Team
                        </button>
                        <button className="flex-1 px-3 py-1.5 rounded text-xs font-semibold bg-muted text-foreground hover:bg-border transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <button className="w-full px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity text-sm">
                    Generate Report
                  </button>
                  <button className="w-full px-4 py-2.5 rounded-lg border border-border text-foreground font-semibold hover:bg-muted transition-colors text-sm flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Export Data
                  </button>
                  <button className="w-full px-4 py-2.5 rounded-lg border border-border text-foreground font-semibold hover:bg-muted transition-colors text-sm">
                    Coordinate Teams
                  </button>
                </div>
              </div>

              {/* Team Status */}
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Active Teams</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Rescue Unit A', status: 'En Route', color: 'text-secondary' },
                    { name: 'Community Watch', status: 'Standby', color: 'text-primary' },
                    { name: 'Police Force', status: 'Investigating', color: 'text-primary' },
                  ].map((team, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <span className="text-sm font-medium text-foreground">{team.name}</span>
                      <span className={`text-xs font-semibold ${team.color}`}>{team.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Analytics Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-lg border border-border shadow-sm p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Response Timeline</h3>
              <HeatmapChart type="timeline" />
            </div>

            <div className="bg-card rounded-lg border border-border shadow-sm p-6">
              <h3 className="text-lg font-bold text-foreground mb-4">Zone Coverage</h3>
              <HeatmapChart type="zones" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
