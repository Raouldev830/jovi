'use client';

import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { createClient } from '@/lib/supabase/client';
import { Heart, MapPin, Clock, User, AlertTriangle, Search } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface MissingChild {
  id: string;
  name: string;
  age: number;
  last_seen_location: string;
  last_seen_time: string;
  description: string;
  physical_description: string;
  photo_url?: string;
  status: string;
  priority: string;
  latitude?: number;
  longitude?: number;
  reported_by: string;
  reporter_contact: string;
  region: string;
  created_at: string;
}

export default function MissingChildrenPage() {
  const [children, setChildren] = useState<MissingChild[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const supabase = createClient();

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('missing_children')
          .select('*')
          .eq('status', 'active')
          .order('created_at', { ascending: false });

        if (error) {
          console.error('Error fetching missing children:', error);
          return;
        }

        setChildren(data || []);
      } catch (err) {
        console.error('Unexpected error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchChildren();

    // Real-time subscription
    const subscription = supabase
      .channel('missing_children_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'missing_children' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setChildren((prev) => [payload.new as MissingChild, ...prev]);
          } else if (payload.eventType === 'UPDATE') {
            setChildren((prev) =>
              prev.map((child) => (child.id === payload.new.id ? (payload.new as MissingChild) : child))
            );
          } else if (payload.eventType === 'DELETE') {
            setChildren((prev) => prev.filter((child) => child.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    return () => {
      subscription.unsubscribe();
    };
  }, [supabase]);

  const filteredChildren = children.filter((child) => {
    const matchesSearch =
      child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      child.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      child.region.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPriority = filterPriority === 'all' || child.priority === filterPriority;

    return matchesSearch && matchesPriority;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'bg-danger text-white';
      case 'high':
        return 'bg-warning text-foreground';
      case 'medium':
        return 'bg-secondary text-foreground';
      default:
        return 'bg-muted text-foreground';
    }
  };

  const getStatusIcon = (priority: string) => {
    if (priority === 'critical') return <AlertTriangle className="w-5 h-5" />;
    return <Heart className="w-5 h-5" />;
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Heart className="w-8 h-8 text-danger" />
              Missing Children Register
            </h1>
            <p className="text-muted-foreground mt-2">
              {filteredChildren.length} active cases across Central Africa
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border shadow-sm mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by name, location, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value as any)}
                className="px-4 py-2.5 rounded-lg border border-border bg-background text-foreground cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Priority Levels</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading missing children data...</p>
            </div>
          ) : filteredChildren.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No missing children records found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredChildren.map((child) => (
                <div
                  key={child.id}
                  className="bg-card rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Header with priority */}
                  <div className={`px-6 py-3 ${getPriorityColor(child.priority)} flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(child.priority)}
                      <span className="font-semibold uppercase text-xs">{child.priority} Priority</span>
                    </div>
                    <span className="text-xs font-mono">{child.id.slice(0, 8)}</span>
                  </div>

                  {/* Child Info */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{child.name}</h3>
                      <p className="text-sm text-muted-foreground">Age {child.age} years old</p>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-foreground">Last Seen</p>
                          <p className="text-muted-foreground">{child.last_seen_location}</p>
                          <p className="text-xs text-muted-foreground mt-1">{child.region} Region</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-foreground">Time Missing</p>
                          <p className="text-muted-foreground">
                            {formatDistanceToNow(new Date(child.last_seen_time), { addSuffix: true })}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <User className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-foreground">Appearance</p>
                          <p className="text-muted-foreground text-xs leading-relaxed">{child.physical_description}</p>
                        </div>
                      </div>
                    </div>

                    {child.description && (
                      <div className="pt-3 border-t border-border">
                        <p className="text-xs font-semibold text-foreground mb-1">Details</p>
                        <p className="text-xs text-muted-foreground">{child.description}</p>
                      </div>
                    )}

                    {child.reported_by && (
                      <div className="pt-3 border-t border-border">
                        <p className="text-xs font-semibold text-foreground mb-1">Reported By</p>
                        <p className="text-xs text-muted-foreground">{child.reported_by}</p>
                        {child.reporter_contact && (
                          <p className="text-xs text-primary font-mono mt-1">{child.reporter_contact}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
