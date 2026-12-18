import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// In-memory storage for demo - replace with DynamoDB
const guestsStorage = new Map()

// GET /api/guests/:guestId - Get a single guest
export async function GET(
  request: Request,
  { params }: { params: { guestId: string } }
) {
  const guest = guestsStorage.get(params.guestId)
  if (!guest) {
    return NextResponse.json(
      { error: 'Guest not found' },
      { status: 404 }
    )
  }
  return NextResponse.json(guest)
}

// PUT /api/guests/:guestId - Update a guest
export async function PUT(
  request: Request,
  { params }: { params: { guestId: string } }
) => {
  const body = await request.json()
  const existing = guestsStorage.get(params.guestId)
  if (!existing) {
    return NextResponse.json(
      { error: 'Guest not found' },
      { status: 404 }
    )
  }
  const updated = {
    ...existing,
    ...body,
    updatedAt: new Date().toISOString(),
  }
  guestsStorage.set(params.guestId, updated)
  return NextResponse.json(updated)
}

// DELETE /api/guests/:guestId - Delete a guest
export async function DELETE(
  request: Request,
  { params }: { params: { guestId: string } }
) => {
  const deleted = guestsStorage.delete(params.guestId)
  if (!deleted) {
    return NextResponse.json(
      { error: 'Guest not found' },
      { status: 404 }
    )
  }
  return NextResponse.json({ success: true })
}