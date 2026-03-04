import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Box } from '@react-three/drei'

// Simple Roblox-style character made from boxes
const RobloxAvatar = () => {
  const groupRef = useRef()
  
  // Slow rotation animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3
    }
  })

  return (
    <group ref={groupRef} position={[0, -1, 0]}>
      {/* Head */}
      <Box args={[0.8, 0.8, 0.8]} position={[0, 2.4, 0]}>
        <meshStandardMaterial color="#FFC000" />
      </Box>
      
      {/* Torso */}
      <Box args={[1.2, 1.2, 0.6]} position={[0, 1.2, 0]}>
        <meshStandardMaterial color="#0066CC" />
      </Box>
      
      {/* Left Arm */}
      <Box args={[0.4, 1, 0.4]} position={[-0.8, 1.3, 0]}>
        <meshStandardMaterial color="#FFC000" />
      </Box>
      
      {/* Right Arm */}
      <Box args={[0.4, 1, 0.4]} position={[0.8, 1.3, 0]}>
        <meshStandardMaterial color="#FFC000" />
      </Box>
      
      {/* Left Leg */}
      <Box args={[0.5, 1.2, 0.5]} position={[-0.35, 0, 0]}>
        <meshStandardMaterial color="#006633" />
      </Box>
      
      {/* Right Leg */}
      <Box args={[0.5, 1.2, 0.5]} position={[0.35, 0, 0]}>
        <meshStandardMaterial color="#006633" />
      </Box>
    </group>
  )
}

const RobloxCharacter = () => {
  return (
    <div className="w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 2, 5]} />
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 2}
        />
        
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, 3, -5]} intensity={0.5} />
        
        {/* Character */}
        <RobloxAvatar />
        
        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      </Canvas>
    </div>
  )
}

export default RobloxCharacter
