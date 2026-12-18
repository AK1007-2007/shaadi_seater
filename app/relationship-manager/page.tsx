'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/app/auth'
import { useWeddingId } from '@/app/auth'
import { Button, Card, Input, Select, Badge } from '@/components/ui'
import { useNavigate } from 'next/navigation'
import { useToast } from '@/components/ui/use-toast'
import { Relationship, RelationshipTag, Guest } from '@/lib/types'

export default function RelationshipManagerPage() {
  const { session } = useAuth()
  const weddingId = useWeddingId()
  const navigate = useNavigate()
  const [relationships, setRelationships] = useState<Relationship[]>([])
  const [guests, setGuests] = useState<Guest[]>([])
  const [form, setForm] = useState<{
    guestId1: string
    guestId2: string
    type: 'positive' | 'negative' | 'must_sit_together' | 'must_not_sit_together'
    weight: number
  }>({
    guestId1: '',
    guestId2: '',
    type: 'positive',
    weight: 50,
  })
  const [editingRelationship, setEditingRelationship] = useState<Relationship | null>(null)
  const [toast] = useToast()

  useEffect(() => {
    if (weddingId) {
      fetchData(weddingId)
    }
  }, [weddingId])

  const fetchData = async (id: string) => {
    try {
      const [rels, guestsRes] = await Promise.all([
        fetch(`/api/relationships?weddingId=${id}`).then(r => r.json()),
        fetch(`/api/weddings/${id}/guests`).then(r => r.json()),
      ])
      setRelationships(rels)
      setGuests(guestsRes)
    } catch (err) {
      console.error('Failed to fetch data:', err)
    }
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!weddingId) return

    try {
      const res = await fetch(`/api/relationships`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, weddingId }),
      })
      const data = await res.json()
      setRelationships(prev => [...prev, data])
      setForm({
        guestId1: '',
        guestId2: '',
        type: 'positive',
        weight: 50,
      })
      toast({
        title: 'Success',
        description: 'Relationship recorded',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to record relationship',
        variant: 'destructive',
      })
    }
  }, [weddingId, form, toast])

  const handleEdit = useCallback(async (rel: Relationship) => {
    setEditingRelationship(rel)
    setForm({
      guestId1: rel.guestId1,
      guestId2: rel.guestId2,
      type: rel.type,
      weight: rel.weight,
    })
  }, [])

  const handleUpdate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!weddingId || !editingRelationship) return

    try {
      await fetch(`/api/relationships/${editingRelationship.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setRelationships(prev =>
        prev.map(r => r.id === editingRelationship.id ? form : r)
      )
      setEditingRelationship(null)
      toast({
        title: 'Success',
        description: 'Relationship updated',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to update relationship',
        variant: 'destructive',
      })
    }
  }, [weddingId, form, toast])

  const handleDelete = useCallback(async (relId: string) => {
    if (!weddingId) return
    try {
      await fetch(`/api/relationships/${relId}`, {
        method: 'DELETE',
      })
      setRelationships(prev => prev.filter(r => r.id !== relId))
      toast({
        title: 'Success',
        description: 'Relationship removed',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to remove relationship',
        variant: 'destructive',
      })
    }
  }, [weddingId])

  return (
    <div className="min-h-screen p-4">
      <nav className="mb-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Relationship Manager</h1>
          <Button onClick={() => navigate('/')}>Back</Button>
        </div>
      </nav>

      {/* Add Relationship Form */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-medium mb-4">Define Relationship</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="hidden"
            value={form.guestId1}
            onChange={(e) => setForm({ ...form, guestId1: e.target.value })}
            defaultValue={''}
          />
          <Input
            type="hidden"
            value={form.guestId2}
            onChange={(e) => setForm({ ...form, guestId2: e.target.value })}
            defaultValue={''}
          />
          <Select
            options={[
              { label: 'Uncle A', value: 'uncle-a' },
              { label: 'Uncle B', value: 'uncle-b' },
              // Dynamic guest loading would go here
            ]}
            value={form.guestId1}
            onChange={(e) => setForm({ ...form, guestId1: e.target.value })}
            placeholder="Guest 1"
          />
          <Select
            options={[
              { label: 'Uncle A', value: 'uncle-a' },
              { label: 'Uncle B', value: 'uncle-b' },
            ]}
            value={form.guestId2}
            onChange={(e) => setForm({ ...form, guestId2: e.target.value })}
            placeholder="Guest 2"
          />
          <Select
            options={[
              { label: 'Positive', value: 'positive' },
              { label: 'Negative', value: 'negative' },
              { label: 'Must Sit Together', value: 'must_sit_together' },
              { label: 'Must Not Sit Together', value: 'must_not_sit_together' },
            ]}
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as any })}
          />
          <Input
            type="number"
            min="0"
            max="100"
            value={form.weight}
            onChange={(e) => setForm({ ...form, weight: parseInt(e.target.value) }})
            placeholder="Weight (0-100)"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-accent text-bg font-medium hover:bg-accent/90 transition-colors"
          >
            Save Relationship
          </button>
        </form>
      </Card>

      {/* Relationships List */}
      <Card>
        <h2 className="text-lg font-medium mb-4">Relationships</h2>
        {relationships.length === 0 ? (
          <p className="text-muted">No relationships defined yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full caption-scroll">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-3 text-sm font-medium text-muted">Guest 1</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Guest 2</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Type</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Weight</th>
                  <th className="text-left p-3 text-sm font-medium text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {relationships.map((rel) => (
                  <tr key={rel.id} className="border-b border-border/50 hover:bg-card">
                    <td className="p-3">{rel.guestId1}</td>
                    <td className="p-3">{rel.guestId2}</td>
                    <td className="p-3">
                      <Badge
                        variant={rel.type === 'must_not_sit_together' ? 'danger' : rel.type === 'must_sit_together' ? 'success' : 'info'}
                      >
                        {rel.type}
                      </Badge>
                    </td>
                    <td className="p-3">{rel.weight}</td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="link"
                          onClick={() => handleEdit(rel)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => handleDelete(rel.id)}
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

      {/* Toast placeholder */}
      <div className="fixed bottom-4 right-4 z-50" />
    </div>
  )
}