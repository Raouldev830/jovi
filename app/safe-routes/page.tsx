'use client';

import Navigation from '@/components/Navigation';
import { MapPin, AlertTriangle, Check, Clock, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import HeatmapChart from '@/components/HeatmapChart';

const mockRoutes = [
  {
    id: '1',
    name: 'Central School - Home',
    distance: '3.2 km',
    estimatedTime: '25 min',
    safetyScore: 95,
    riskLevel: 'low',
    status: 'safe',
    incidentsNearby: 0,
    lastVerified: 'Today 2 PM',
  },
  {
    id: '2',
    name: 'Market to Community Center',
    distance: '1.8 km',
    estimatedTime: '15 min',
    safetyScore: 72,
    riskLevel: 'medium',
    status: 'caution',
    incidentsNearby: 2,
    lastVerified: 'Today 11 AM',
  },
  {
    id: '3',
    name: 'Downtown - School Route',
    distance: '2.1 km',
    estimatedTime: '18 min',
    safetyScore: 45,
    riskLevel: 'high',
    status: 'alert',
    incidentsNearby: 5,
    lastVerified: 'Today 1 PM',
  },
];

export default function SafeRoutes() {
  const [selectedRoute, setSelectedRoute] = useState<string | null>('1');

  const selectedRouteData = mockRoutes.find((r) => r.id === selectedRoute);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low':
        return 'text-primary';
      case 'medium':
        return 'text-secondary';
      case 'high':
        return 'text-destructive';
      default:
        return 'text-foreground';
    }
  };

  const getRiskBg = (level: string) => {
    switch (level) {
      case 'low':
        return 'bg-primary/10';
      case 'medium':
        return 'bg-secondary/10';
      case 'high':
        return 'bg-destructive/10';
      default:
        return 'bg-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'safe':
        return <Check className="w-5 h-5 text-primary" />;
      case 'caution':
        return <Clock className="w-5 h-5 text-secondary" />;
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-destructive" />;
      default:
        return null;
    }
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <MapPin className="w-8 h-8 text-primary" />
              Safe Route Navigator
            </h1>
            <p className="text-muted-foreground mt-2">
              AI-powered route recommendations showing real-time safety data
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Routes List */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h2 className="text-lg font-bold text-foreground mb-4">Your Routes</h2>
                <div className="space-y-3">
                  {mockRoutes.map((route) => (
                    <button
                      key={route.id}
                      onClick={() => setSelectedRoute(route.id)}
                      className={`w-full text-left p-3 rounded-lg border transition-all ${
                        selectedRoute === route.id
                          ? 'bg-primary/10 border-primary'
                          : 'border-border hover:bg-muted'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="font-semibold text-foreground text-sm">{route.name}</span>
                        {getStatusIcon(route.status)}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-muted-foreground">{route.distance}</span>
                        <span className={`text-xs font-semibold ${getRiskColor(route.riskLevel)}`}>
                          {route.safetyScore}% Safe
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Map and Route Details */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg border border-border shadow-sm p-6 mb-6">
                <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center mb-4">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm">Interactive map would load here</p>
                  </div>
                </div>

                {selectedRouteData && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-foreground">{selectedRouteData.name}</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div className={`${getRiskBg(selectedRouteData.riskLevel)} rounded-lg p-3`}>
                        <p className="text-xs text-muted-foreground">Safety Score</p>
                        <p className={`text-2xl font-bold ${getRiskColor(selectedRouteData.riskLevel)}`}>
                          {selectedRouteData.safetyScore}%
                        </p>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Estimated Time</p>
                        <p className="text-2xl font-bold text-foreground">{selectedRouteData.estimatedTime}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Distance</p>
                        <p className="text-2xl font-bold text-foreground">{selectedRouteData.distance}</p>
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <p className="text-xs text-muted-foreground">Nearby Incidents</p>
                        <p className="text-2xl font-bold text-destructive">{selectedRouteData.incidentsNearby}</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground">Last Safety Verification</p>
                      <p className="text-sm text-foreground">{selectedRouteData.lastVerified}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Risk Zones Chart */}
              <div className="bg-card rounded-lg border border-border shadow-sm p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Risk Distribution
                </h3>
                <HeatmapChart type="zones" />
              </div>
            </div>
          </div>

          {/* Safety Tips */}
          <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg p-6">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-primary" />
              Route Safety Tips
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-foreground">
              <li className="flex gap-2">
                <span className="text-primary font-bold">→</span>
                Always share your route with a trusted contact
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">→</span>
                Travel during daylight hours when possible
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">→</span>
                Keep your phone charged and location services enabled
              </li>
              <li className="flex gap-2">
                <span className="text-primary font-bold">→</span>
                Report suspicious activity via the alert system
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
