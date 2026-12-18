'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/app/auth'
import { useWeddingId } from '@/app/auth'
import { Button, Card, Input, Select, Badge } from '@/components/ui'
import { useNavigate } from 'next/navigation'
import { useToast } from '@/components/ui/use-toast'
import { Venue, Table, WarmZone, ColdZone, Heater, Guest } from '@/lib/types'
import * as THREE from 'three'
import VenueExplorer from '@/components/venue-explorer/VenueExplorer'

export default function VenueDesignerPage() {
  const { session } = useAuth()
  const weddingId = useWeddingId()
  const navigate = useNavigate()
  const [toast] = useToast()

  // State for venue
  const [venue, setVenue] = useState<Venue>({
    id: '',
    weddingId: '',
    name: 'Winter Wedding Hall',
    dimensions: { width: 80, height: 60, depth: 40 },
    layout: 'banquet',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })

  const [tables, setTables] = useState<Table[]>([])
  const [warmZones, setWarmZones] = useState<WarmZone[]>([])
  const [coldZones, setColdZones] = useState<ColdZone[]>([])
  const [heaters, setHeaters] = useState<Heater[]>([])

  const [form, setForm] = useState<{
    tableName: string
    capacity: number
    shape: 'round' | 'rectangular'
    x: number
    y: number
    z: number
  }>({
    tableName: '',
    capacity: 10,
    shape: 'round',
    x: 0,
    y: 0,
    z: 0,
  })

  useEffect(() => {
    if (weddingId) {
      fetchVenueData(weddingId)
    }
  }, [weddingId])

  const fetchVenueData = async (id: string) => {
    try {
      const res = await fetch(`/api/venues/${id}`)
      const data = await res.json()
      setVenue(data)
      setTables(data.tables || [])
      setWarmZones(data.warmZones || [])
      setColdZones(data.coldZones || [])
      setHeaters(data.heaters || [])
    } catch (err) {
      console.error('Failed to fetch venue data:', err)
    }
  }

  const handleTableSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!weddingId) return

    const newTable: Table = {
      id: `tbl_${Math.random().toString(36).substr(2, 9)}`,
      weddingId,
      venueId: venue.id,
      name: form.tableName,
      capacity: form.capacity,
      shape: form.shape,
      x: form.x,
      y: form.y,
      z: form.z,
      rotation: 0,
      seats: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    try {
      const res = await fetch(`/api/venues/${venue.id}/tables`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTable),
      })
      const data = await res.json
      setTables(prev => [...prev, data])
      setForm({
        tableName: '',
        capacity: 10,
        shape: 'round',
        x: 0,
        y: 0,
        z: 0,
      })
      toast({
        title: 'Success',
        description: 'Table added successfully',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to add table',
        variant: 'destructive',
      })
    }
  }, [weddingId, venue, toast])

  const handleDeleteTable = useCallback(async (tableId: string) => {
    if (!weddingId) return
    try {
      await fetch(`/api/tables/${tableId}`, {
        method: 'DELETE',
      })
      setTables(prev => prev.filter(t => t.id !== tableId))
      toast({
        title: 'Success',
        description: 'Table removed',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to remove table',
        variant: 'destructive',
      })
    }
  }, [weddingId])

  return (
    <div className="min-h-screen p-4">
      <nav className="mb-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Venue Designer</h1>
          <Button onClick={() => navigate('/')}>Back</Button>
        </div>
      </nav>

      {/* Venue Overview Card */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-medium mb-3">Venue Configuration</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input
              placeholder="Venue name"
              value={venue.name}
              onChange={(e) =>
                setVenue({ ...venue, name: e.target.value })
              }
            />
          </div>
          <div>
            <Input
              type="number"
              placeholder="Width (m)"
              value={venue.dimensions.width}
              onChange={(e) =>
                setVenue({ ...venue, dimensions: { ...venue.dimensions, width: parseFloat(e.target.value) } })
              }
            />
          </div>
          <div>
            <Input
              type="number"
              placeholder="Height (m)"
              value={venue.dimensions.height}
              onChange={(e) =>
                setVenue({ ...venue, dimensions: { ...venue.dimensions, height: parseFloat(e.target.value) } })
              }
            />
          </div>
          <div>
            <Input
              type="number"
              placeholder="Depth (m)"
              value={venue.dimensions.depth}
              onChange={(e) =>
                setVenue({ ...venue, dimensions: { ...venue.dimensions, depth: parseFloat(e.target.value) } })
              }
            />
          </div>
        </div>

        {/* Tables count */}
        <p className="text-muted mt-4">Tables: {tables.length}</p>

        {/* Warm Zones */}
        <div>
          <h3 className="text-sm font-medium text-muted mb-2">Warm Zones</h3>
          <p className="text-muted small">{warmZones.length} warm zones defined</p>
        </div>

        {/* Cold Zones */}
        <div>
          <h3 className="text-sm font-medium text-muted mb-2">Cold Zones</h3>
          <p className="text-muted small">{coldZones.length} cold zones defined</p>
        </div>

        {/* Heaters */}
        <div>
          <h3 className="text-sm font-medium text-muted mb-2">Heaters</h3>
          <p className="text-muted small">{heaters.length} heaters configured</p>
        </div>
      </Card>

      {/* Add Table Form */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-medium mb-4">Add Table</h2>
        <form onSubmit={handleTableSubmit} className="grid grid-cols-2 gap-4 space-y-4">
          <Input
            placeholder="Table name"
            value={form.tableName}
            onChange={(e) => setForm({ ...form, tableName: e.target.value })}
            required
          />
          <Input
            type="number"
            min="4"
            max="20"
            value={form.capacity}
            onChange={(e) => setForm({ ...form, capacity: parseInt(e.target.value) })}
            required
          />
          <Select
            options={[
              { label: 'Round', value: 'round' },
              { label: 'Rectangular', value: 'rectangular' },
            ]}
            value={form.shape}
            onChange={(e) => setForm({ ...form, shape: e.target.value })}
          />
          <Input
            type="number"
            placeholder="X position"
            value={form.x}
            onChange={(e) => setForm({ ...form, x: parseFloat(e.target.value) })}
          />
          <Input
            type="number"
            placeholder="Y position"
            value={form.y}
            onChange={(e) => setForm({ ...form, y: parseFloat(e.target.value) })}
          />
          <Input
            type="number"
            placeholder="Z position"
            value={form.z}
            onChange={(e) => setForm({ ...form, z: parseFloat(e.target.value) })}
          />
          <button
            type="submit"
            className="grid-cols-2 gap-2 pt-2 pb-2 rounded-md bg-accent text-bg font-medium hover:bg-accent/90 transition-colors"
          >
            <span>Add Table</span>
          </button>
        </form>
      </Card>

      {/* Tables List */}
      <Card>
        <h2 className="text-lg font-medium mb-4">Tables</h2>
        {tables.length === 0 ? (
          <p className="text-muted">No tables defined yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full caption-scroll">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-3 text-sm font-medium text-muted">Name</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Capacity</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Shape</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Position</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tables.map((table) => (
                  <tr key={table.id} className="border-b border-border/50 hover:bg-card">
                    <td className="p-3">{table.name}</td>
                    <td className="p-3">{table.capacity}</td>
                    <td className="p-3">
                      <Badge variant="default">{table.shape}</Badge>
                    </td>
                    <td className="p-3">{table.x.toFixed(1)}, {table.y.toFixed(1)}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="link"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDeleteTable(table.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* 3D Venue Explorer */}
      <Card className="mt-6 p-6">
        <h2 className="text-lg font-medium mb-3">3D Venue Preview</h2>
        <p className="text-muted small">Interactive 3D rendering of the wedding hall</p>
        <VenueExplorer
          assignments={/* would come from seating optimizer */}
          guests={/* would come from guest management */}
          tables={tables}
          warmZones={warmZones}
          coldZones={coldZones}
          heaters={heaters}
        />
      </Card>
    </div>
  )
}