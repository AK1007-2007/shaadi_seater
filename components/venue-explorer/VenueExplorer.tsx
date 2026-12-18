import { useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useToast } from '@/components/ui/use-toast'
import * as THREE from 'three'

export default function VenueExplorer({
  assignments = {},
  guests = [],
  tables = [],
  warmZones = [],
  coldZones = [],
  heaters = [],
}: {
  assignments?: Record<string, string>
  guests?: any[]
  tables?: any[]
  warmZones?: any[]
  coldZones?: any[]
  heaters?: any[]
}) {
  const [selectedGuest, setSelectedGuest] = useState<string | null>(null)
  const [showHeatmap, setShowHeatmap] = useState(false)
  const { session } = useAuth()

  return (
    <Canvas
      camera={{ position: [0, 10, 15], fov: 60 }}
      style={{ width: '100%', height: '100%' }}
    >
      <OrbitControls
        enableDamping={true}
        dampingFactor=0.05
        enablePan={true}
        enableZoom={true}
      />
      
      {/* Ground plane */}
      <mesh>
        <planeGeometry args={[100, 100, 50, 50]} />
        <meshStandardMaterial 
          color="#1a1a24" 
          opacity="0.5" 
          transparent 
        />
      </mesh>
      
      {/* Winter wedding hall structure */}
      <group>
        {/* Walls */}
        <mesh>
          <boxGeometry width={80} height={3} depth={40} />
          <meshStandardMaterial 
            color="#2c3e50" 
            opacity="0.8" 
            transparent 
          />
          <position x={0} y={1.5} z={0} />
        </mesh>
        
        {/* Ceiling */}
        <mesh>
          <boxGeometry width={80} height={3} depth={40} />
          <meshStandardMaterial color="#0d1b2a" />
          <position x={0} y={6} z={0} />
          <rotation x={1.5708} />
        </mesh>
        
        {/* Dining tables (round) */}
        {tables.map((table, tblIndex) => (
          <mesh key={table.id} receiveShadow castShadow>
            <torusGeometry 
              radius={table.capacity > 8 ? 4 : 3} 
              tube={0.4} 
              tubularSegments={32} 
            />
            <meshStandardMaterial 
              color="#d4a853" 
              metalness={0.3}
              roughness={0.6}
            />
            <position 
              x={table.x || (tblIndex % 4) * 12 - 24} 
              y={1.5} 
              z={table.z || (Math.floor(tblIndex / 4)) * 10 - 20} 
            />
            <rotation z={table.rotation || 0} />
          </mesh>
        ))}
        
        {/* Tables (rectangular) */}
        {/* Note: Using torus for round tables; rectangular would use boxGeometry */}
        
        {/* Chairs around tables */}
        {/* Would be positioned around each table in a real implementation */}
        
        {/* Heaters */}
        {heaters.map((heater, idx) => (
          <mesh key={heater.id} receiveShadow castShadow>
            <sphereGeometry args={[0.5, 16, 16]} />
            <meshStandardMaterial color="#ff6b35" emissive="#ff6b35" emissiveIntensity={0.5} />
            <position x={heater.x || idx * 5} y={2} z={heater.z || 0} />
          </mesh>
        ))}
        
        {/* Windows */}
        {coldZones.map((zone, idx) => (
          <mesh key={zone.id} receiveShadow>
            <boxGeometry args=[zone.radius * 2, 2, zone.radius * 2] />
            <meshStandardMaterial color="#4a90e2" opacity="0.4" transparent />
            <position x={zone.x} y={1} z={zone.z} />
          </mesh>
        ))}
        
        {/* Doors */}
        {/* Would be styled differently from windows */}
        
        {/* Warm zones */}
        {warmZones.map((zone, idx) => (
          <mesh key={zone.id} receiveShadow>
            <sphereGeometry args=[zone.radius, 32, 32] />
            <meshStandardMaterial 
              color="#ff6b35" 
              opacity="0.1" 
              transparent 
              wireframe 
            />
            <position x={zone.x} y={0.5} z={zone.z} />
          </mesh>
        ))}
      </group>
      
      {/* Guest markers - show assigned guests on tables */}
      {guests.map((guest) => {
        const tableId = assignments[guest.id]
        if (!tableId) return null
        
        const table = tables.find((t: any) => t.id === tableId)
        if (!table) return null
        
        const tablePos = table.position || { x: 0, y: 0, z: 0 }
        
        return (
          <group key={guest.id} position={[tablePos.x, 2, tablePos.z]}>
            <mesh>
              <torusGeometry args={[0.3, 0.1, 16]} />
              <meshStandardMaterial 
                color={guest.accessibilityRequirements?.wheelchairAccessible ? '#e74c3c' : '#27ae60'}
                emissive={guest.accessibilityRequirements?.wheelchairAccessible ? '#e74c3c' : '#27ae60'}
                emissiveIntensity={0.3}
              />
              <position y={0.8} />
            </mesh>
            
            {/* Guest label */}
            <group position={[0, 1.5, 0]}>
              <ambientLight intensity={0.5} />
              <spotLight position={[0, 0.5, 0]} angle={0.5} penumbra={0.5} />
              <div 
                style={{
                  position: 'absolute',
                  bottom: 30,
                  color: 'white',
                  fontSize: '10px',
                  textAlign: 'center',
                  width: '60px',
                  pointerEvents: 'none',
                }}
              >
                {guest.name.split(' ')[0]}
              </div>
            </group>
          </group>
        )
      })}
      
      {/* Heatmap overlay */}
      {showHeatmap && (
        <ambientLight intensity={0.5} />
        <group>
          {warmZones.map((zone, idx) => (
            <mesh key={zone.id} opacity={0.05}>
              <sphereGeometry args=[zone.radius, 32, 32] />
              <meshStandardMaterial color="#ff6b35" />
              <position x={zone.x} y={0} z={zone.z} />
            </mesh>
          ))}
          {coldZones.map((zone, idx) => (
            <mesh key={zone.id} opacity={0.05}>
              <sphereGeometry args=[zone.radius, 32, 32] />
              <meshStandardMaterial color="#4a90e2" />
              <position x={zone.x} y={0} z={zone.z} />
            </mesh>
          ))}
        </group>
      )}
      
      {/* Click interaction info */}
      {selectedGuest && (
        <div style={{
          position: 'absolute',
          bottom: 20,
          left: 20,
          background: 'var(--card)',
          border: '1px solid var(--border)',
          padding: '12px',
          borderRadius: '8px',
          color: 'var(--foreground)',
          maxWidth: '200px',
          zIndex: '100',
        }}>
          <div fontWeight={600}>{selectedGuest}</div>
          <div className="text-muted small">Click table to change assignment</div>
        </div>
      )}
    </Canvas>
  )
}