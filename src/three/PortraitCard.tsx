import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'

/**
 * The floating portrait: the background-removed cutout mapped onto a plane
 * with a custom shader that adds subtle chromatic aberration, a scanline
 * shimmer and a pointer-driven RGB split. Gently floats and tilts toward the
 * cursor.
 */
const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    vec2 center = uv - 0.5;
    float d = length(center);

    // pointer-driven + radial chromatic aberration
    float aberr = 0.0032 + d * 0.004;
    vec2 dir = normalize(center + vec2(0.0001));
    vec2 off = dir * aberr + uPointer * 0.0045;

    float r = texture2D(uTex, uv + off).r;
    float g = texture2D(uTex, uv).g;
    float b = texture2D(uTex, uv - off).b;
    float a = texture2D(uTex, uv).a;

    vec3 col = vec3(r, g, b);

    // subtle scanline shimmer
    float scan = sin((uv.y * 900.0) - uTime * 2.0) * 0.02;
    col += scan;

    // warm sunset rim tint toward edges of the subject (amber → rose)
    vec3 tint = mix(vec3(0.96, 0.62, 0.04), vec3(0.98, 0.44, 0.52), uv.y);
    col = mix(col, col * tint * 1.15, 0.10);

    // gentle vignette on the subject
    col *= 1.0 - d * 0.25;

    // soften the cropped bottom edge of the cutout
    a *= smoothstep(0.0, 0.16, vUv.y);

    gl_FragColor = vec4(col, a);
  }
`

export default function PortraitCard() {
  const tex = useTexture('/portrait-cutout.png')
  const meshRef = useRef<THREE.Mesh>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const { viewport, pointer } = useThree()

  tex.colorSpace = THREE.SRGBColorSpace

  const uniforms = useMemo(
    () => ({
      uTex: { value: tex },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [tex],
  )

  // scale plane to a portrait aspect that fits the viewport
  const scale = Math.min(viewport.width * 0.42, 4.2)

  useFrame((state, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime
      matRef.current.uniforms.uPointer.value.lerp(pointer, 0.06)
    }
    if (meshRef.current) {
      const t = state.clock.elapsedTime
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.12
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        pointer.x * 0.28,
        0.05,
      )
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        -pointer.y * 0.18,
        0.05,
      )
    }
  })

  return (
    <group>
      {/* glow disc behind the portrait — picked up by bloom */}
      <mesh position={[0, 0, -1.2]} scale={scale * 1.15}>
        <circleGeometry args={[0.62, 64]} />
        <meshBasicMaterial color="#e11d48" transparent opacity={0.5} />
      </mesh>
      <mesh position={[0, 0.1, -0.8]} scale={scale * 0.9}>
        <circleGeometry args={[0.5, 64]} />
        <meshBasicMaterial color="#d97706" transparent opacity={0.5} />
      </mesh>

      <mesh ref={meshRef} scale={scale}>
        <planeGeometry args={[1, 1, 1, 1]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={vertex}
          fragmentShader={fragment}
          uniforms={uniforms}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}
