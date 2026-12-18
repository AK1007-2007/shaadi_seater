"use client";
import { Suspense } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, Button } from '@/components/ui'

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8">Loading...</div>}>
      <div className="min-h-screen">
        <h1 className="text-4xl font-bold mb-6">Shaadi Seating Solver</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Wedding Overview Cards */}
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Total Guests</h3>
            <p className="text-3xl font-bold text-foreground">400</p>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Confirmed RSVPs</h3>
            <p className="text-3xl font-bold text-foreground">352</p>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Pending RSVPs</h3>
            <p className="text-3xl font-bold text-foreground">48</p>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Available Seats</h3>
            <p className="text-3xl font-bold text-foreground">12</p>
          </Card>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Social Harmony Score</h3>
            <BarChart data={[{ score: 92, name: 'Harmony' }]} className="h-32">
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" name="Harmony" fill="#27ae60" />
            </BarChart>
          </Card>
          
          <Card className="p-6">
            <h3 className="text-sm font-medium text-muted mb-2">Venue Comfort Score</h3>
            <BarChart data={[{ score: 88, name: 'Comfort' }]} className="h-32">
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" name="Comfort" fill="#4a90e2" />
            </BarChart>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted mb-3">Recent Activity</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              Guest family group adjusted
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cool"></span>
              Table repositioned
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-muted"></span>
              RSVP updated
            </li>
          </ul>
        </Card>

        {/* 3D Venue Preview */}
        <Card className="p-6">
          <h3 className="text-sm font-medium text-muted mb-3">3D Venue Preview</h3>
          <div className="h-64 relative">
            {/* 3D canvas will be rendered here */}
            <div className="absolute inset-0 bg-gradient-to-br from-card via-border to-card">
              <svg className="w-full h-full" viewBox="0 0 800 600">
                <rect width="800" height="600" fill="var(--card)" />
                <circle cx="400" cy="300" r="80" fill="#ff6b35" opacity="0.3" />
                <text x="400" y="300" textAnchor="middle" dy="0.3em" fill="var(--muted)">3D Hall</text>
              </svg>
            </div>
          </div>
        </Card>
      </div>
    </Suspense>
  )
}