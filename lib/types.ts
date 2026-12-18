import type { ReactNode } from 'react'

// Guest types
export interface Guest {
  id: string
  weddingId: string
  name: string
  familyGroup: string
  rsvpStatus: 'confirmed' | 'pending' | 'declined'
  tableAssignment: string | null
  accessibilityRequirements: AccessibilityRequirements
  relationshipTags: RelationshipTag[]
  compatibilityScores: Record<string, number>
  createdAt: string
  updatedAt: string
}

export interface AccessibilityRequirements {
  wheelchairAccessible: boolean
  mobilityAssistance: 'none' | 'walker' | 'cane' | 'wheelchair'
  dietaryRestrictions: string[]
  specialNeeds: string[]
}

export type RelationshipTag = 'family' | 'friends' | 'couple' | 'vip' | 'conflict' | 'should_sit_together' | 'must_not_sit_together'

export interface GuestFormValues {
  name: string
  familyGroup: string
  rsvpStatus: 'confirmed' | 'pending' | 'declined'
  wheelchairAccessible: boolean
  mobilityAssistance: 'none' | 'walker' | 'cane' | 'wheelchair'
  dietaryRestrictions: string[]
  specialNeeds: string[]
  relationshipTags: RelationshipTag[]
}

// Relationship types
export interface Relationship {
  id: string
  weddingId: string
  guestId1: string
  guestId2: string
  type: 'positive' | 'negative' | 'must_sit_together' | 'must_not_sit_together'
  weight: number
  createdAt: string
  updatedAt: string
}

export interface RelationshipFormValues {
  guestId1: string
  guestId2: string
  type: 'positive' | 'negative' | 'must_sit_together' | 'must_not_sit_together'
  weight: number
}

// Family group types
export interface FamilyGroup {
  id: string
  weddingId: string
  name: string
  members: string[] // guest IDs
  headOfHousehold: string
  size: number
  isNuclear: boolean
  createdAt: string
  updatedAt: string
}

export interface FamilyGroupFormValues {
  name: string
  members: string[]
  headOfHousehold: string
}

// Venue types
export interface Venue {
  id: string
  weddingId: string
  name: string
  dimensions: {
    width: number
    height: number
    depth: number
  }
  layout: 'banquet' | 'theater' | 'cocktail' | 'custom'
  createdAt: string
  updatedAt: string
}

export interface Table {
  id: string
  weddingId: string
  venueId: string
  name: string
  capacity: number
  shape: 'round' | 'rectangular' | 'rectangular' | 'square'
  x: number
  y: number
  z: number
  rotation: number
  seats: Seat[]
  createdAt: string
  updatedAt: string
}

export interface Seat {
  id: string
  weddingId: string
  tableId: string
  x: number
  y: number
  z: number
  rotation: number
  guestId: string | null
  isAccessible: boolean
  comfortScore: number
  isOccupied: boolean
}

export interface WarmZone {
  id: string
  weddingId: string
  venueId: string
  name: string
  x: number
  y: number
  z: number
  radius: number
  temperature: number // in Celsius
  priority: 'elderly' | 'accessible' | 'general'
}

export interface ColdZone {
  id: string
  weddingId: string
  venueId: string
  name: string
  x: number
  y: number
  z: number
  radius: number
  temperature: number // in Celsius
  reason: 'window' | 'door' | 'draft' | 'cooling_unit'
}

export interface Heater {
  id: string
  weddingId: string
  venueId: string
  name: string
  x: number
  y: number
  z: number
  output: number // BTU
  status: 'on' | 'off'
}

export interface Stage {
  id: string
  weddingId: string
  venueId: string
  name: string
  x: number
  y: number
  z: number
  width: number
  depth: number
}

// Optimization types
export interface OptimizationRequest {
  weddingId: string
  guests: Guest[]
  relationships: Relationship[]
  tables: Table[]
  venue: Venue
  priorities: {
    socialHarmony: number
    thermalComfort: number
    accessibility: number
    groupBalancing: number
  }
}

export interface OptimizationResult {
  success: boolean
  assignments: Record<string, string> // guestId -> tableId
  socialHarmonyScore: number
  comfortScore: number
  accessibilityScore: number
  constraintsViolated: string[]
  executionTime: number
}

// Chaos mode types
export interface DisruptionEvent {
  id: string
  weddingId: string
  type: 'cancellation' | 'addition' | 'accessibility_change' | 'table_unavailable' | 'request'
  description: string
  affectedGuests: string[]
  timestamp: string
}

export interface ChaosResult {
  success: boolean
  oldAssignments: Record<string, string>
  newAssignments: Record<string, string>
  guestsMoved: number
  constraintsPreserved: number
  explanation: string[]
  version: number
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
  meta?: {
    timestamp: string
    requestId: string
  }
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
}

export interface PaginationMeta {
  total: number
  page: number
  lastPage: number
  perPage: number
}

export interface WeddingOverview {
  id: string
  name: string
  totalGuests: number
  confirmedRsvps: number
  pendingRsvps: number
  averageComfortScore: number
  socialHarmonyScore: number
  accessibilityStatus: 'full' | 'partial' | 'none'
  optimizationStatus: 'idle' | 'optimizing' | 'completed' | 'error'
  lastOptimization: string | null
  createdAt: string
  updatedAt: string
}

// Component props
export interface GuestCardProps {
  guest: Guest
  onEdit?: (guest: Guest) => void
  onDelete?: (guestId: string) => void
  showRsvp?: boolean
}

export interface RelationshipGraphNode {
  id: string
  label: string
  tags: RelationshipTag[]
  x: number
  y: number
  fixed: boolean
}

export interface RelationshipGraphEdge {
  source: string
  target: string
  type: RelationshipTag['type']
}