import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line, Sphere, Box, Torus, Instance, Instances } from '@react-three/drei';

function AIPhase() {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.2;
    group.current.position.y = Math.cos(clock.getElapsedTime() * 0.3) * 0.3 - 4; // base y is -4
  });

  return (
    <group ref={group} position={[0, -4, -7]}>
      {/* Floating abstract screens/planes for AI/Video */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-1.5, 0.5, 0]} rotation={[0, 0.2, 0]}>
          <planeGeometry args={[2, 1.2]} />
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.5} wireframe />
        </mesh>
        <mesh position={[1.5, -0.5, 1]} rotation={[0, -0.3, 0]}>
          <planeGeometry args={[1.5, 2]} />
          <meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={0.2} transparent opacity={0.6} />
        </mesh>
      </Float>
    </group>
  );
}

function DevPhase() {
  const group = useRef();
  useFrame(({ clock }) => {
    group.current.rotation.x = clock.getElapsedTime() * 0.1;
    group.current.rotation.z = clock.getElapsedTime() * 0.1;
  });

  return (
    <group ref={group} position={[3, -6, -12]}>
      {/* Code structure / matrix feeling */}
      <Box args={[3, 3, 3]}>
        <meshStandardMaterial color="#10b981" wireframe emissive="#10b981" emissiveIntensity={0.8} />
      </Box>
      <Box args={[1.5, 1.5, 1.5]}>
        <meshStandardMaterial color="#34d399" wireframe />
      </Box>
    </group>
  );
}

export default function Phases() {
  return (
    <group>
      {/* Intro Phase: Subtle Wireframe Core */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0, 0, 8]}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>

      {/* Sales Phase: Grounding / Communication */}
      <group position={[2, 0, 3]}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <mesh position={[-1, 1, 0]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#f43f5e" roughness={0.4} metalness={0.6} />
          </mesh>
        </Float>
        <Float speed={1.5} rotationIntensity={1} floatIntensity={1.5}>
          <mesh position={[1, -1, 0.5]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color="#fb923c" wireframe emissive="#fb923c" emissiveIntensity={0.2} />
          </mesh>
        </Float>
      </group>

      {/* Marketing Phase: Abstract flow/graph */}
      <group position={[-2, -2, -2]}>
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
          <Torus args={[1.5, 0.2, 16, 50]} rotation={[Math.PI / 4, 0, 0]}>
            <meshStandardMaterial color="#3b82f6" roughness={0.2} metalness={0.8} />
          </Torus>
          <Torus args={[1, 0.1, 16, 50]} rotation={[-Math.PI / 4, 0, 0]}>
            <meshStandardMaterial color="#60a5fa" roughness={0.1} metalness={0.9} wireframe />
          </Torus>
        </Float>
      </group>

      {/* AI & Video Phase */}
      <AIPhase />

      {/* Developer Transition Phase */}
      <DevPhase />

      {/* Identity Phase: Minimalist Dark Core */}
      <group position={[0, -8, -17]}>
        <Sphere args={[2, 64, 64]}>
          <meshStandardMaterial color="#18181b" roughness={0.1} metalness={0.9} />
        </Sphere>
        {/* Subtle aura */}
        <Sphere args={[2.2, 32, 32]}>
          <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.05} />
        </Sphere>
      </group>
    </group>
  );
}
