import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// In-memory storage for demo - replace with DynamoDB
const guestsStorage = new Map()

// GET /api/weddings/:weddingId/guests - List guests for a wedding
export async function GET(
  request: Request,
  { params }: { params: { weddingId: string } }
) {
  const weddingGuests = Array.from(guestsStorage.values()).filter(
    (g) => g.weddingId === params.weddingId
  )
  return NextResponse.json(weddingGuests)
}

// POST /api/weddings/:weddingId/guests - Create a new guest
export async function POST(
  request: Request,
  { params }: { params: { weddingId: string } }
) {
  const body = await request.json()
  const guest = {
    id: uuidv4(),
    weddingId: params.weddingId,
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  guestsStorage.set(guest.id, guest)
  return NextResponse.json(guest, { status: 201 })
}