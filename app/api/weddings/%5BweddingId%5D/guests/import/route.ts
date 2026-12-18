import { NextResponse } from 'next/router'
import formidable from 'formidable'
import fs from 'fs'
import path from 'path'

// In-memory storage for demo - replace with DynamoDB + S3
const guestsStorage = new Map()

// POST /api/weddings/:weddingId/guests/import - Import guests from CSV
export async function POST(
  request: Request,
  { params }: { params: { weddingId: string } }
) => {
  const body = await request.text()
  const lines = body.split('\n').filter(line => line.trim())
  
  const imported = []
  // Skip header row, parse CSV
  for (let i = 1; i < lines.length; i++) {
    const columns = parseCSVLine(lines[i])
    if (columns.length >= 4) {
      const guest = {
        id: uuidv4(),
        weddingId: params.weddingId,
        name: columns[0] || `Guest ${i}`,
        familyGroup: columns[1] || 'Individual',
        rsvpStatus: columns[2] || 'pending',
        tableAssignment: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      guestsStorage.set(guest.id, guest)
      imported.push(guest)
    }
  }
  
  return NextResponse.json({
    success: true,
    importedCount: imported.length,
    message: `Successfully imported ${imported.length} guests`,
  })
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  result.push(current.trim())
  return result
}

function uuidv4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : r & 0x3 | 0x8
    return v.toString(16)
  })
}