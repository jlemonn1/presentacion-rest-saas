import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

const vertexShader = `
  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollImpact;
  uniform float uMouseX;
  uniform float uMouseY;
  
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;
  
  // Simplex noise functions
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
            
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  
  void main() {
    vNormal = normal;
    
    float time = uTime * 0.5;
    float scroll = uScrollProgress * 2.0;
    
    // Base organic movement (always present)
    float baseNoise = snoise(position * 0.8 + time * 0.3);
    float noise2 = snoise(position * 1.5 - time * 0.2) * 0.5;
    float noise3 = snoise(position * 0.4 + vec3(0.0, time * 0.1, 0.0)) * 0.3;
    
    // Scroll-based deformation (progress-based)
    float scrollNoise = snoise(position * 0.6 + vec3(scroll, 0.0, 0.0)) * (0.5 + uScrollProgress);
    
    // COMBINATION: Smooth organic + Scroll impact waves
    float displacement = baseNoise * 0.4;
    displacement += noise2 * 0.3;
    displacement += noise3 * 0.2;
    displacement += scrollNoise * 0.4;
    displacement += uScrollProgress * 0.3;
    
    // BIG SMOOTH WAVES from scroll impact (like touching water)
    // These are low frequency, high amplitude - very visible but calm
    float wave1 = sin(length(position.xy) * 4.0 - uScrollImpact * 3.0 + time) * uScrollImpact * 0.5;
    float wave2 = sin(length(position.xz) * 3.0 - uScrollImpact * 2.5 + time * 0.8) * uScrollImpact * 0.35;
    float wave3 = cos(position.y * 5.0 + uScrollImpact * 2.0) * uScrollImpact * 0.25;
    
    displacement += wave1;
    displacement += wave2;
    displacement += wave3;
    
    vDisplacement = displacement;
    
    // Apply displacement along normal
    vec3 newPosition = position + normal * displacement;
    
    // Add subtle mouse influence
    newPosition.x += uMouseX * 0.3;
    newPosition.y += uMouseY * 0.3;
    
    // Gentle squish based on scroll impact
    newPosition.y *= 1.0 + uScrollImpact * 0.12;
    newPosition.x *= 1.0 - uScrollImpact * 0.06;
    
    vPosition = newPosition;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uScrollProgress;
  uniform float uScrollImpact;
  
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying float vDisplacement;
  
  void main() {
    // Calculate lighting
    vec3 lightDir = normalize(vec3(1.0, 1.0, 2.0));
    vec3 viewDir = normalize(-vPosition);
    vec3 halfDir = normalize(lightDir + viewDir);
    
    float diff = max(dot(vNormal, lightDir), 0.0);
    float spec = pow(max(dot(vNormal, halfDir), 0.0), 64.0);
    
    // Fresnel effect for clay-like appearance
    float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 2.0);
    
    // Base color with displacement variation
    vec3 color = uColor;
    
    // Gentle brightness increase during scroll impact
    float energy = uScrollImpact * 0.8;
    color = mix(color, color * 1.2, vDisplacement * 0.5 + 0.5 + energy);
    
    // Add lighting
    vec3 ambient = color * 0.4;
    vec3 diffuse = color * diff * 0.6;
    vec3 specular = vec3(1.0) * spec * (0.3 + energy * 0.3);
    
    // Subsurface scattering effect
    vec3 subsurface = color * fresnel * (0.3 + energy * 0.5);
    
    vec3 finalColor = ambient + diffuse + specular + subsurface;
    
    // Slight vignette based on scroll
    float vignette = 1.0 - uScrollProgress * 0.2;
    finalColor *= vignette;
    
    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

const BlobMesh = ({ scrollProgress, scrollImpact, color }) => {
  const meshRef = useRef();
  const materialRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });
  const { viewport } = useThree();

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uScrollProgress: { value: 0 },
    uScrollImpact: { value: 0 },
    uColor: { value: new THREE.Color(color) },
    uMouseX: { value: 0 },
    uMouseY: { value: 0 }
  }), []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current && materialRef.current) {
      const time = state.clock.getElapsedTime();
      materialRef.current.uniforms.uTime.value = time;
      materialRef.current.uniforms.uScrollProgress.value = scrollProgress;
      materialRef.current.uniforms.uScrollImpact.value = scrollImpact;
      materialRef.current.uniforms.uColor.value.set(color);
      materialRef.current.uniforms.uMouseX.value += (mouseRef.current.x - materialRef.current.uniforms.uMouseX.value) * 0.05;
      materialRef.current.uniforms.uMouseY.value += (mouseRef.current.y - materialRef.current.uniforms.uMouseY.value) * 0.05;
      
      // Gentle rotation, slightly faster during scroll impact
      const rotationSpeed = 0.05 + scrollImpact * 0.1;
      meshRef.current.rotation.y = time * rotationSpeed + scrollProgress * Math.PI;
      meshRef.current.rotation.x = Math.sin(time * 0.1 + scrollImpact) * 0.08;
    }
  });

  // Responsive scale based on viewport width
  const getScale = () => {
    if (viewport.width < 6) return 1.2;      // Mobile
    if (viewport.width < 10) return 1.8;     // Tablet
    return 2.5;                              // Desktop
  };

  return (
    <mesh ref={meshRef} scale={getScale()}>
      <icosahedronGeometry args={[1, 64]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
};

const Blob3D = ({ scrollProgress, color }) => {
  const [scrollImpact, setScrollImpact] = useState(0);
  const lastScrollY = useRef(0);
  const impactRef = useRef(0);

  useEffect(() => {
    let rafId;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaScroll = Math.abs(currentScrollY - lastScrollY.current);
      
      // Create impact based on scroll distance
      // Bigger scroll = bigger impact
      const newImpact = Math.min(deltaScroll * 0.02, 1.5);
      
      // Accumulate impact (multiple quick scrolls build up)
      impactRef.current = Math.min(impactRef.current + newImpact, 2.0);
      setScrollImpact(impactRef.current);
      
      lastScrollY.current = currentScrollY;
    };

    // Smooth decay of impact
    const decayLoop = () => {
      if (impactRef.current > 0.001) {
        impactRef.current *= 0.96; // Slow, smooth decay
        setScrollImpact(impactRef.current);
        rafId = requestAnimationFrame(decayLoop);
      } else {
        impactRef.current = 0;
        setScrollImpact(0);
      }
    };
    
    // Start decay loop
    rafId = requestAnimationFrame(decayLoop);

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: 'high-performance'
        }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#ff6b6b" />
        <BlobMesh scrollProgress={scrollProgress} scrollImpact={scrollImpact} color={color} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
};

export default Blob3D;
