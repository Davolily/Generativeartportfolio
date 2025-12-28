"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { OrbitControls } from "@react-three/drei";

function Particles({ count = 100 }) {
    const mesh = useRef<THREE.InstancedMesh>(null);

    // Generate random positions
    const dummy = useMemo(() => new THREE.Object3D(), []);
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const x = Math.random() * 40 - 20;
            const y = Math.random() * 40 - 20;
            const z = Math.random() * 40 - 20;
            temp.push({ t, factor, speed, x, y, z, mx: 0, my: 0 });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!mesh.current) return;

        // Animate particles
        particles.forEach((particle, i) => {
            let { t, factor, speed, x, y, z } = particle;

            // Floating motion
            t = particle.t += speed / 2;
            const a = Math.cos(t) + Math.sin(t * 1) / 10;
            const b = Math.sin(t) + Math.cos(t * 2) / 10;
            const s = Math.cos(t);

            dummy.position.set(
                x + Math.cos(t / 10) + Math.sin(t * 1) * 2,
                y + Math.sin(t / 10) + Math.cos(t * 2) * 2,
                z + Math.cos(t / 10) + Math.sin(t * 3) * 2
            );

            dummy.scale.set(s, s, s);
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.updateMatrix();

            mesh.current?.setMatrixAt(i, dummy.matrix);
        });
        if (mesh.current) {
            mesh.current.instanceMatrix.needsUpdate = true;
        }
    });

    return (
        <>
            <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
                <dodecahedronGeometry args={[0.2, 0]} />
                <meshBasicMaterial color="#08D9D6" wireframe transparent opacity={0.3} />
            </instancedMesh>
        </>
    );
}

function Connections() {
    // Simple fog to fade out edges
    return <fog attach="fog" args={['#FFF5F7', 5, 30]} />;
}

export default function GenerativeBackground() {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.6 }}>
            <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
                <Particles count={200} />
                {/* Ambient light for subtle visibility if we switch to standard material */}
                <ambientLight intensity={0.5} />
                <Connections />
            </Canvas>
        </div>
    );
}
