'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const incidentData = [
  { month: 'Jan', incidents: 24, resolved: 18 },
  { month: 'Feb', incidents: 32, resolved: 24 },
  { month: 'Mar', incidents: 28, resolved: 22 },
  { month: 'Apr', incidents: 45, resolved: 38 },
  { month: 'May', incidents: 52, resolved: 41 },
  { month: 'Jun', incidents: 38, resolved: 35 },
];

const zoneData = [
  { zone: 'Downtown', incidents: 18, risk: 'High' },
  { zone: 'Suburbs', incidents: 12, risk: 'Medium' },
  { zone: 'Industrial', incidents: 8, risk: 'Low' },
  { zone: 'Residential', incidents: 15, risk: 'Medium' },
  { zone: 'School Areas', incidents: 22, risk: 'High' },
  { zone: 'Markets', incidents: 14, risk: 'Medium' },
];

interface HeatmapChartProps {
  type?: 'timeline' | 'zones';
}

export default function HeatmapChart({ type = 'timeline' }: HeatmapChartProps) {
  const data = type === 'timeline' ? incidentData : zoneData;

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height={300}>
        {type === 'timeline' ? (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="var(--destructive)"
              strokeWidth={2}
              dot={{ fill: 'var(--destructive)', r: 4 }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="var(--primary)"
              strokeWidth={2}
              dot={{ fill: 'var(--primary)', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        ) : (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="zone" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '0.5rem',
              }}
            />
            <Bar dataKey="incidents" fill="var(--secondary)" radius={[8, 8, 0, 0]} />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
