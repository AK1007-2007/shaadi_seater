'use client'

import { useState, useEffect, useCallback } from 'react'
import { useAuth } from '@/app/auth'
import { useWeddingId } from '@/app/auth'
import { Button, Card, Input, Select, Badge } from '@/components/ui'
import { useNavigate } from 'next/navigation'
import { generateGuestId } from '@/lib/utils'
import { Guest, RelationshipTag } from '@/lib/types'
import { useToast } from '@/components/ui/use-toast'

export default function GuestManagementPage() {
  const { session } = useAuth()
  const weddingId = useWeddingId()
  const navigate = useNavigate()
  const [guests, setGuests] = useState<Guest[]>([])
  const [form, setForm] = useState<GuestFormValues>({
    name: '',
    familyGroup: 'Individual',
    rsvpStatus: 'pending',
    wheelchairAccessible: false,
    mobilityAssistance: 'none',
    dietaryRestrictions: [],
    specialNeeds: [],
    relationshipTags: [],
  })
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null)
  const [showImport, setShowImport] = useState(false)
  const [toast] = useToast()

  useEffect(() => {
    if (weddingId) {
      fetchGuests(weddingId)
    }
  }, [weddingId])

  const fetchGuests = async (id: string) => {
    try {
      const res = await fetch(`/api/weddings/${id}/guests`, {
        headers: { 'Content-Type': 'application/json' },
      })
      const data = await res.json()
      setGuests(data)
    } catch (err) {
      console.error('Failed to fetch guests:', err)
    }
  }

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!weddingId || !form.name) return

    try {
      await fetch(`/api/weddings/${weddingId}/guests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, weddingId }),
      })
      setGuests(prev => [...prev, { ...form, weddingId, id: generateGuestId() }])
      setForm({
        name: '',
        familyGroup: 'Individual',
        rsvpStatus: 'pending',
        wheelchairAccessible: false,
        mobilityAssistance: 'none',
        dietaryRestrictions: [],
        specialNeeds: [],
        relationshipTags: [],
      })
      toast({
        title: 'Success',
        description: 'Guest added successfully',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to add guest',
        variant: 'destructive',
      })
    }
  }, [weddingId, form, toast])

  const handleEdit = useCallback(async (guest: Guest) => {
    setEditingGuest(guest)
    setForm({
      name: guest.name,
      familyGroup: guest.familyGroup,
      rsvpStatus: guest.rsvpStatus,
      wheelchairAccessible: guest.accessibilityRequirements.wheelchairAccessible,
      mobilityAssistance: guest.accessibilityRequirements.mobilityAssistance,
      dietaryRestrictions: guest.accessibilityRequirements.dietaryRestrictions,
      specialNeeds: guest.accessibilityRequirements.specialNeeds,
      relationshipTags: guest.relationshipTags,
    })
  }, [])

  const handleUpdate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!weddingId || !editingGuest) return

    try {
      await fetch(`/api/guests/${editingGuest.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, weddingId }),
      })
      setGuests(prev =>
        prev.map(g => g.id === editingGuest.id ? { ...form, weddingId } : g)
      )
      setEditingGuest(null)
      toast({
        title: 'Success',
        description: 'Guest updated successfully',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to update guest',
        variant: 'destructive',
      })
    }
  }, [weddingId, form, toast])

  const handleDelete = useCallback(async (guestId: string) => {
    if (!weddingId) return
    try {
      await fetch(`/api/guests/${guestId}`, {
        method: 'DELETE',
      })
      setGuests(prev => prev.filter(g => g.id !== guestId))
      toast({
        title: 'Success',
        description: 'Guest removed',
      })
    } catch (err) {
      toast({
        title: 'Error',
        description: 'Failed to remove guest',
        variant: 'destructive',
      })
    }
  }, [weddingId])

  const handleImport = useCallback(() => {
    setShowImport(true)
  }, [])

  return (
    <div className="min-h-screen p-4">
      <nav className="mb-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">Guest Management</h1>
          <div className="flex items-center gap-3">
            <Button onClick={handleImport} variant="secondary">
              Import CSV
            </Button>
            <Button onClick={() => navigate('/')}>Back</Button>
          </div>
        </div>
      </nav>

      {/* Add Guest Form */}
      <Card className="mb-6 p-6">
        <h2 className="text-lg font-medium mb-4">Add New Guest</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="text"
            placeholder="Guest name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />
          <Select
            options={[
              { label: 'Individual', value: 'Individual' },
              { label: 'Family Group', value: 'Family Group' },
              { label: 'Couple', value: 'Couple' },
            ]}
            value={form.familyGroup}
            onChange={(e) => setForm({ ...form, familyGroup: e.target.value })}
          />
          <Select
            options={[
              { label: 'Confirmed', value: 'confirmed' },
              { label: 'Pending', value: 'pending' },
              { label: 'Declined', value: 'declined' },
            ]}
            value={form.rsvpStatus}
            onChange={(e) => setForm({ ...form, rsvpStatus: e.target.value })}
          />
          <Input
            placeholder="Dietary restrictions (comma-separated)"
            value={form.dietaryRestrictions.join(', ')}
            onChange={(e) =>
              setForm({
                ...form,
                dietaryRestrictions: e.target.value
                  .split(',')
                  .map((s: string) => s.trim())
                  .filter((s: string) => s),
              })
            }
          />
          <Input
            placeholder="Special needs"
            value={form.specialNeeds.join(', ')}
            onChange={(e) =>
              setForm({
                ...form,
                specialNeeds: e.target.value
                  .split(',')
                  .map((s: string) => s.trim())
                  .filter((s: string) => s),
              })
            }
          />
          <div className="grid grid-cols-2 gap-3">
            <Select
              options={[
                { label: 'No', value: 'false' },
                { label: 'Yes', value: 'true' },
              ]}
              value={form.wheelchairAccessible ? 'true' : 'false'}
              onChange={(e) =>
                setForm({ ...form, wheelchairAccessible: e.target.value === 'true' })
              }
            />
            <Select
              options={[
                { label: 'None', value: 'none' },
                { label: 'Walker', value: 'walker' },
                { label: 'Cane', value: 'cane' },
                { label: 'Wheelchair', value: 'wheelchair' },
              ]}
              value={form.mobilityAssistance}
              onChange={(e) => setForm({ ...form, mobilityAssistance: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {form.relationshipTags.map((tag, index) => (
              <div key={index} className="flex items-center gap-2">
                <Select
                  options={[
                    { label: 'Family', value: 'family' },
                    { label: 'Friends', value: 'friends' },
                    { label: 'Couple', value: 'couple' },
                    { label: 'VIP', value: 'vip' },
                    { label: 'Conflict', value: 'conflict' },
                    { label: 'Should Sit Together', value: 'should_sit_together' },
                    { label: 'Must Not Sit Together', value: 'must_not_sit_together' },
                  ]}
                  value={tag}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      relationshipTags: e.target.value
                        ? [...form.relationshipTags, e.target.value as RelationshipTag]
                        : form.relationshipTags.filter((t: RelationshipTag) => t !== tag),
                    })
                  }
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    setForm({
                      ...form,
                      relationshipTags: form.relationshipTags.filter((t: RelationshipTag) => t !== tag),
                    })
                  }
                >
                  ×
                </Button>
              </div>
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-md bg-accent text-bg font-medium hover:bg-accent/90 transition-colors"
          >
            Add Guest
          </button>
        </form>
      </Card>

      {/* Guests List */}
      <Card>
        <h2 className="text-lg font-medium mb-4">Guest List</h2>
        <div className="overflow-x-auto">
          <table className="w-full caption-scroll">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-3 text-sm font-medium text-muted">Name</th>
                <th className="text-left p-3 text-sm font-medium text-muted">Family Group</th>
                <th className="text-left p-3 text-sm font-medium text-muted">RSVP</th>
                <th className="text-left p-3 text-sm font-medium text-muted">Accessibility</th>
                <th className="text-left p-3 text-sm font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {guests.map((guest) => (
                <tr key={guest.id} className="border-b border-border/50 hover:bg-card">
                  <td className="p-3">{guest.name}</td>
                  <td className="p-3">
                    <Badge variant="default">{guest.familyGroup}</Badge>
                  </td>
                  <td className="p-3">
                    <Badge
                      variant={guest.rsvpStatus === 'confirmed' ? 'success' : guest.rsvpStatus === 'pending' ? 'info' : 'danger'}
                    >
                      {guest.rsvpStatus}
                    </Badge>
                  </td>
                  <td className="p-3">
                    {guest.accessibilityRequirements.wheelchairAccessible ? (
                      <Badge variant="success">Wheelchair accessible</Badge>
                    ) : null}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="link"
                        onClick={() => handleEdit(guest)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleDelete(guest.id)}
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
      </Card>

      {/* Import Modal */}
      {showImport && (
        <Card className="p-6 max-w-md">
          <h3 className="text-lg font-medium mb-3">Import Guests from CSV</h3>
          <p className="text-muted mb-4">
            CSV format: name,familyGroup,rsvpStatus,dietaryRestrictions,specialNeeds
          </p>
          <Input
            placeholder="Paste CSV data"
            rows={4}
            className="mb-4 w-full"
          />
          <Button
            onClick={() => setShowImport(false)}
            variant="secondary"
            className="mt-4 w-full"
          >
            Cancel
          </Button>
          <Button
            onClick={() => setShowImport(false)}
            variant="primary"
          >
            Import
          </Button>
        </Card>
      )}
    </div>
  )
}