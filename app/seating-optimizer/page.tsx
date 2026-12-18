'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/app/auth'
import { useWeddingId } from '@/app/auth'
import { Button, Card, Input, Select, Badge } from '@/components/ui'
import { useNavigate } from 'next/navigation'
import { useToast } from '@/components/ui/use-toast'
import { Guest, Relationship, WarmZone, ColdZone, Table, Heater, Venue } from '@/lib/types'
import * as THREE from 'three'

export default function SeatingOptimizerPage() {
  const { session } = useAuth()
  const weddingId = useWeddingId()
  const navigate = useNavigate()
  const [toast] = useToast()

  // State
  const [optimizing, setOptimizing] = useState(false)
  const [result, setResult] = useState<{
    socialHarmonyScore: number
    comfortScore: number
    accessibilityScore: number
    assignments: Record<string, string>
    movedGuests: number
    constraintsViolated: string[]
  } | null>(null)

  const [priorities, setPriorities] = useState({
    socialHarmony: 0.4,
    thermalComfort: 0.3,
    accessibility: 0.2,
    groupBalancing: 0.1,
  })

  const [selectedGuests, setSelectedGuests] = useState<Set<string>>(new Set())

  const handleOptimize = useCallback(async () => {
    if (!weddingId) return

    setOptimizing(true)
    try {
      const res = await fetch(`/api/weddings/${weddingId}/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priorities }),
      })
      const data = await res.json()
      setResult(data)
      setOptimizing(false)
      toast({
        title: 'Optimization Complete',
        description: `Social harmony: ${data.socialHarmonyScore}%, ${data.movedGuests} guests relocated`,
      })
    } catch (err) {
      setOptimizing(false)
      toast({
        title: 'Error',
        description: 'Optimization failed',
        variant: 'destructive',
      })
    }
  }, [weddingId, priorities, toast])

  return (
    <div className="min-h-screen p-4">
      <nav className="mb-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Seating Optimizer</h1>
          <Button onClick={() => navigate('/')}>Back</Button>
        </div>
      </nav>

      {/* Priorities Card */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-medium mb-3">Optimization Priorities</h2>
        <p className="text-muted mb-4">Adjust the weight given to each objective:</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Select
              options={[{ label: 'Social Harmony', value: 'socialHarmony' }]}
              value="socialHarmony"
              onChange={(e) => setPriorities({
                ...priorities,
                socialHarmony: parseFloat(e.target.value),
              })}
            />
            <span>{priorities.socialHarmony.toFixed(1)}</span>
          </div>
          <div>
            <Select
              options=[{ label: 'Thermal Comfort', value: 'thermalComfort' }]
              value="thermalComfort"
              onChange={(e) => setPriorities({
                ...priorities,
                thermalComfort: parseFloat(e.target.value),
              })}
            />
            <span>{priorities.thermalComfort.toFixed(1)}</span>
          </div>
          <div>
            <Select
              options=[{ label: 'Accessibility', value: 'accessibility' }]
              value="accessibility"
              onChange={(e) => setPriorities({
                ...priorities,
                accessibility: parseFloat(e.target.value),
              })}
            />
            <span>{priorities.accessibility.toFixed(1)}</span>
          </div>
          <div>
            <Select
              options=[{ label: 'Group Balancing', value: 'groupBalancing' }]
              value="groupBalancing"
              onChange={(e) => setPriorities({
                ...priorities,
                groupBalancing: parseFloat(e.target.value),
              })}
            />
            <span>{priorities.groupBalancing.toFixed(1)}</span>
          </div>
        </div>
        <button
          onClick={handleOptimize}
          className="mt-4 w-full py-2.5 rounded-md bg-accent text-bg font-medium hover:bg-accent/90 transition-colors disabled:opacity-50"
          disabled={optimizing}
        >
          {optimizing ? 'Optimizing...' : 'Run Optimization'}
        </button>
      </Card>

      {/* Results Card */}
      {result && (
        <Card className="mb-6 p-8">
          <h2 className="text-2xl font-bold mb-4">Optimization Results</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-muted mb-2">Social Harmony Score</h3>
              <div className="bg-card/50 rounded-p-lg p-4">
                <div className="text-3xl font-bold text-accent">{result.socialHarmonyScore}%</div>
                <div className="text-muted small">out of 100%</div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted mb-2">Comfort Score</h3>
              <div className="bg-card/50 rounded-p-lg p-4">
                <div className="text-3xl font-bold text-cool">{result.comfortScore}%</div>
                <div className="text-muted small">out of 100%</div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted mb-2">Accessibility Score</h3>
              <div className="bg-card/50 rounded-p-lg p-4">
                <div className="text-3xl font-bold text-success">{result.accessibilityScore}%</div>
                <div className="text-muted small">out of 100%</div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-muted mb-2">Guests Moved</h3>
              <div className="bg-card/50 rounded-p-lg p-4">
                <div className="text-3xl font-bold">{result.movedGuests}</div>
                <div className="text-muted small">guests repositioned</div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border/50">
            <h3 className="text-sm font-medium text-muted mb-3">Constraints Preserved</h3>
            <ul className="space-y-2 text-sm">
              {result.constraintsViolated.map((c: string) => (
                <li key={c} className="text-muted">{c}</li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      {/* Assignment Summary */}
      {!result && (
        <Card>
          <h2 className="text-lg font-medium mb-4">Seating Assignment Summary</h2>
          <p className="text-muted mb-4">
            Run the optimizer to assign guests to tables based on social relationships, thermal comfort, and accessibility requirements.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>Social Harmony: Weighted compatibility scores from relationship graph</li>
            <li>Thermal Comfort: Heatmap-based zone assignments for elderly and accessibility needs</li>
            <li>Group Balancing: Distribute family and friend groups across tables</li>
            <li>Hard Constraints: Never violate separation requirements or exceed table capacity</li>
          </ul>
        </Card>
      )}
    </div>
  )
}