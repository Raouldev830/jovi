'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { RealtimeChannel } from '@supabase/supabase-js'

export interface MissingChild {
  id: string
  name: string
  age: number
  last_seen_location: string
  last_seen_time: string
  description: string
  photo_url: string | null
  physical_description: string | null
  status: 'active' | 'found' | 'resolved'
  priority: 'low' | 'medium' | 'high' | 'critical'
  latitude: number | null
  longitude: number | null
  reported_by: string | null
  reporter_contact: string | null
  region: string | null
  created_at: string
  updated_at: string
  reported_date: string
}

export interface Incident {
  id: string
  type: 'child-missing' | 'suspicious-activity' | 'trafficking-alert' | 'abuse-report'
  title: string
  description: string | null
  location: string
  latitude: number | null
  longitude: number | null
  status: 'active' | 'investigating' | 'resolved'
  priority: 'low' | 'medium' | 'high' | 'critical'
  reporter: string | null
  reporter_contact: string | null
  region: string | null
  created_at: string
  updated_at: string
}

export interface RiskZone {
  id: string
  name: string
  latitude: number
  longitude: number
  radius_km: number | null
  risk_level: 'low' | 'medium' | 'high' | 'critical'
  description: string | null
  incidents_count: number
  last_updated: string
  created_at: string
}

export interface SafeRoute {
  id: string
  name: string
  start_location: string
  end_location: string
  start_latitude: number | null
  start_longitude: number | null
  end_latitude: number | null
  end_longitude: number | null
  risk_score: number | null
  distance_km: number | null
  estimated_time_minutes: number | null
  waypoints: any
  created_at: string
  updated_at: string
}

export interface Alert {
  id: string
  message: string
  type: 'critical' | 'high' | 'medium' | 'info'
  incident_id: string | null
  child_id: string | null
  read: boolean
  created_at: string
}

export function useMissingChildren() {
  const [children, setChildren] = useState<MissingChild[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('missing_children')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error
        setChildren(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    }

    fetchChildren()

    // Set up real-time subscription
    const channel = supabase
      .channel('missing_children_channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'missing_children' },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            setChildren((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setChildren((prev) =>
              prev.map((child) =>
                child.id === payload.new.id ? payload.new : child
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setChildren((prev) => prev.filter((child) => child.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  return { children, loading, error }
}

export function useIncidents() {
  const [incidents, setIncidents] = useState<Incident[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('incidents')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error
        setIncidents(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    }

    fetchIncidents()

    const channel = supabase
      .channel('incidents_channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'incidents' },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            setIncidents((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setIncidents((prev) =>
              prev.map((incident) =>
                incident.id === payload.new.id ? payload.new : incident
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setIncidents((prev) => prev.filter((incident) => incident.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  return { incidents, loading, error }
}

export function useRiskZones() {
  const [zones, setZones] = useState<RiskZone[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchZones = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('risk_zones')
          .select('*')
          .order('risk_level', { ascending: false })

        if (error) throw error
        setZones(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    }

    fetchZones()

    const channel = supabase
      .channel('risk_zones_channel')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'risk_zones' },
        (payload: any) => {
          if (payload.eventType === 'INSERT') {
            setZones((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setZones((prev) =>
              prev.map((zone) =>
                zone.id === payload.new.id ? payload.new : zone
              )
            )
          } else if (payload.eventType === 'DELETE') {
            setZones((prev) => prev.filter((zone) => zone.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  return { zones, loading, error }
}

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('alerts')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(50)

        if (error) throw error
        setAlerts(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    }

    fetchAlerts()

    const channel = supabase
      .channel('alerts_channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'alerts' },
        (payload: any) => {
          setAlerts((prev) => [payload.new, ...prev].slice(0, 50))
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  return { alerts, loading, error }
}
