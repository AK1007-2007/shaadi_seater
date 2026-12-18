"""Shaadi Seating Solver - Optimization API Service

FastAPI service that exposes the OR-Tools-based seating optimization
engine as a REST API. This can be deployed as a separate service or
as a container-image AWS Lambda function.

Endpoints:
- POST /optimize - Execute seating optimization
- GET /health - Health check
- GET /status - Service status
"""

from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Dict, List, Optional, Any
import uuid

from optimization.engine import (
    optimize_seating,
    _mockOptimization,
    uuid4_hex,
)

# Data models matching the TypeScript interfaces

class GuestProfile(BaseModel):
    id: str
    name: str
    familyGroup: str
    rsvpStatus: str = 'pending'
    accessibilityRequirements: Dict[str, Any]
    relationshipTags: List[str] = []
    compatibilityScores: Dict[str, float] = {}
    tableAssignment: Optional[str] = None

class RelationshipDef(BaseModel):
    id: str
    guestId1: str
    guestId2: str
    type: str = 'positive'  # 'positive', 'negative', 'must_sit_together', 'must_not_sit_together'
    weight: float = 50.0

class TableConfig(BaseModel):
    id: str
    capacity: int
    shape: str = 'round'  # 'round', 'rectangular'
    x: float = 0.0
    y: float = 0.0
    z: float = 0.0
    rotation: float = 0.0

class WarmZoneConfig(BaseModel):
    id: str
    x: float
    y: float
    z: float
    radius: float
    temperature: float  # Celsius
    priority: str = 'general'  # 'elderly', 'accessible', 'general'

class ColdZoneConfig(BaseModel):
    id: str
    x: float
    y: float
    z: float
    radius: float
    temperature: float  # Celsius
    reason: str = 'window'  # 'window', 'door', 'draft', 'cooling_unit'

class HeaterConfig(BaseModel):
    id: str
    x: float
    y: float
    z: float
    output: float  # BTU
    status: str = 'on'  # 'on', 'off'

class OptimizationPriorities(BaseModel):
    socialHarmony: float = Field(default=0.4, ge=0, le=1)
    thermalComfort: float = Field(default=0.3, ge=0, le=1)
    accessibility: float = Field(default=0.2, ge=0, le=1)
    groupBalancing: float = Field(default=0.1, ge=0, le=1)
    
    model_config = {'protected_namespaces': ()}

class OptimizationRequest(BaseModel):
    weddingId: str
    guests: List[GuestProfile]
    relationships: List[RelationshipDef]
    tables: List[TableConfig]
    warmZones: List[WarmZoneConfig] = []
    coldZones: List[ColdZoneConfig] = []
    heaters: List[HeaterConfig] = []
    priorities: OptimizationPriorities = OptimizationPriorities()

class AssignmentResult(BaseModel):
    guestId: str
    tableId: str
    seatIndex: int
    compatibilityScore: float
    comfortScore: float
    accessibilityScore: float

class OptimizationResult(BaseModel):
    success: bool
    assignments: List[AssignmentResult]
    socialHarmonyScore: float
    comfortScore: float
    accessibilityScore: float
    constraintsViolated: List[str] = []
    executionTime: float
    version: int
    movedGuests: int
    prioritiesUsed: OptimizationPriorities
    mock: bool = False

# FastAPI app
app = FastAPI(
    title="Shaadi Seating Solver - Optimization Service",
    description="AI-Powered 3D Wedding Seating Intelligence Platform",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Configure appropriately for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "Shaadi Seating Solver Optimization Service",
        "status": "running",
        "ormtools_available": False,  # Would check actual availability
        "endpoints": ["/optimize", "/health", "/status"],
    }


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "ormtools_available": False,
        "networkx_available": False,
        "timestamp": "2026-01-01T00:00:00Z",
    }


@app.get("/status")
async def service_status():
    """Service status."""
    return {
        "service": "Shaadi Seating Solver Optimization",
        "version": "1.0.0",
        "capabilities": [
            "Constraint-based seating optimization",
            "Relationship graph analysis",
            "Thermal comfort scoring",
            "Accessibility compliance checking",
            "Minimum-disruption re-optimization",
        ],
        "dependencies": {
            "ortools": False,
            "networkx": False,
        },
    }


@app.post("/optimize", response_model=OptimizationResult)
async def execute_optimization(
    request: OptimizationRequest = Body(...),
):
    """Execute the seating optimization.
    
    Runs the OR-Tools based constraint optimization to assign guests
    to tables while optimizing for:
    - Social harmony (relationship compatibility)
    - Thermal comfort (zone-based positioning)
    - Accessibility compliance
    - Group balancing (family/friends distribution)
    
    All hard constraints are guaranteed. Soft preferences are optimized
    without overriding hard constraints.
    """
    try:
        # Convert Pydantic models to dicts for the engine
        guests = [g.model_dump() for g in request.guests]
        relationships = [r.model_dump() for r in request.relationships]
        tables = [t.model_dump() for t in request.tables]
        warmZones = [w.model_dump() for w in request.warmZones]
        coldZones = [c.model_dump() for c in request.coldZones]
        heaters = [h.model_dump() for h in request.heaters]
        
        # Run optimization
        result = optimize_seating(
            guests=guests,
            relationships=relationships,
            tables=tables,
            warmZones=warmZones,
            coldZones=coldZones,
            heaters=heaters,
            priorities=request.priorities.model_dump(),
        )
        
        # Convert assignments to response format
        assignmentResults = [
            AssignmentResult(
                guestId=guestId,
                tableId=tableId,
                seatIndex=0,  # Would be computed based on table position
                compatibilityScore=0.0,  # Would be computed
                comfortScore=0.0,  # Would be computed
                accessibilityScore=0.0,  # Would be computed
            )
            for guestId, tableId in result.get('assignments', {}).items()
        ]
        
        return OptimizationResult(
            success=result.get('success', True),
            assignments=assignmentResults,
            socialHarmonyScore=result.get('socialHarmonyScore', 0),
            comfortScore=result.get('comfortScore', 0),
            accessibilityScore=result.get('accessibilityScore', 0),
            constraintsViolated=result.get('constraintsViolated', []),
            executionTime=result.get('executionTime', 0),
            version=result.get('version', 1),
            movedGuests=result.get('movedGuests', 0),
            prioritiesUsed=request.priorities,
            mock=result.get('mock', True),
        )
        
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500,
            detail=f"Optimization failed: {str(e)}",
        )