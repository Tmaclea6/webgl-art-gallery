import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import Pedestal from './Pedestal';
import WallArt from './WallArt';

// Helper component to load and display a GLB model on a pedestal
function ModelOnPedestal({ url, x }: { url: string; x: number }) {
    const gltf = useGLTF(url);
    return (
        <group position={[x, 0, 0]}>
            <Pedestal />
            <primitive object={gltf.scene} position={[0, 1, 0]} />
        </group>
    );
}

const Gallery: React.FC = () => {
    const [modelFiles, setModelFiles] = useState<string[]>([]);

    useEffect(() => {
        // Try to fetch a static file list (e.g. /assets/index.json)
        fetch('/assets/index.json')
            .then(res => res.ok ? res.json() : [])
            .then((files: string[]) => {
                setModelFiles(files.filter(f => f.endsWith('.glb') || f.endsWith('.gltf')));
            })
            .catch(() => {
                // Fallback: hardcoded list (user must update this if new files are added)
                setModelFiles(['Turtle.glb']);
            });
    }, []);

    return (
        <div style={{ width: '100%', height: '100vh', position: 'relative' }}>
            <Canvas camera={{ position: [0, 1.6, 5], fov: 75 }} shadows>
                <ambientLight intensity={0.5} />
                <directionalLight intensity={0.5} position={[5, 10, 7.5]} />
                <Suspense fallback={null}>
                    {modelFiles.map((file, i) => (
                        <ModelOnPedestal key={file} url={`/assets/${file}`} x={i * 3} />
                    ))}
                </Suspense>
                <OrbitControls />
            </Canvas>
            <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 1 }}>
                <WallArt 
                    imageUrl="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
                    title="Sample Art"
                    description="A beautiful piece of wall art."
                />
            </div>
        </div>
    );
};

export default Gallery;