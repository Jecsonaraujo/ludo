import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { useGame } from '../game/GameContext'
import { playRollSound } from '../audio/AudioManager'

/**
 * Dice3D: crea texturas dinámicas en canvas para cada cara con números,
 * anima el cubo y resuelve con un resultado.
 *
 * Expose a ref with rollVisual(): Promise<number>
 */

type DiceRef = {
  rollVisual: () => Promise<number>
}

const Dice3D = forwardRef<DiceRef>((_, ref) => {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const threeRef = useRef<{ scene:THREE.Scene; renderer:THREE.WebGLRenderer; camera:THREE.PerspectiveCamera; mesh:THREE.Mesh } | null>(null)
  const { state } = useGame()

  useImperativeHandle(ref, () => ({
    rollVisual
  }), [])

  useEffect(() => {
    const width = 200, height = 200
    const scene = new THREE.Scene()
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio || 1)
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 2.2, 3.2)
    camera.lookAt(0,0,0)

    const light = new THREE.DirectionalLight(0xffffff, 0.9)
    light.position.set(5,5,5)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0xffffff, 0.4))

    // cube with 6 face textures
    const materials = new Array(6).fill(0).map((_,i) => {
      const tex = new THREE.CanvasTexture(createFaceCanvas(i+1))
      tex.needsUpdate = true
      return new THREE.MeshStandardMaterial({ map: tex })
    })

    const geometry = new THREE.BoxGeometry(1.6,1.6,1.6)
    const mesh = new THREE.Mesh(geometry, materials)
    mesh.castShadow = true
    scene.add(mesh)

    // subtle ground shadow via circle plane
    const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0.15, transparent: true })
    const shadowGeo = new THREE.CircleGeometry(1.2, 32)
    const shadow = new THREE.Mesh(shadowGeo, shadowMat)
    shadow.rotation.x = -Math.PI/2
    shadow.position.y = -0.95
    scene.add(shadow)

    // attach
    mountRef.current!.appendChild(renderer.domElement)

    function animate(){
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
    animate()

    threeRef.current = { scene, renderer, camera, mesh }

    return () => {
      renderer.dispose()
      if (mountRef.current && renderer.domElement.parentElement === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement)
      }
    }
  }, [])

  // helper to create canvas texture for face
  function createFaceCanvas(n:number){
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size; canvas.height = size
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0,0,size,size)
    ctx.fillStyle = '#111827'
    ctx.font = 'bold 160px sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(String(n), size/2, size/2 + 6)
    // small border
    ctx.strokeStyle = '#000000'
    ctx.lineWidth = 6
    ctx.strokeRect(4,4,size-8,size-8)
    return canvas
  }

  // rollVisual: animate cube and return resolved face value
  function rollVisual(): Promise<number>{
    const tr = threeRef.current
    if (!tr) return Promise.resolve(1)
    const mesh = tr.mesh
    // generate target face (1-6)
    const value = Math.floor(Math.random()*6) + 1
    playRollSound()
    return new Promise(resolve => {
      // random spin then settle to orientation
      const randX = Math.PI * (4 + Math.random()*6)
      const randY = Math.PI * (4 + Math.random()*6)
      const randZ = Math.PI * (2 + Math.random()*4)
      gsap.to(mesh.rotation, {
        x: mesh.rotation.x + randX,
        y: mesh.rotation.y + randY,
        z: mesh.rotation.z + randZ,
        duration: 1.2,
        ease: 'power3.out',
        onComplete: () => {
          // map value to rotation so that the face with number faces forward (approx)
          // mapping tuned empirically
          const faceRotations: Record<number,[number,number,number]> = {
            1: [0, Math.PI, 0],
            2: [Math.PI/2, 0, 0],
            3: [0, -Math.PI/2, 0],
            4: [0, Math.PI/2, 0],
            5: [-Math.PI/2, 0, 0],
            6: [Math.PI, 0, 0]
          }
          const target = faceRotations[value] || [0,0,0]
          gsap.to(mesh.rotation, { x: target[0], y: target[1], z: target[2], duration: 0.6, ease: 'power2.out', onComplete: () => {
            resolve(value)
          }})
        }
      })
    })
  }

  // expose a ref for outer components (Controls)
  const outerRef = useRef<DiceRef | null>(null)
  outerRef.current = { rollVisual }

  // a tiny hook to let Controls get the ref via useDiceRef()
  (window as any).__diceRef = outerRef

  return <div ref={mountRef} style={{width:200,height:200}} />
})

export default Dice3D

// helper to be consumed by Controls
export function useDiceRef(){
  // read from global ref
  const ref = (window as any).__diceRef as React.MutableRefObject<DiceRef | null> | undefined
  return ref ?? { current: null }
}
