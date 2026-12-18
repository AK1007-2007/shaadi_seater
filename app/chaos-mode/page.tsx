'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/app/auth'
import { useWeddingId } from '@/app/auth'
import { Button, Card, Input, Select, Badge } from '@/components/ui'
import { useNavigate, useRouter } from 'next/navigation'
import { useToast } from '@/components/ui/use-toast'
import { Guest, Relationship, Table, WarmZone, ColdZone } from '@/lib/types'
import { useAir } from 'framer-motion'

export default function ChaosModePage() {
  const { session } = useAuth()
  const weddingId = useWeddingId()
  const navigate = useNavigate()
  const router = useRouter()
  const [toast] = useToast()

  // Chaos mode state
  const [mode, setMode] = useState<'idle' | 'simulating' | 'optimizing' | 'review'>('idle')
  const [disruptionEvents, setDisruptionEvents] = useState<Array<{
    id: string
    type: 'cancellation' | 'addition' | 'accessibility_change' | 'table_unavailable' | 'request'
    description: string
    affectedGuests: string[]
    timestamp: string
  }>>([])
  const [currentAssignments, setCurrentAssignments] = useState<Record<string, string>>({})
  const [newAssignments, setNewAssignments] = useState<Record<string, string>>({})
  const [optimizationProgress, setOptimizationProgress] = useState(0)
  const [guestsMoved, setGuestsMoved] = useState(0)
  const [constraintsPreserved, setConstraintsPreserved] = useState(0)
  const [explanations, setExplanations] = useState<string[]>([])
  const [version, setVersion] = useState(1)
  const [showRollback, setShowRollback] = useState(false)

  // Mock current assignments (would come from DynamoDB)
  useEffect(() => {
    if (weddingId) {
      // Load current seating from backend
      fetchCurrentAssignments(weddingId)
    }
  }, [weddingId])

  const fetchCurrentAssignments = async (id: string) => {
    try {
      const res = await fetch(`/api/weddings/${id}/seating`)
      const data = await res.json()
      setCurrentAssignments(data.assignments || {})
    } catch (err) {
      console.error('Failed to fetch current assignments:', err)
    }
  }

  // Simulation types
  const disruptionTypes = [
    { label: 'Family of six cancels', value: 'cancellation' },
    { label: 'Ten unexpected guests arrive', value: 'addition' },
    { label: 'Guest changes accessibility requirement', value: 'accessibility_change' },
    { label: 'Table becomes unavailable', value: 'table_unavailable' },
    { label: 'Family requests to sit together', value: 'request' },
  ]

  // Simulate a disruption
  const simulateDisruption = useCallback(async (type: string) => {
    if (!weddingId) return

    setMode('simulating')
    setOptimizationProgress(0)
    setExplanations([])

    try {
      // Call the chaos simulation API
      const res = await fetch(`/api/weddings/${weddingId}/chaos/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type }),
      })
      const data = await res.json()
      
      setDisruptionEvents(prev => [...prev, data.event])
      setCurrentAssignments(data.oldAssignments)
      setNewAssignments(data.newAssignments)
      setGuestsMoved(data.guestsMoved)
      setConstraintsPreserved(data.constraintsPreserved)
      setExplanations(data.explanations)
      setVersion(data.version)
      setMode('optimizing')
      
      // Start optimization progress interval
      const progressInterval = setInterval(() => {
        setOptimizationProgress(prev => {
          if (prev >= 95) return 95
          return prev + 5
        })
      }, 200)
      
      // Fetch final result after short delay
      setTimeout(async () => {
        clearInterval(progressInterval)
        setOptimizationProgress(100)
        
        try {
          const resultRes = await fetch(`/api/weddings/${weddingId}/chaos/${data.jobId}`)
          const resultData = await resultRes.json()
          setNewAssignments(resultData.newAssignments)
          setExplanations(resultData.explanations)
          setMode('review')
        } catch (err) {
          console.error('Failed to fetch optimization result:', err)
          setMode('review')
        }
      }, 1500)

    } catch (err) {
      console.error('Simulation failed:', err)
      setMode('idle')
      toast({
        title: 'Error',
        description: 'Failed to simulate disruption',
        variant: 'destructive',
      })
    }
  }, [weddingId, toast])

  // Approve new arrangement
  const approveArrangement = useCallback(async () => {
    if (!weddingId) return
    
    setMode('review')
    try {
      const res = await fetch(`/api/weddings/${weddingId}/chaos/${Object.keys(
        disruptionsEvents.length > 0 ? disruptionsEvents[disruptionsEvents.length - 1] : {}).jobId || 'latest'}/approve`, {
        method: 'POST',
      })
      const data = await res.json
      
      // Commit the new arrangement
      setCurrentAssignments(newAssignments)
      setMode('idle')
      setVersion(prev => prev + 1)
      
      toast({
        title: 'Arrangement Approved',
        description: `${guestsMoved} guests relocated, new seating committed`,
      })
    } catch (err) {
      console.error('Failed to approve arrangement:', err)
      toast({
        title: 'Error',
        description: 'Failed to approve new seating arrangement',
        variant: 'destructive',
      })
    }
  }, [weddingId, newAssignments, guestsMoved, disruptionsEvents, toast])

  // Reject/new arrangement
  const rejectArrangement = useCallback(() => {
    setMode('idle')
    setNewAssignments({})
    setExplanations([])
    setGuestsMoved(0)
    setConstraintsPreserved(0)
    
    toast({
      title: 'Reverted',
        description: 'Previous seating arrangement restored',
      })
  }, [])

  // Rollback
  const handleRollback = useCallback(() => {
    setShowRollback(true)
  }, [])

  const confirmRollback = useCallback(async () => {
    if (!weddingId) return
    
    try {
      const res = await fetch(`/api/weddings/${weddingId}/seating/rollback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })
      const data = await res.json
      
      setCurrentAssignments(data.previousAssignments)
      setVersion(data.newVersion)
      setShowRollback(false)
      toast({
        title: 'Rollback Complete',
        description: 'Previous seating arrangement restored',
      })
    } catch (err) {
      console.error('Failed to rollback:', err)
      toast({
        title: 'Error',
        description: 'Failed to rollback seating changes',
        variant: 'destructive',
      })
    }
  }, [weddingId])

  return (
    <div className="min-h-screen p-4">
      <nav className="mb-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Chaos Mode</h1>
          <Button onClick={() => navigate('/')}>Back</Button>
        </div>
      </nav>

      {/* Mode banner */}
      <Card className="mb-6 p-6" style={{ background: mode === 'simulating' ? 'rgba(255, 107, 53, 0.1)' : '', borderColor: mode === 'simulating' ? 'rgba(255, 107, 53, 0.3)' : '' }}>
        <h2 className="text-lg font-medium mb-3">Chaos Mode - Instant Re-seating</h2>
        <p className="text-muted mb-4">
          Simulate last-minute wedding changes and auto-optimize seating with
          minimal disruption.
        </p>
        
        {mode === 'idle' && (
          <div>
            <p className="text-muted mb-4">Current Status: No active disruption</p>
            <p className="text-sm text-muted">Current version: {version}</p>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              {disruptionTypes.map((dt) => (
                <Button
                  key={dt.value}
                  variant="outline"
                  onClick={() => simulateDisruption(dt.value)}
                  className="w-full py-2 rounded-md border-border text-muted hover:text-foreground transition-colors"
                >
                  {dt.label}
                </Button>
              ))}
            </div>
          </div>
        )}

        {mode === 'simulating' && (
          <div>
            <p className="text-muted mb-4">Simulating disruption...</p>
            <div className="bg-card/50 rounded-p-lg p-4 mb-4">
              <p className="text-muted small">Disruption: {disruptionEvents[disruptionEvents.length - 1]?.description || 'Loading...'}</p>
            </div>
            <div className="h-4 rounded-full bg-border/50 overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-width" style={{ width: `${optimizationProgress}%` }}></div>
            </div>
            <p className="text-center text-sm mt-2">{optimizationProgress}%</p>
          </div>
        )}

        {mode === 'optimizing' && (
          <div>
            <p className="text-muted mb-4">Running minimum-disruption optimization...</p>
            <div className="bg-card/50 rounded-p-lg p-4 mb-4">
              <p className="text-muted small">Optimizing assignments to minimize guest movement</p>
            </div>
            <div className="h-4 rounded-full bg-border/50 overflow-hidden">
              <div className="h-full bg-warning rounded-full transition-width" style={{ width: `${optimizationProgress}%` }}></div>
            </div>
            <p className="text-center text-sm mt-2">{optimizationProgress}%</p>
          </div>
        )}

        {mode === 'review' && (
          <div>
            <p className="text-muted mb-4">Optimization Complete - Review Changes</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-muted small">Guests Moved</p>
                <p className="text-3xl font-bold">{guestsMoved}</p>
              </div>
              <div>
                <p className="text-muted small">Constraints Preserved</p>
                <p className="text-3xl font-bold text-success">{constraintsPreserved}</p>
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="text-sm font-medium text-muted mb-3">Why Guests Were Moved</h3>
              <ul className="space-y-2 text-sm">
                {explanations.map((exp, i) => (
                  <li key={i} className="p-3 rounded-md border-border/50 bg-card">
                    <div className="font-medium">{exp}</div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex gap-3">
              <Button
                onClick={rejectArrangement}
                variant="outline"
              >
                Keep Current Arrangement
              </Button>
              <Button onClick={approveArrangement}>Approve New Arrangement</Button>
            </div>
          </div>
        )}

        {showRollback && (
          <div className="pt-6 border-t border-border/50">
            <h3 className="text-semibold mb-4">Rollback Seating Changes</h3>
            <p className="text-muted mb-6">
              Are you sure you want to rollback to the previous seating arrangement?
              This will discard all changes from the last optimization.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowRollback(false)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button onClick={confirmRollback}>Rollback</Button>
            </div>
          </div>
        )}
      </Card>

      {/* Before/After Comparison */}
      {mode === 'review' && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-6">Before vs After Comparison</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Before (Current) */}
            <Card className="p-6">
              <h3 className="text-semibold mb-4">Current Seating (Before)</h3>
              <div className="h-64 bg-border/50 rounded-lg flex items-center justify-center">
                <p className="text-muted">Current table assignments</p>
                <p className="mt-2">{Object.keys(currentAssignments).length} guests seated</p>
              </div>
            </Card>
            
            {/* After (New) */}
            <Card className="p-6">
              <h3 className="text-semibold mb-4">New Seating (After Optimization)</h3>
              <div className="h-64 bg-border/50 rounded-lg flex items-center justify-center">
                <p className="text-muted">Optimized table assignments</p>
                <p className="mt-2">{Object.keys(newAssignments).length} guests seated</p>
              </div>
            </Card>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border/50">
            <h3 className="text-semibold mb-3">Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted">Guests relocated</p>
                <p className="text-2xl font-bold text-accent">{guestsMoved}</p>
              </div>
              <div>
                <p className="text-muted">Hard constraints preserved</p>
                <p className="text-2xl font-bold text-success">{constraintsPreserved}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}