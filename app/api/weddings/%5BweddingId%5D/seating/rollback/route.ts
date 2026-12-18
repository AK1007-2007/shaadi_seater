import { NextResponse } from 'next/router'

// In-memory storage - replace with DynamoDB
const seatingVersions = new Map()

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

  // Mock: find previous version
  let previousAssignments = new Map()
  let newVersion = 1

  // Look for previous versions
  for (const [key, version] of seatingVersions.entries()) {
    if (key === weddingId) {
      previousAssignments = version.previousAssignments || new Map()
      newVersion = version.newVersion || 1
      break
    }
  }

  // If no previous version found, create a minimal rollback
  if (previousAssignments.size === 0) {
    // Return current state as-is (no rollback possible)
    return NextResponse.json({
      success: false,
      error: 'No previous seating version found to rollback to',
    }, { status: 400 })
  }

  return NextResponse.json({
    success: true,
    previousAssignments: Object.fromEntries(previousAssignments.entries()),
    newVersion: newVersion + 1,
  })
}