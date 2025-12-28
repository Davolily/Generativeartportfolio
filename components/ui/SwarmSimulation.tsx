"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

interface SwarmProps {
    count?: number;
    mouse: React.MutableRefObject<number[]>;
}

function Swarm({ count = 1000, mouse }: SwarmProps) {
    const mesh = useRef<THREE.InstancedMesh>(null);
    const light = useRef<THREE.PointLight>(null);

    const dummy = useMemo(() => new THREE.Object3D(), []);

    // Initial random positions and velocities
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const x = Math.random() * 100 - 50;
            const y = Math.random() * 100 - 50;
            const z = Math.random() * 100 - 50;
            const mx = 0;
            const my = 0;
            temp.push({ t, factor, speed, x, y, z, mx, my });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;

        // Mouse interaction target
        const targetX = (mouse.current[0] * state.viewport.width) / 2;
        const targetY = (mouse.current[1] * state.viewport.height) / 2;

        particles.forEach((particle, i) => {
            let { t, factor, speed, x, y, z } = particle;

            // Update time
            t = particle.t += speed / 2;

            // Fluid-like movement with noise
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);

            // Mouse attraction
            const dx = targetX - particle.x;
            const dy = targetY - particle.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Move towards mouse if close, else float
            if (dist < 20) {
                particle.x += dx * 0.02;
                particle.y += dy * 0.02;
            }

            // Update positions based on parametric equations + slight noise
            particle.x += Math.cos(t / 10) * 0.1;
            particle.y += Math.sin(t / 10) * 0.1;
            particle.z += Math.sin(t / 20) * 0.1;

            // Reset if too far
            if (Math.abs(particle.x) > 60) particle.x = -particle.x;
            if (Math.abs(particle.y) > 60) particle.y = -particle.y;

            // Update dummy object
            dummy.position.set(particle.x, particle.y, particle.z);
            dummy.scale.set(s, s, s);
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.updateMatrix();

            // Update instance
            mesh.current!.setMatrixAt(i, dummy.matrix);
        });

        mesh.current.instanceMatrix.needsUpdate = true;

        // Move light with mouse
        if (light.current) {
            light.current.position.set(targetX, targetY, 10);
        }
    });

    return (
        <>
            <pointLight ref={light} distance={40} intensity={8} color="#FF2E63" />
            <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
                <dodecahedronGeometry args={[0.2, 0]} />
                <meshPhongMaterial color="#08D9D6" />
            </instancedMesh>
        </>
    );
}

function Rig({ mouse }: { mouse: React.MutableRefObject<number[]> }) {
    const { camera } = useThree();
    useFrame((state) => {
        // Subtle camera sway
        camera.position.x += (mouse.current[0] * 5 - camera.position.x) * 0.02;
        camera.position.y += (mouse.current[1] * 5 - camera.position.y) * 0.02;
        camera.lookAt(0, 0, 0);
    });
    return null;
}

export default function SwarmSimulation() {
    const mouse = useRef([0, 0]);

    return (
        <div
            style={{ width: '100%', height: '100%', background: '#111' }}
            onMouseMove={(e) => {
                mouse.current = [
                    (e.clientX / window.innerWidth) * 2 - 1,
                    -(e.clientY / window.innerHeight) * 2 + 1
                ];
            }}
        >
            <Canvas camera={{ position: [0, 0, 30], fov: 50 }}>
                {/* Post-processing usually needs disabling toneMapping for vibrant colors */}
                <color attach="background" args={['#050510']} />

                <Swarm mouse={mouse} count={2000} />

                {/* Fill light */}
                <ambientLight intensity={0.2} />

                {/* Simple post processing for glow */}
                <EffectComposer>
                    <Bloom luminanceThreshold={0} mipmapBlur intensity={1.5} radius={0.5} />
                </EffectComposer>

                <Rig mouse={mouse} />
            </Canvas>

            <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                color: 'white',
                fontFamily: 'monospace',
                pointerEvents: 'none'
            }}>
                <h3>Interactive Swarm v1.0</h3>
                <p>Move your cursor to influence the field.</p>
            </div>
        </div>
    );
}
