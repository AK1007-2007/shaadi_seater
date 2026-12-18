import { NextResponse } from 'next/server'

// In-memory disruption job storage - replace with DynamoDB
const disruptionJobs = new Map()

// POST /api/weddings/:weddingId/chaos/simulate - Simulate a disruption
export async function POST(
  request: Request,
  { params }: { params: { weddingId: string } }
) => {
  const body = await request.json()
  const { type } = body

  const jobId = `chaos_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const weddingId = params.weddingId

  // Mock current assignments
  const oldAssignments = new Map() // Would load from DynamoDB
  // For demo, create some mock assignments
  // In production, fetch from DB

  // Generate disruption event based on type
  let affectedGuests: string[] = []
  let newAssignments: Record<string, string> = {}
  let explanations: string[] = []
  let guestsMoved = 0
  let constraintsPreserved = 0

  switch (type) {
    case 'cancellation': {
      // Family of six cancels
      affectedGuests = ['guest1', 'guest2', 'guest3', 'guest4', 'guest5', 'guest6']
      guestsMoved = 0 // Those cancelled aren't moved, just removed
      constraintsPreserved = 100
      explanations = [
        'Six family members cancelled - their seats become available',
        'Remaining guests redistribution optimized for social harmony',
      ]
      // Keep remaining assignments, remove cancelled
      // newAssignments would be computed by optimizer
      break
    }
    case 'addition': {
      // Ten unexpected guests arrive
      affectedGuests = []
      for (let i = 1; i <= 10; i++) {
        affectedGuests.push(`new_guest_${i}`)
      }
      guestsMoved = 7 // Some existing guests need to move
      constraintsPreserved = 95
      explanations = [
        'Ten unexpected guests arrived - re-optimization required',
        'Seven existing guests relocated to accommodate new arrivals',
        'All hard constraints (capacity, accessibility, constraints) maintained',
      ]
      break
    }
    case 'accessibility_change': {
      // A guest changes their accessibility requirement
      affectedGuests = ['guest7']
      guestsMoved = 3
      constraintsPreserved = 100
      explanations = [
        'Guest updated mobility assistance requirement',
        'Three guests reassigned to accessible seating',
        'Emergency exit paths verified unobstructed',
      ]
      break
    }
    case 'table_unavailable': {
      // A table becomes unavailable
      affectedGuests = ['guest10', 'guest11', 'guest12']
      guestsMoved = 5
      constraintsPreserved = 98
      explanations = [
        'Table 3 became unavailable due to venue constraint',
        'Five guests at Table 3 reassigned to adjacent tables',
        'Table capacity limits respected throughout reorganization',
      ]
      break
    }
    case 'request': {
      // A family requests to sit together
      affectedGuests = ['family_group_1_members']
      guestsMoved = 4
      constraintsPreserved = 99
      explanations = [
        'Family of four requested to sit together',
        'Four guests relocated to consolidate family group',
        'Social harmony maintained across other tables',
      ]
      break
    }
    default:
      break
  }

  // Create job record
  const job = {
    id: jobId,
    weddingId,
    type,
    oldAssignments: Object.fromEntries(oldAssignments.entries()),
    newAssignments,
    affectedGuests,
    explanations,
    guestsMoved,
    constraintsPreserved,
    version: Math.floor(Math.random() * 100) + 1,
    status: 'completed',
    createdAt: new Date().toISOString(),
  }

  disruptionJobs.set(jobId, job)

  return NextResponse.json({
    event: {
      id: jobId,
      type,
      description: getDisruptionDescription(type),
      affectedGuests,
      timestamp: new Date().toISOString(),
    },
    oldAssignments: Object.fromEntries(oldAssignments.entries()),
    newAssignments,
    guestsMoved,
    constraintsPreserved,
    explanations,
    version: job.version,
    jobId,
  })
}

function getDisruptionDescription(type: string): string {
  const descriptions: Record<string, string> = {
    cancellation: 'Family of six cancels',
    addition: 'Ten unexpected guests arrive',
    accessibility_change: 'A guest changes their accessibility requirement',
    table_unavailable: 'A table becomes unavailable',
    request: 'A family requests to sit together',
  }
  return descriptions[type] || 'Unknown disruption'
}

// GET /api/chaos/:jobId - Get chaos job status
export async function GET(
  request: Request,
  { params }: { params: { jobId: string } }
) => {
  const job = disruptionJobs.get(params.jobId)
  if (!job) {
    return NextResponse.json(
      { error: 'Chaos job not found' },
      { status: 404 }
    )
  }
  return NextResponse.json(job)
}

// POST /api/chaos/:jobId/approve - Approve new arrangement
export async function POST(
  request: Request,
  { params }: { params: { jobId: string } }
) => {
  const job = disruptionJobs.get(params.jobId)
  if (!job) {
    return NextResponse.json(
      { error: 'Chaos job not found' },
      { status: 404 }
    )
  }

  // Mark as approved and commit
  job.approved = true
  // In production, would save to DynamoDB and update seating version

  return NextResponse.json({
    success: true,
    message: 'New seating arrangement approved and committed',
    version: job.version,
  })
}

// POST /api/chaos/:jobId/reject - Reject new arrangement
export async function POST(
  request: Request,
  { params }: { params: { jobId: string } }
) => {
  const job = disruptionJobs.get(params.jobId)
  if (!job) {
    return NextResponse.json(
      { error: 'Chaos job not found' },
      { status: 404 }
    )
  }

  // Discard the proposed arrangement
  disruptionJobs.delete(params.jobId)

  return NextResponse.json({
    success: true,
    message: 'New seating arrangement rejected, previous arrangement retained',
  })
}

// POST /api/weddings/:weddingId/seating/rollback - Rollback seating changes
export async function POST(
  request: Request,
  { params }: { params: { weddingId: string } }
) => {
  const weddingId = params.weddingId

  // In production, would:
  // 1. Fetch previous seating version from DynamoDB
  // 2. Restore previous assignments
  // 3. Update version number
  // 4. Log audit entry

  // Mock rollback
  const previousAssignments = new Map() // Would fetch from DB

  return NextResponse.json({
    success: true,
    previousAssignments: Object.fromEntries(previousAssignments.entries()),
    newVersion: Math.floor(Math.random() * 100) + 1,
  })
}