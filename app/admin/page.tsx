'use client';

import Navigation from '@/components/Navigation';
import StatsCard from '@/components/StatsCard';
import { Settings, Users, Database, BarChart3, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';

const mockUsers = [
  { id: '1', name: 'Maria Songui', role: 'NGO Coordinator', region: 'Yaoundé', status: 'active' },
  { id: '2', name: 'Jean Assamba', role: 'Police Officer', region: 'Douala', status: 'active' },
  { id: '3', name: 'Sarah Nkomo', role: 'School Admin', region: 'Bamenda', status: 'inactive' },
  { id: '4', name: 'Pastor Mbakop', role: 'Community Leader', region: 'Garoua', status: 'active' },
];

const mockZones = [
  { id: '1', name: 'Downtown Yaoundé', region: 'Centre', riskLevel: 'high', lastUpdated: '2 hours ago' },
  { id: '2', name: 'Douala Port Area', region: 'Maritime', riskLevel: 'high', lastUpdated: '1 hour ago' },
  { id: '3', name: 'Bamenda Central', region: 'North-West', riskLevel: 'medium', lastUpdated: '3 hours ago' },
];

type TabType = 'overview' | 'users' | 'zones' | 'settings';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showAddUser, setShowAddUser] = useState(false);

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Settings className="w-8 h-8 text-primary" />
              Admin Panel
            </h1>
            <p className="text-muted-foreground mt-2">
              System configuration, user management, and analytics
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-border overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'users', label: 'Users', icon: Users },
              { id: 'zones', label: 'Risk Zones', icon: Database },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 font-semibold transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard
                  label="Total Users"
                  value="1,247"
                  icon={Users}
                  trend="up"
                  trendValue="87 new this week"
                  color="primary"
                />
                <StatsCard
                  label="Active Sessions"
                  value="343"
                  icon={BarChart3}
                  trend="up"
                  trendValue="23% increase"
                  color="success"
                />
                <StatsCard
                  label="System Health"
                  value="99.8%"
                  icon={Database}
                  trend="up"
                  trendValue="All systems nominal"
                  color="success"
                />
                <StatsCard
                  label="Data Storage"
                  value="847 GB"
                  icon={Database}
                  trend="up"
                  trendValue="Expanding weekly"
                  color="secondary"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">System Status</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'API Server', status: 'Operational', uptime: '99.9%' },
                      { name: 'Database', status: 'Operational', uptime: '99.8%' },
                      { name: 'SMS Gateway', status: 'Operational', uptime: '99.7%' },
                      { name: 'Email Service', status: 'Operational', uptime: '99.9%' },
                    ].map((service, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                        <span className="font-medium text-foreground">{service.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-primary font-semibold">● {service.status}</span>
                          <span className="text-xs text-muted-foreground">{service.uptime}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                  <h3 className="text-lg font-bold text-foreground mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {[
                      { action: 'New incident reported', time: '2 minutes ago' },
                      { action: 'User registration (Bamenda)', time: '15 minutes ago' },
                      { action: 'System backup completed', time: '1 hour ago' },
                      { action: 'Alert generated (High-risk zone)', time: '2 hours ago' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{item.action}</span>
                        <span className="text-xs">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === 'users' && (
            <div>
              <div className="flex justify-end mb-6">
                <button
                  onClick={() => setShowAddUser(true)}
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add User
                </button>
              </div>

              <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted border-b border-border">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Role</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Region</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="px-6 py-4 text-sm text-foreground">{user.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{user.role}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{user.region}</td>
                        <td className="px-6 py-4 text-sm">
                          <span
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                              user.status === 'active'
                                ? 'bg-primary/10 text-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}
                          >
                            {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right flex items-center justify-end gap-2">
                          <button className="p-1.5 rounded hover:bg-muted transition-colors">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1.5 rounded hover:bg-muted transition-colors">
                            <Edit2 className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button className="p-1.5 rounded hover:bg-destructive/10 transition-colors">
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Zones Tab */}
          {activeTab === 'zones' && (
            <div>
              <div className="flex justify-end mb-6">
                <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  Add Zone
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {mockZones.map((zone) => (
                  <div key={zone.id} className="bg-card rounded-lg border border-border shadow-sm p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-foreground">{zone.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{zone.region}</p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            zone.riskLevel === 'high'
                              ? 'bg-destructive/10 text-destructive'
                              : 'bg-secondary/10 text-secondary'
                          }`}
                        >
                          {zone.riskLevel.charAt(0).toUpperCase() + zone.riskLevel.slice(1)} Risk
                        </span>
                        <p className="text-xs text-muted-foreground mt-2">{zone.lastUpdated}</p>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button className="p-2 rounded hover:bg-muted transition-colors">
                          <Edit2 className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 rounded hover:bg-destructive/10 transition-colors">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">General Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Platform Name</label>
                    <input
                      type="text"
                      defaultValue="SafeGuard Africa"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Admin Email</label>
                    <input
                      type="email"
                      defaultValue="admin@safeguard.africa"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Alert Threshold (hours)</label>
                    <input
                      type="number"
                      defaultValue="2"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                    Save Changes
                  </button>
                </div>
              </div>

              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Security Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm font-medium text-foreground">Two-Factor Authentication</span>
                    <button className="w-10 h-6 rounded-full bg-primary/20 relative">
                      <div className="w-5 h-5 bg-primary rounded-full absolute top-0.5 left-0.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm font-medium text-foreground">API Key Rotation</span>
                    <button className="text-xs px-2 py-1 rounded bg-primary/10 text-primary hover:bg-primary/20">
                      Rotate
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Session Timeout (minutes)</label>
                    <input
                      type="number"
                      defaultValue="30"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
