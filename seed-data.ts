/**
 * Shaadi Seating Solver - Demo Data Seed
 * 400 fictional wedding guests for the hackathon demonstration
 * 
 * Includes:
 * - Grandparents and elderly relatives
 * - Families with children
 * - Couples
 * - Friends
 * - VIP guests
 * - Guests with wheelchair requirements
 * - Guests with walking difficulties
 * - Guests with dietary preferences
 * - Two conflicting uncles
 * - Multiple family groups
 * - Different RSVP statuses
 */

import { generateGuestId, generateTableId, generateSeatId } from './lib/utils'

// ============================================================
// FAMILY GROUPS (approximately 15 families)
// ============================================================

const familyGroups = [
  // The Patel Family (multi-generational)
  {
    id: 'family-001',
    name: 'The Patel Family',
    head: 'mr-patel',
    members: [],
    size: 20,
    isNuclear: false,
  },
  // The Sharma Family
  {
    id: 'family-002',
    name: 'The Sharma Family',
    head: 'mr-sharma',
    members: [],
    size: 15,
    isNuclear: false,
  },
  // The Singh Family (nuclear)
  {
    id: 'family-003',
    name: 'The Singh Family',
    head: 'ms-singh',
    members: [],
    size: 8,
    isNuclear: true,
  },
  // The Kapoor Family
  {
    id: 'family-004',
    name: 'The Kapoor Family',
    head: 'ms-kapoor',
    members: [],
    size: 12,
    isNuclear: false,
  },
  // The Agarwal Family
  {
    id: 'family-005',
    name: 'The Agarwal Family',
    head: 'mr-agarwal',
    members: [],
    size: 10,
    isNuclear: true,
  },
  // The Mehta Family
  {
    id: 'family-006',
    name: 'The Mehta Family',
    head: 'ms-mehta',
    members: [],
    size: 18,
    isNuclear: false,
  },
  // The Roy Family
  {
    id: 'family-007',
    name: 'The Roy Family',
    head: 'mr-roy',
    members: [],
    size: 11,
    isNuclear: false,
  },
  // The Das Family
  {
    id: 'family-008',
    name: 'The Das Family',
    head: 'ms-das',
    members: [],
    size: 9,
    isNuclear: true,
  },
  // The Choudhury Family
  {
    id: 'family-009',
    name: 'The Choudhury Family',
    head: 'mr-choudhury',
    members: [],
    size: 14,
    isNuclear: false,
  },
  // The Bannerjee Family
  {
    id: 'family-010',
    name: 'The Bannerjee Family',
    head: 'ms-bannerjee',
    members: [],
    size: 7,
    isNuclear: true,
  },
  // The Iyer Family
  {
    id: 'family-011',
    name: 'The Iyer Family',
    head: 'ms-iyer',
    members: [],
    size: 6,
    isNuclear: true,
  },
  // The Malhotra Family
  {
    id: 'family-012',
    name: 'The Malhotra Family',
    head: 'mr-malhotra',
    members: [],
    size: 16,
    isNuclear: false,
  },
  // The Nair Family
  {
    id: 'family-013',
    name: 'The Nair Family',
    head: 'ms-nair',
    members: [],
    size: 5,
    isNuclear: true,
  },
  // The Desai Family
  {
    id: 'family-014',
    name: 'The Desai Family',
    head: 'mr-desai',
    members: [],
    size: 22,
    isNuclear: false,
  },
  // The Joshi Family
  {
    id: 'family-015',
    name: 'The Joshi Family',
    head: 'ms-joshi',
    members: [],
    size: 9,
    isNuclear: true,
  },
]

// ============================================================
// INDIVIDUAL GUESTS (approximately 350 guests)
// ============================================================

const firstNamesMale = [
  'Rahul', 'Vikram', 'Amit', 'Sanjay', 'Prakash', 'Deepak', 'Anil', 'Sunil',
  'Rajesh', 'Manoj', 'Karan', 'Nikhil', 'Vivek', 'Arjun', 'Abhishek', 'Manish',
  'Rohit', 'Tarun', 'Saurabh', 'Hardik', 'Keshav', 'Nitin', 'Gaurav', 'Ranbir',
  'Manav', 'Akash', 'Ronak', 'Harsh', 'Chirag', 'Jayesh', 'Siddharth',
]

const firstNamesFemale = [
  'Priya', 'Neha', 'Pooja', 'Sneha', 'Anjali', 'Sunita', 'Deepika', 'Richa',
  'Kavita', 'Payal', 'Isha', 'Kriti', 'Simran', 'Ritu', 'Meera', 'Rashmi',
  'Nidhi', 'Komal', 'Tina', 'Koyal', 'Rucha', 'Aisha', 'Fatima', 'Sarah',
  'Laura', 'Emma', 'Sophia', 'Maya', 'Leila', 'Yara', 'Irene',
]

const lastNames = [
  'Patel', 'Sharma', 'Singh', 'Kapoor', 'Agarwal', 'Mehta', 'Roy', 'Das',
  'Choudhury', 'Bannerjee', 'Iyer', 'Malhotra', 'Nair', 'Desai', 'Joshi',
  'Gupta', 'Verma', 'Reddy', 'Patel', 'Kumar', 'Singh', 'Ali', 'Hussain',
]

function randomElement(arr: string[]) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function randomBool() {
  return Math.random() > 0.5
}

// Generate family group members
function generateFamilyMembers(
  familyId: string,
  familySize: number,
  allGuests: any[]
): any[] {
  const members: any[] = []
  const isNuclear = randomBool()
  
  // Head of family
  const headGender = randomBool() ? 'male' : 'female'
  const headFirst = headGender ? randomElement(firstNamesMale) : randomElement(firstNamesFemale)
  const headLast = randomElement(lastNames)
  const head = {
    id: generateGuestId(),
    name: `${headFirst} ${headLast}`,
    familyGroup: familyId,
    rsvpStatus: randomBool() ? 'confirmed' : 'pending',
    accessibilityRequirements: {
      wheelchairAccessible: randomBool() && familySize > 12, // Larger families more likely to have accessibility needs
      mobilityAssistance: randomBool() ? 'none' : ['walker', 'cane', 'wheelchair'][randomInt(0, 3)],
      dietaryRestrictions: [],
      specialNeeds: [],
    },
    relationshipTags: ['family'],
    compatibilityScores: {},
    tableAssignment: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  members.push(head)
  allGuests.push(head)

  // Spouse (if not nuclear)
  if (!isNuclear && randomBool()) {
    const spouseGender = !headGender ? 'male' : 'female'
    const spouseFirst = spouseGender ? randomElement(firstNamesMale) : randomElement(firstNamesFemale)
    const spouseLast = headLast // Same last name
    const spouse = {
      id: generateGuestId(),
      name: `${spouseFirst} ${spouseLast}`,
      familyGroup: familyId,
      rsvpStatus: 'confirmed',
      accessibilityRequirements: {
        wheelchairAccessible: false,
        mobilityAssistance: 'none',
        dietaryRestrictions: [],
        specialNeeds: [],
      },
      relationshipTags: ['couple', 'family'],
      compatibilityScores: {},
      tableAssignment: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    members.push(spouse)
    allGuests.push(spouse)
  }

  // Children
  const numChildren = isNuclear ? randomInt(2, 4) : randomInt(3, 6)
  for (let i = 0; i < numChildren; i++) {
    const childGender = randomBool() ? 'male' : 'female'
    const childFirst = childGender ? randomElement(firstNamesMale) : randomElement(firstNamesFemale)
    const childLast = randomElement(lastNames)
    const child = {
      id: generateGuestId(),
      name: `${childFirst} ${childLast}`,
      familyGroup: familyId,
      rsvpStatus: 'confirmed',
      accessibilityRequirements: {
        wheelchairAccessible: false,
        mobilityAssistance: 'none',
        dietaryRestrictions: [],
        specialNeeds: [],
      },
      relationshipTags: ['family'],
      compatibilityScores: {},
      tableAssignment: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    members.push(child)
    allGuests.push(child)
  }

  // Elderly parents
  if (familySize > 10) {
    for (let i = 0; i < 2; i++) {
      const elderlyFirst = headGender 
        ? randomElement(firstNamesMale.filter(n => ['Shyam', 'Bihari', 'Krishna'].includes(n)))
        : randomElement(firstNamesFemale.filter(n => ['Savitri', 'Durga', 'Lakshmi'].includes(n)))
      const elderly = {
        id: generateGuestId(),
        name: `${elderlyFirst} ${headLast}`,
        familyGroup: familyId,
        rsvpStatus: 'confirmed',
        accessibilityRequirements: {
          wheelchairAccessible: true,
          mobilityAssistance: ['walker', 'cane'][randomInt(0, 1)],
          dietaryRestrictions: ['low-sodium', 'diabetic-friendly'],
          specialNeeds: ['assisted seating'],
        },
        relationshipTags: ['family', 'elderly'],
        compatibilityScores: {},
        tableAssignment: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      members.push(elderly)
      allGuests.push(elderly)
    }
  }

  return members
}

// Generate all guests
const allGuests: any[] = []
const allRelationships: any[] = []

// 1. Generate family groups with members
let totalGuests = 0
familyGroups.forEach((family, fi) => {
  const familySize = family.size
  const members = generateFamilyMembers(family.id, familySize, allGuests)
  family.members = members.map(m => m.id)
  totalGuests += members.length
  
  // Add compatibility scores within family
  members.forEach((member: any) => {
    member.compatibilityScores = {}
    members.forEach((other: any) => {
      if (member.id !== other.id) {
        member.compatibilityScores[other.id] = 85 // Family members are highly compatible
      }
    })
  })
})

// 2. Generate couples (20 couples = 40 guests)
const couples: any[] = []
for (let i = 0; i < 20; i++) {
  const maleFirst = randomElement(firstNamesMale)
  const maleLast = randomElement(lastNames)
  const femaleFirst = randomElement(firstNamesFemale)
  const femaleLast = randomElement(lastNames)

  const husband = {
    id: generateGuestId(),
    name: `${maleFirst} ${maleLast}`,
    familyGroup: `couple-${i}`,
    rsvpStatus: 'confirmed',
    accessibilityRequirements: {
      wheelchairAccessible: false,
      mobilityAssistance: 'none',
      dietaryRestrictions: [],
      specialNeeds: [],
    },
    relationshipTags: ['couple'],
    compatibilityScores: {},
    tableAssignment: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const wife = {
    id: generateGuestId(),
    name: `${femaleFirst} ${femaleLast}`,
    familyGroup: `couple-${i}`,
    rsvpStatus: 'confirmed',
    accessibilityRequirements: {
      wheelchairAccessible: false,
      mobilityAssistance: 'none',
      dietaryRestrictions: [],
      specialNeeds: [],
    },
    relationshipTags: ['couple'],
    compatibilityScores,
    tableAssignment: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  // Set mutual compatibility scores
  husband.compatibilityScores[wife.id] = 95
  wife.compatibilityScores[husband.id] = 95

  couples.push(husband, wife)
  allGuests.push(husband, wife)
  totalGuests += 2
}

// 3. Generate individual guests (remaining to reach ~400)
const individualCount = 400 - totalGuests

// Elderly guests (special handling for thermal comfort)
const elderlyGuestIds: string[] = []
for (let i = 0; i < individualCount; i++) {
  const isElderly = i < individualCount * 0.15 // 15% elderly
  const isWheelchair = i < individualCount * 0.08 // 8% wheelchair users
  isWalkingDifficulty = i < individualCount * 0.12 // 12% walking difficulties
  
  const gender = randomBool() ? 'male' : 'female'
  const first = gender ? randomElement(firstNamesMale) : randomElement(firstNamesFemale)
  const last = randomElement(lastNames)
  
  const guest = {
    id: generateGuestId(),
    name: `${first} ${last}`,
    familyGroup: isElderly ? 'elderly-individual' : `individual-${i}`,
    rsvpStatus: i < individualCount * 0.85 ? 'confirmed' : 'pending', // 85% confirmed
    accessibilityRequirements: {
      wheelchairAccessible: isWheelchair,
      mobilityAssistance: isWheelchair ? 'wheelchair' : isWalkingDifficulty ? 'walker' : 'none',
      dietaryRestrictions: isElderly ? ['low-sodium', 'diabetic-friendly'] : [],
      specialNeeds: isWheelchair || isWalkingDifficulty ? ['assisted seating'] : [],
    },
    relationshipTags: isElderly ? ['elderly', 'individual'] : ['individual'],
    compatibilityScores: {},
    tableAssignment: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  if (isElderly) elderlyGuestIds.push(guest.id)
  allGuests.push(guest)
  totalGuests++
}

// 4. Add guests with dietary preferences
const dietaryPreferences = ['none', 'vegetarian', 'vegan', 'gluten-free', 'kosher', 'halal', 'dairy-free', 'nut-allergy']
for (let i = 0; i < allGuests.length; i++) {
  const guest = allGuests[i]
  if (Math.random() > 0.6) {
    guest.accessibilityRequirements.dietaryRestrictions.push(dietaryPreferences[randomInt(0, dietaryPreferences.length - 1)])
  }
  if (Math.random() > 0.7) {
    guest.accessibilityRequirements.specialNeeds.push(`Request: ${dietaryPreferences[randomInt(0, dietaryPreferences.length - 1)]} accommodation`)
  }
}

// ============================================================
// CONFLICTING RELATIONSHIPS (Two Uncles who MUST NOT sit together)
// ============================================================

const uncleA = {
  id: generateGuestId(),
  name: 'Uncle Rajesh',
  familyGroup: 'extended-family',
  rsvpStatus: 'confirmed',
  accessibilityRequirements: {
    wheelchairAccessible: false,
    mobilityAssistance: 'none',
    dietaryRestrictions: [],
    specialNeeds: [],
  },
  relationshipTags: ['family', 'conflict'],
  compatibilityScores: {},
  tableAssignment: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString,
}

const uncleB = {
  id: generateGuestId(),
  name: 'Uncle Vikram',
  familyGroup: 'extended-family',
  rsvpStatus: 'confirmed',
  accessibilityRequirements: {
    wheelchairAccessible: false,
    mobilityAssistance: 'none',
    dietaryRestrictions: [],
    specialNeeds: [],
  },
  relationshipTags: ['family', 'conflict'],
  compatibilityScores,
  tableAssignment: null,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString,
}

// Set the conflict relationship
uncleA.compatibilityScores[uncleB.id] = 0 // Zero compatibility
uncleB.compatibilityScores[uncleA.id] = 0 // Zero compatibility

// Add explicit negative relationship
const conflictRelationship = {
  id: 'rel-conflict-001',
  weddingId: 'winter-hack-2026',
  guestId1: uncleA.id,
  guestId2: uncleB.id,
  type: 'must_not_sit_together',
  weight: 100, // Hard constraint weight
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString,
}

// Add to guests and relationships
allGuests.push(uncleA, uncleB)
allRelationships.push(conflictRelationship)

// ============================================================
// RELATIONSHIPS BETWEEN GUESTS
// ============================================================

// Add family relationships within families
allGuests.forEach((guest) => {
  if (guest.familyGroup && guest.familyGroup.startsWith('family-')) {
    // Add positive relationships with other family members
    const familyMembers = allGuests.filter(g => g.familyGroup === guest.familyGroup)
    familyMembers.forEach((other) => {
      if (other.id !== guest.id && !guest.compatibilityScores[other.id]) {
        guest.compatibilityScores[other.id] = 75 + randomInt(0, 20)
      }
      if (!other.compatibilityScores[guest.id]) {
        other.compatibilityScores[guest.id] = 75 + randomInt(0, 20)
      }
    })
  }
}

// Add couple relationships
couples.forEach((couple: any) => {
  allGuests.forEach((guest) => {
    if (guest.relationshipTags.includes('couple')) {
      couple.compatibilityScores[guest.id] = 95
      guest.compatibilityScores[couple.id] = 95
    }
  })
}

// Add friendship relationships (random)
const friendshipPairs: [string, string][] = []
for (let i = 0; i < allGuests.length; i++) {
  for (let j = i + 1; j < allGuests.length; j++) {
    if (Math.random() > 0.7) {
      friendshipPairs.push([allGuests[i].id, allGuests[j].id])
    }
  }
}

// Add friendship relationships
friendshipPairs.slice(0, 80).forEach(([id1, id2]) => {
  const guest1 = allGuests.find(g => g.id === id1)
  const guest2 = allGuests.find(g => g.id === id2)
  if (guest1 && guest2) {
    guest1.relationshipTags.push('friends')
    guest2.relationshipTags.push('friends')
    guest1.compatibilityScores[id2] = 60 + randomInt(0, 30)
    guest2.compatibilityScores[id1] = 60 + randomInt(0, 30)
  }
}

// ============================================================
// GENERATE RELATIONSHIP EDGES
// ============================================================

// Add must_sit_together relationships (siblings, close family)
allGuests.forEach((guest) => {
  if (guest.familyGroup && guest.familyGroup.startsWith('family-')) {
    const familyMembers = allGuests.filter(g => g.familyGroup === guest.familyGroup)
    // Add must_sit_together for siblings (younger members with each other)
    const siblings = familyMembers.filter(g => g.name.includes(' ') && !g.name.includes('Patel') && !g.name.includes('Sharma'))
    if (siblings.length > 1) {
      for (let i = 0; i < siblings.length; i++) {
        for (let j = i + 1; j < siblings.length; j++) {
          const rel = {
            id: `rel-sit-together-${i}-${j}`,
            weddingId: 'winter-hack-2026',
            guestId1: siblings[i].id,
            guestId2: siblings[j].id,
            type: 'must_sit_together',
            weight: 90,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString,
          }
          allRelationships.push(rel)
          
          // Set compatibility scores
          if (!siblings[i].compatibilityScores[siblings[j].id]) {
            siblings[i].compatibilityScores[siblings[j].id] = 90
          }
          if (!siblings[j].compatibilityScores[siblings[i].id]) {
            siblings[j].compatibilityScores[siblings[i].id] = 90
          }
        }
      }
    }
  }
}

// ============================================================
// VENUE DATA (40 tables, winter wedding hall)
// ============================================================

const venueTables: any[] = []
const tableCapacityPerRow = 8
const rows = 5
const totalTablesNeeded = 40

for (let i = 0; i < totalTablesNeeded; i++) {
  const tableShape = i % 4 === 0 ? 'round' : (i % 4 === 1 ? 'round' : (i % 4 === 2 ? 'rectangular' : 'round'))
  const capacity = tableShape === 'rectangular' ? randomInt(8, 12) : randomInt(6, 10)
  
  venueTables.push({
    id: `tbl-${i + 1}`,
    name: `Table ${i + 1}`,
    capacity,
    shape: tableShape,
    x: (i % 5) * 15 - 30, // 5 columns
    y: Math.floor(i / 5) * 12 - 12, // 8 rows
    z: 0,
    rotation: 0,
  })
}

// ============================================================
// WARM ZONES (for elderly and accessibility)
// ============================================================

const warmZones: any[] = [
  {
    id: 'warm-001',
    name: 'Grandparents\' Section',
    x: -20,
    y: 0,
    z: -15,
    radius: 8,
    temperature: 24, // Celsius - warmest
    priority: 'elderly',
  },
  {
    id: 'warm-002',
    name: 'Accessible Warm Zone',
    x: 20,
    y: 0,
    z: -15,
    radius: 8,
    temperature: 26, // Celsius
    priority: 'accessible',
  },
  {
    id: 'warm-003',
    name 'Family Zone',
    x: 0,
    y: 0,
    z: -20,
    radius: 10,
    temperature: 22,
    priority: 'general',
  },
]

// ============================================================
// COLD ZONES (windows, doors, drafts)
// ============================================================

const coldZones: any[] = [
  {
    id: 'cold-001',
    name: 'Window Draft Zone',
    x: -35,
    y: 0,
    z: 0,
    radius: 6,
    temperature: 15, // Celsius - cold
    reason: 'window',
  },
  {
    id: 'cold-002',
    name: 'Door Draft Zone',
    x: 35,
    y: 0,
    z: 0,
    radius: 6,
    temperature: 16,
    reason: 'door',
  },
  {
    id: 'cold-003',
    name: 'Entrance Draft',
    x: 0,
    y: 0,
    z: 25,
    radius: 5,
    temperature: 14,
    reason: 'entrance',
  },
]

// ============================================================
// HEATERS
// ============================================================

const heaters: any[] = []
for (let i = 0; i < 12; i++) {
  heaters.push({
    id: `heater-${i + 1}`,
    x: (i % 4) * 15 - 20,
    y: 0,
    z: (Math.floor(i / 4)) * 10 - 20,
    output: randomInt(800, 1500), // BTU
    status: 'on',
  })
}

// ============================================================
// EXPORT SEED DATA
// ============================================================

export const seedData = {
  weddingId: 'winter-hack-2026',
  totalGuests: allGuests.length,
  familyGroups,
  allGuests,
  allRelationships,
  venueTables,
  warmZones,
  coldZones,
  heaters,
  
  // Demo demo data metadata
  metadata: {
    generated: new Date().toISOString(),
    generator: 'Shaadi Seating Solver Seed Script',
    description: '400 fictional wedding guests for hackathon demonstration',
  },
  
  // Quick access functions
  getElderlyGuests: () => allGuests.filter(g => g.accessibilityRequirements.wheelchairAccessible || 
    g.accessibilityRequirements.mobilityAssistance !== 'none'),
  getWheelchairGuests: () => allGuests.filter(g => g.accessibilityRequirements.wheelchairAccessible),
  getWalkingDifficultyGuests: () => allGuests.filter(g => g.accessibilityRequirements.mobilityAssistance === 'walker'),
  getConfirmedRsvps: () => allGuests.filter(g => g.rsvpStatus === 'confirmed'),
  getPendingRsvps: () => allGuests.filter(g => g.rsvpStatus === 'pending'),
  getConflictGuests: () => allGuests.filter(g => g.relationshipTags.includes('conflict')),
}

// Export individual items for convenience
export { allGuests, allRelationships, venueTables, warmZones, coldZones, heaters, familyGroups, couples, seedData }