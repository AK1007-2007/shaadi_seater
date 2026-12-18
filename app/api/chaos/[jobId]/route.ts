import { NextResponse } from 'next/server'

// In-memory disruption job storage - replace with DynamoDB
const disruptionJobs = new Map()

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