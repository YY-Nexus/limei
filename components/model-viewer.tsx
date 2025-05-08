"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF, Environment, PerspectiveCamera } from "@react-three/drei"
import { Suspense } from "react"
import { Loader2 } from "lucide-react"
import type * as THREE from "three"

interface ModelProps {
  modelPath: string
  scale?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
}

function Model({ modelPath, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0] }: ModelProps) {
  const { scene } = useGLTF(modelPath)
  const modelRef = useRef<THREE.Group>(null)

  // 自动旋转
  useFrame(({ clock }) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = clock.getElapsedTime() * 0.2
    }
  })

  return <primitive ref={modelRef} object={scene} scale={scale} position={position} rotation={rotation} />
}

interface ModelViewerProps {
  modelPath: string
  title: string
  description?: string
  backgroundColor?: string
  autoRotate?: boolean
  scale?: number
}

export const ModelViewer: React.FC<ModelViewerProps> = ({
  modelPath,
  title,
  description,
  backgroundColor = "#f8f9fa",
  autoRotate = true,
  scale = 1,
}) => {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
          <Loader2 className="w-8 h-8 text-pink-500 animate-spin" />
          <span className="ml-2 text-gray-600">加载3D模型中...</span>
        </div>
      )}

      <Canvas style={{ background: backgroundColor }}>
        <Suspense fallback={null} onLoad={() => setIsLoading(false)}>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <Model modelPath={modelPath} scale={scale} />
          <Environment preset="studio" />
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            autoRotate={autoRotate}
            autoRotateSpeed={1}
          />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-2">
        <h3 className="text-sm font-bold">{title}</h3>
        {description && <p className="text-xs opacity-80">{description}</p>}
      </div>
    </div>
  )
}
