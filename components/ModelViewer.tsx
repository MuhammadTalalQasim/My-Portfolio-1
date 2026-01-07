'use client';

import React, { Suspense, useRef, Component, ErrorInfo, ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
    useGLTF,
    Stage,
    PresentationControls,
    PerspectiveCamera,
    Float,
    Html,
    useProgress
} from '@react-three/drei';
import * as THREE from 'three';

// Error Boundary Class Component
class ErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
    constructor(props: { children: ReactNode; fallback: ReactNode }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(_: Error) {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("3D Model Loading Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}

interface ModelProps {
    url: string;
    autoRotate?: boolean;
}

const Model = ({ url, autoRotate = true }: ModelProps) => {
    const { scene } = useGLTF(url);
    const modelRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (autoRotate && modelRef.current) {
            modelRef.current.rotation.y += 0.005;
        }
    });

    return (
        <primitive
            ref={modelRef}
            object={scene}
            scale={1}
            position={[0, 0, 0]}
        />
    );
};

const Loader = () => {
    const { progress } = useProgress();
    return (
        <Html center>
            <div className="flex flex-col items-center justify-center whitespace-nowrap">
                <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-maroon-700 transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className="text-[10px] text-maroon-700 mt-2 font-mono">
                    3D LOADING {Math.round(progress)}%
                </span>
            </div>
        </Html>
    );
};

interface ModelViewerProps {
    modelUrl: string;
    className?: string;
    autoRotate?: boolean;
}

const ModelViewer: React.FC<ModelViewerProps> = ({
    modelUrl,
    className = "w-full h-full",
    autoRotate = true
}) => {
    return (
        <div className={`${className} bg-black/40 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing relative`}>
            <ErrorBoundary fallback={
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 p-4 text-center">
                    <div className="flex flex-col items-center">
                        <span className="text-maroon-700 text-xs font-mono mb-2">3D ASSET UNREACHABLE</span>
                        <p className="text-[10px] text-gray-500 uppercase">Showing static preview instead</p>
                    </div>
                </div>
            }>
                <Canvas dpr={[1, 2]} shadows camera={{ position: [0, 0, 4], fov: 45 }}>
                    <Suspense fallback={<Loader />}>
                        <Stage environment="city" intensity={0.5} shadows="contact">
                            <Float
                                speed={1.5}
                                rotationIntensity={0.5}
                                floatIntensity={0.5}
                            >
                                <PresentationControls
                                    speed={1.5}
                                    global
                                    zoom={0.7}
                                    polar={[-0.1, Math.PI / 4]}
                                    azimuth={[-Math.PI / 4, Math.PI / 4]}
                                >
                                    <Model url={modelUrl} autoRotate={autoRotate} />
                                </PresentationControls>
                            </Float>
                        </Stage>
                    </Suspense>
                    <PerspectiveCamera makeDefault position={[0, 0, 4]} />
                </Canvas>
            </ErrorBoundary>
        </div>
    );
};

export default ModelViewer;
