import { NextResponse } from 'next/server'

// In-memory workflow state storage - replace with DynamoDB + Step Functions
const workflowExecutions = new Map()

// Helper to generate execution ID
function generateExecutionId() {
  return `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Workflow A: Initial Seating Optimization
export async function POST(
  request: Request,
  { params }: { params: { weddingId: string } }
) => {
  const body = await request.json()
  const { workflowId } = body // e.g., "workflow-a" or "workflow-b"

  const executionId = generateExecutionId()
  const weddingId = params.weddingId

  workflowExecutions.set(executionId, {
    id: executionId,
    weddingId,
    workflowId,
    status: 'starting',
    currentStep: 'starting',
    steps: [],
    startedAt: new Date().toISOString(),
    completedAt: null,
    results: null,
  })

  // Simulate workflow execution
  setTimeout(async () => {
    let result = null
    let error = null

    try {
      if (workflowId === 'workflow-a') {
        // Workflow A: Initial Seating Optimization
        result = await simulateInitialOptimization(weddingId)
      } else if (workflowId === 'workflow-b') {
        // Workflow B: Chaos Mode Re-Optimization
        result = await simulateChaosReOptimization(weddingId)
      } else {
        error = 'Unknown workflow ID'
      }
    } catch (e) {
      error = e instanceof Error ? e.message : 'Unknown error'
    }

    workflowExecutions.set(executionId, {
      id: executionId,
      weddingId,
      workflowId,
      status: error ? 'failed' : 'completed',
      currentStep: error ? 'error' : 'completed',
      steps: result?.steps || [],
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      results: result || error,
    })
  }, 2000) // Simulate 2-second workflow execution

  return NextResponse.json({
    executionId,
    workflowId,
    status: 'starting',
    message: 'Workflow execution started',
  })
}

// Simulate Workflow A: Initial Seating Optimization
async function simulateInitialOptimization(weddingId: string) {
  const steps = [
    'Validate wedding data',
    'Fetch guests from DynamoDB',
    'Fetch relationships from database',
    'Fetch venue configuration',
    'Validate hard constraints (capacity, separation, accessibility)',
    'Generate relationship graph using NetworkX',
    'Execute Google OR-Tools optimizer',
    'Calculate thermal comfort scores',
    'Validate final seating plan',
    'Save assignments in DynamoDB',
    'Update seating version number',
    'Return results to frontend',
  ]

  // Simulate each step
  for (let i = 0; i < steps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 200))
  }

  return {
    steps,
    assignments: { // Mock assignments
      guest1: 'table1',
      guest2: 'table1',
      guest3: 'table2',
    },
    socialHarmonyScore: 87,
    comfortScore: 92,
    accessibilityScore: 100,
    constraintsViolated: [],
    version: 1,
  }
}

// Simulate Workflow B: Chaos Mode Re-Optimization
async function simulateChaosReOptimization(weddingId: string) {
  const steps = [
    'Receive disruption event',
    'Fetch current seating version from DynamoDB',
    'Fetch updated guest and venue data',
    'Identify affected guests from disruption',
    'Run minimum-disruption optimization',
    'Validate all hard constraints',
    'Compare old and new arrangements',
    'Save proposed seating version',
    'Notify frontend via SNS',
    'Wait for organizer approval',
    'Commit or discard proposed arrangement',
  ]

  // Simulate each step
  for (let i = 0; i < steps.length; i++) {
    await new Promise(resolve => setTimeout(resolve, 200))
  }

  return {
    steps,
    oldAssignments: { guest1: 'table1', guest2: 'table1', guest3: 'table2' },
    newAssignments: { guest1: 'table2', guest2: 'table1', guest3: 'table3' },
    guestsMoved: 1,
    constraintsPreserved: 5,
    version: 2,
    explanation: 'Minimum disruption: only 1 guest moved to accommodate change',
  }
}

// GET /api/step-functions/executions/:executionId - Get execution status
export async function GET(
  request: Request,
  { params }: { params: { executionId: string } }
) => {
  const execution = workflowExecutions.get(params.executionId)
  if (!execution) {
    return NextResponse.json(
      { error: 'Workflow execution not found' },
      { status: 404 }
    )
  }
  return NextResponse.json(execution)
}