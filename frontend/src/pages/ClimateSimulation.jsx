// import React, { useState, useEffect, useRef } from 'react';
// import * as THREE from 'three';

// const ClimateGlobe = ({ impact, type, isPlaying }) => {
//   const mountRef = useRef();
//   const sceneRef = useRef();
//   const rendererRef = useRef();
//   const cameraRef = useRef();
//   const earthRef = useRef();
//   const cloudsRef = useRef();
//   const atmosphereRef = useRef();
//   const iceCapsRef = useRef();
//   const pollutionRef = useRef();
//   const animationIdRef = useRef();
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const initScene = async () => {
//       if (!mountRef.current) return;

//       // Clear previous scene
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         mountRef.current.innerHTML = '';
//         rendererRef.current.dispose();
//       }

//       try {
//       // Scene setup
//       const scene = new THREE.Scene();
//       const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
//       camera.position.z = 2.8;

//       const renderer = new THREE.WebGLRenderer({ 
//         antialias: true, 
//         alpha: true 
//       });
//       renderer.setSize(350, 350);
//       renderer.setClearColor(0x000000, 0);
//       // Boost contrast and color fidelity
//       if (renderer.outputColorSpace !== undefined) {
//         renderer.outputColorSpace = THREE.SRGBColorSpace;
//       } else {
//         // Back-compat for older three versions
//         renderer.outputEncoding = THREE.sRGBEncoding;
//       }
//       renderer.toneMapping = THREE.ACESFilmicToneMapping;
//       renderer.toneMappingExposure = type === 'positive' ? 1.15 : 1.1;
//       mountRef.current.appendChild(renderer.domElement);

//       // Lighting
//       const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
//       scene.add(ambientLight);
      
//       const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
//       sunLight.position.set(5, 3, 5);
//       scene.add(sunLight);

//       // Add a subtle rim/back light to increase depth
//       const rimLight = new THREE.DirectionalLight(0x88aaff, 0.35);
//       rimLight.position.set(-4, -2, -5);
//       scene.add(rimLight);

//       // Load real Earth texture from a reliable source
//       const textureLoader = new THREE.TextureLoader();
//       let earthTexture;
//       // Build a recognizable fallback texture first
//       const canvas = document.createElement('canvas');
//       canvas.width = 2048;
//       canvas.height = 1024;
//       const ctx = canvas.getContext('2d');
        
//         // Ocean - deep blue
//         const oceanColor = type === 'positive' ? '#0d47a1' : '#1a237e';
//         ctx.fillStyle = oceanColor;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         // Land color
//         const landColor = type === 'positive' ? '#2e7d32' : '#795548';
//         ctx.fillStyle = landColor;
        
//         // Use actual continent shapes with better proportions
//         // All coordinates are in equirectangular projection
        
//         // NORTH AMERICA (left side)
//         ctx.beginPath();
//         ctx.moveTo(150, 200); // Alaska
//         ctx.lineTo(200, 180);
//         ctx.lineTo(280, 220);
//         ctx.lineTo(350, 250); // Canada
//         ctx.lineTo(400, 300);
//         ctx.lineTo(450, 380); // USA
//         ctx.lineTo(420, 450);
//         ctx.lineTo(380, 480); // Mexico
//         ctx.lineTo(340, 500);
//         ctx.lineTo(320, 510); // Central America
//         ctx.lineTo(200, 450);
//         ctx.lineTo(150, 380);
//         ctx.lineTo(120, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(350, 520);
//         ctx.lineTo(400, 540);
//         ctx.lineTo(430, 580);
//         ctx.lineTo(440, 650);
//         ctx.lineTo(430, 720);
//         ctx.lineTo(400, 760);
//         ctx.lineTo(360, 780);
//         ctx.lineTo(320, 770);
//         ctx.lineTo(300, 730);
//         ctx.lineTo(290, 670);
//         ctx.lineTo(300, 600);
//         ctx.lineTo(320, 550);
//         ctx.closePath();
//         ctx.fill();
        
//         // EUROPE
//         ctx.beginPath();
//         ctx.moveTo(900, 240);
//         ctx.lineTo(950, 220);
//         ctx.lineTo(1000, 230);
//         ctx.lineTo(1050, 260);
//         ctx.lineTo(1070, 300);
//         ctx.lineTo(1060, 340);
//         ctx.lineTo(1020, 360);
//         ctx.lineTo(970, 350);
//         ctx.lineTo(930, 320);
//         ctx.lineTo(910, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // AFRICA - distinctive shape
//         ctx.beginPath();
//         ctx.moveTo(970, 380); // North Africa
//         ctx.lineTo(1050, 370);
//         ctx.lineTo(1120, 390);
//         ctx.lineTo(1150, 420);
//         ctx.lineTo(1160, 480); // Horn of Africa
//         ctx.lineTo(1155, 540);
//         ctx.lineTo(1145, 600);
//         ctx.lineTo(1130, 650);
//         ctx.lineTo(1100, 690);
//         ctx.lineTo(1060, 710);
//         ctx.lineTo(1010, 715); // South Africa
//         ctx.lineTo(970, 700);
//         ctx.lineTo(950, 660);
//         ctx.lineTo(945, 600);
//         ctx.lineTo(950, 540);
//         ctx.lineTo(960, 480);
//         ctx.lineTo(965, 420);
//         ctx.closePath();
//         ctx.fill();
        
//         // ASIA - large and recognizable
//         ctx.beginPath();
//         ctx.moveTo(1100, 200); // Siberia
//         ctx.lineTo(1300, 180);
//         ctx.lineTo(1500, 200);
//         ctx.lineTo(1650, 230);
//         ctx.lineTo(1720, 270);
//         ctx.lineTo(1750, 320);
//         ctx.lineTo(1760, 380);
//         ctx.lineTo(1740, 440);
//         ctx.lineTo(1700, 480);
//         ctx.lineTo(1640, 500);
//         ctx.lineTo(1560, 490);
//         ctx.lineTo(1480, 470);
//         ctx.lineTo(1400, 440);
//         ctx.lineTo(1320, 400);
//         ctx.lineTo(1260, 350);
//         ctx.lineTo(1200, 300);
//         ctx.lineTo(1150, 250);
//         ctx.closePath();
//         ctx.fill();
        
//         // INDIA - triangular peninsula
//         ctx.beginPath();
//         ctx.moveTo(1360, 460);
//         ctx.lineTo(1420, 450);
//         ctx.lineTo(1460, 480);
//         ctx.lineTo(1470, 530);
//         ctx.lineTo(1465, 580);
//         ctx.lineTo(1445, 610);
//         ctx.lineTo(1410, 615);
//         ctx.lineTo(1370, 600);
//         ctx.lineTo(1345, 560);
//         ctx.lineTo(1340, 510);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTHEAST ASIA / INDONESIA
//         ctx.beginPath();
//         ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // AUSTRALIA - recognizable oval
//         ctx.beginPath();
//         ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // GREENLAND
//         ctx.beginPath();
//         ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // UK
//         ctx.beginPath();
//         ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // JAPAN
//         ctx.beginPath();
//         ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
//         ctx.fill();
        
//         // NEW ZEALAND
//         ctx.beginPath();
//         ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // Add some texture variation to land
//         ctx.fillStyle = type === 'positive' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(139, 69, 19, 0.3)';
//         for (let i = 0; i < 100; i++) {
//           const x = Math.random() * canvas.width;
//           const y = Math.random() * canvas.height;
//           ctx.beginPath();
//           ctx.arc(x, y, Math.random() * 20, 0, Math.PI * 2);
//           ctx.fill();
//         }
        
//         earthTexture = new THREE.CanvasTexture(canvas);

//       // Create clouds texture (defined later with detailed shapes)

//       // Earth sphere
//       const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
//       const earthMaterial = new THREE.MeshPhongMaterial({ 
//         map: earthTexture,
//         specular: new THREE.Color(type === 'positive' ? 0x222222 : 0x111111),
//         shininess: 65
//       });
      
//       if (type === 'positive') {
//         earthMaterial.emissive = new THREE.Color(0x0a2a1a);
//         earthMaterial.emissiveIntensity = 0.18;
//       }
      
//       const earth = new THREE.Mesh(earthGeometry, earthMaterial);
//       earthRef.current = earth;
//       scene.add(earth);

//       // Attempt to load a real Earth texture asynchronously and swap it in
//       textureLoader.load(
//         'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
//         (texture) => {
//           if (earthRef.current) {
//             const mat = earthRef.current.material;
//             mat.map = texture;
//             mat.needsUpdate = true;
//           }
//         },
//         undefined,
//         () => {
//           // Fallback to another CDN if the first fails
//           textureLoader.load(
//             'https://unpkg.com/three@0.128.0/examples/textures/planets/earth_atmos_2048.jpg',
//             (texture) => {
//               if (earthRef.current) {
//                 const mat = earthRef.current.material;
//                 mat.map = texture;
//                 mat.needsUpdate = true;
//               }
//             }
//           );
//         }
//       );

//       const createCloudsTexture = () => {
//         const canvas = document.createElement('canvas');
//         canvas.width = 2048;
//         canvas.height = 1024;
//         const ctx = canvas.getContext('2d');
        
//         // Transparent background
//         ctx.fillStyle = 'rgba(0, 0, 0, 0)';
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         // Cloud settings based on path type
//         const cloudCount = type === 'positive' ? 24 : 60; // Fewer for sustainable
//         const baseOpacity = type === 'positive' ? 0.15 : 0.35; // More transparent for sustainable
//         const cloudColor = type === 'positive' ? 'rgba(255, 255, 255, ' : 'rgba(200, 200, 200, ';
        
//         // Create scattered, irregular clouds with soft gradients
//         for (let i = 0; i < cloudCount; i++) {
//           const x = Math.random() * canvas.width;
//           const y = Math.random() * canvas.height;
//           const radius = (type === 'positive' ? 15 : 20) + Math.random() * (type === 'positive' ? 40 : 60);
//           const opacity = baseOpacity + Math.random() * (type === 'positive' ? 0.1 : 0.15);
          
//           // Soft-edged main cloud blob
//           const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//           grad.addColorStop(0, cloudColor + opacity + ')');
//           grad.addColorStop(1, cloudColor + '0)');
//           ctx.fillStyle = grad;
//           ctx.beginPath();
//           ctx.arc(x, y, radius, 0, Math.PI * 2);
//           ctx.fill();
          
//           // Add 2-4 smaller puffs for natural look
//           const puffs = 2 + Math.floor(Math.random() * 3);
//           for (let j = 0; j < puffs; j++) {
//             const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
//             const distance = radius * 0.6;
//             const puffX = x + Math.cos(angle) * distance;
//             const puffY = y + Math.sin(angle) * distance;
//             const puffRadius = radius * (0.35 + Math.random() * 0.25);
            
//             const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//             puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
//             puffGrad.addColorStop(1, cloudColor + '0)');
//             ctx.fillStyle = puffGrad;
//             ctx.beginPath();
//             ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//             ctx.fill();
//           }
//         }
        
//         return new THREE.CanvasTexture(canvas);
//       };

//       const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
//       const cloudsTexture = createCloudsTexture();
//       const cloudsMaterial = new THREE.MeshPhongMaterial({ 
//         map: cloudsTexture,
//         transparent: true,
//         opacity: type === 'positive' ? 0.45 : 0.75,
//         depthWrite: false
//       });
//       const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
//       cloudsRef.current = clouds;
//       scene.add(clouds);

//       // Atmosphere glow
//       const atmosphereGeometry = new THREE.SphereGeometry(1.15, 32, 32);
//       const atmosphereMaterial = new THREE.ShaderMaterial({
//         vertexShader: `
//           varying vec3 vNormal;
//           void main() {
//             vNormal = normalize(normalMatrix * normal);
//             gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//           }
//         `,
//         fragmentShader: `
//           varying vec3 vNormal;
//           uniform vec3 glowColor;
//           uniform float intensity;
//           void main() {
//             float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
//             gl_FragColor = vec4(glowColor, glow * intensity);
//           }
//         `,
//         uniforms: {
//           glowColor: {
//             value: new THREE.Color(type === 'negative' ? 0xff4444 : 0x88ccff)
//           },
//           intensity: {
//             value: type === 'negative' ? 0.8 : 0.35
//           }
//         },
//         side: THREE.BackSide,
//         blending: THREE.AdditiveBlending,
//         transparent: true
//       });
//       const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
//       atmosphereRef.current = atmosphere;
//       scene.add(atmosphere);

//       // Ice caps at poles only
//       const createIceCap = (isNorth) => {
//         const iceSize = Math.max(0.15, 0.35 - (impact.iceLoss / 100) * 0.25);
//         let iceOpacity = Math.max(0.2, 1 - impact.iceLoss / 100);
//         if (type === 'positive') iceOpacity = Math.min(1, iceOpacity * 1.1);
        
//         // Create ice cap geometry that sits at the pole
//         const iceGeometry = new THREE.SphereGeometry(
//           1.01,
//           32,
//           16,
//           0,
//           Math.PI * 2,
//           isNorth ? 0 : Math.PI - 0.5,
//           0.5
//         );
        
//         const iceMaterial = new THREE.MeshPhongMaterial({ 
//           color: 0xffffff,
//           transparent: true,
//           opacity: iceOpacity,
//           emissive: 0xddeeff,
//           emissiveIntensity: type === 'positive' ? 0.35 : 0.2,
//           shininess: 150
//         });
        
//         const ice = new THREE.Mesh(iceGeometry, iceMaterial);
        
//         // Scale based on ice loss
//         let scale = Math.max(0.3, 1 - (impact.iceLoss / 100) * 0.7);
//         if (type === 'positive') scale = Math.min(1.15, scale + 0.1);
//         ice.scale.set(scale, scale, scale);
        
//         return ice;
//       };

//       const northIce = createIceCap(true);
//       const southIce = createIceCap(false);
//       iceCapsRef.current = { north: northIce, south: southIce };
//       scene.add(northIce, southIce);

//       // Add subtle polar halos for sustainable path to emphasize ice caps
//       if (type === 'positive') {
//         const makeHalo = (isNorth) => {
//           const haloGeometry = new THREE.SphereGeometry(
//             1.08,
//             32,
//             8,
//             0,
//             Math.PI * 2,
//             isNorth ? 0 : Math.PI - 0.3,
//             0.3
//           );
//           const haloMaterial = new THREE.MeshBasicMaterial({
//             color: 0xffffff,
//             transparent: true,
//             opacity: 0.15,
//             blending: THREE.AdditiveBlending,
//             depthWrite: false
//           });
//           return new THREE.Mesh(haloGeometry, haloMaterial);
//         };
//         const northHalo = makeHalo(true);
//         const southHalo = makeHalo(false);
//         scene.add(northHalo, southHalo);
//         // Track halos so they rotate with the earth similarly to ice caps
//         iceCapsRef.current.northHalo = northHalo;
//         iceCapsRef.current.southHalo = southHalo;
//       }

//       // Pollution particles for negative impact
//       if (type === 'negative' && impact.pollutionLevel > 5) {
//         const particleCount = Math.floor(impact.pollutionLevel * 20);
//         const particlesGeometry = new THREE.BufferGeometry();
//         const positions = new Float32Array(particleCount * 3);
        
//         for (let i = 0; i < particleCount; i++) {
//           const theta = Math.random() * Math.PI * 2;
//           const phi = Math.random() * Math.PI;
//           const radius = 1.02 + Math.random() * 0.2;
          
//           positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
//           positions[i * 3 + 1] = radius * Math.cos(phi);
//           positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
//         }
        
//         particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
//         const particlesMaterial = new THREE.PointsMaterial({
//           color: 0x8b6914,
//           size: 0.02,
//           transparent: true,
//           opacity: 0.6,
//           blending: THREE.AdditiveBlending
//         });
        
//         const particles = new THREE.Points(particlesGeometry, particlesMaterial);
//         pollutionRef.current = particles;
//         scene.add(particles);
//       }

//       // Sea level rise indicator
//       if (impact.seaLevelRise > 1) {
//         const seaGeometry = new THREE.SphereGeometry(1.005, 32, 32);
//         const seaMaterial = new THREE.MeshPhongMaterial({
//           color: 0x3b82f6,
//           transparent: true,
//           opacity: Math.min(0.3, impact.seaLevelRise / 30),
//           side: THREE.FrontSide
//         });
//         const seaLevel = new THREE.Mesh(seaGeometry, seaMaterial);
//         scene.add(seaLevel);
//       }

//         sceneRef.current = scene;
//         rendererRef.current = renderer;
//         cameraRef.current = camera;
//         setIsLoading(false);

//         // Animation loop
//         let time = 0;
//         const animate = () => {
//           animationIdRef.current = requestAnimationFrame(animate);
          
//           if (isPlaying) {
//             time += 0.001;
            
//             // Rotate entire Earth
//             if (earthRef.current) {
//               earthRef.current.rotation.y += 0.002;
//             }
            
//             // Rotate clouds slightly faster
//             if (cloudsRef.current) {
//               cloudsRef.current.rotation.y += 0.003;
//             }
            
//           // Rotate ice caps and halos with earth
//           if (iceCapsRef.current) {
//             iceCapsRef.current.north.rotation.y += 0.002;
//             iceCapsRef.current.south.rotation.y += 0.002;
//             if (iceCapsRef.current.northHalo) {
//               iceCapsRef.current.northHalo.rotation.y += 0.002;
//             }
//             if (iceCapsRef.current.southHalo) {
//               iceCapsRef.current.southHalo.rotation.y += 0.002;
//             }
//           }
            
//             // Drift pollution particles (remove pulsation)
//             if (pollutionRef.current) {
//               pollutionRef.current.rotation.y += 0.0015;
//               // Keep z stable to avoid pulsing
//               // pollutionRef.current.rotation.z = 0;
//             }
//           }
          
//           renderer.render(scene, camera);
//         };
        
//         animate();

//       } catch (err) {
//         console.error('Globe error:', err);
//         setError(err.message);
//         setIsLoading(false);
//       }
//     };

//     initScene();

//     return () => {
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         rendererRef.current.dispose();
//       }
//     };
//   }, [impact, type, isPlaying]);

//   return (
//     <div style={{ 
//       position: 'relative', 
//       width: '350px', 
//       height: '350px',
//       margin: '0 auto'
//     }}>
//       {isLoading && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: '#60a5fa',
//           fontSize: '1.2rem'
//         }}>
//           Loading...
//         </div>
//       )}
//       {error && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: '#ef4444',
//           fontSize: '1rem',
//           textAlign: 'center'
//         }}>
//           Error: {error}
//         </div>
//       )}
//       <div ref={mountRef} />
//     </div>
//   );
// };

// const ClimateSimulation = () => {
//   const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
//   const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
//   const [isPlaying, setIsPlaying] = useState(true);

//   const getClimateImpact = (footprint, timeframe) => {
//     const multiplier = footprint / 15;
//     const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
//     return {
//       iceLoss: Math.min(95, multiplier * yearMultiplier * 2.5),
//       seaLevelRise: Math.min(60, multiplier * yearMultiplier * 0.8),
//       temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.15),
//       pollutionLevel: Math.min(100, multiplier * yearMultiplier * 4),
//     };
//   };

//   const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
//   const sustainableImpact = getClimateImpact(3, selectedTimeframe);

//   const timeframes = [
//     { value: '1year', label: '1 Year', icon: '📅' },
//     { value: '10year', label: '10 Years', icon: '📆' },
//     { value: '100year', label: '100 Years', icon: '🗓️' }
//   ];

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: '#000000',
//       color: 'white',
//       padding: '2rem',
//       fontFamily: 'system-ui, -apple-system, sans-serif'
//     }}>
//       <div style={{
//         textAlign: 'center',
//         marginBottom: '2rem',
//         padding: '1rem'
//       }}>
//         <h1 style={{
//           fontSize: '3rem',
//           fontWeight: '800',
//           background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent',
//           marginBottom: '1rem'
//         }}>
//           🌍 Climate Impact Simulation
//         </h1>
//         <p style={{
//           fontSize: '1.25rem',
//           color: '#93c5fd',
//           opacity: 0.9
//         }}>
//           See how your carbon footprint affects our planet's future
//         </p>
//       </div>

//       <div style={{
//         maxWidth: '800px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: '#93c5fd'
//           }}>
//             ⏰ Timeframe
//           </h3>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'center',
//             gap: '1rem',
//             flexWrap: 'wrap'
//           }}>
//             {timeframes.map((tf) => (
//               <button
//                 key={tf.value}
//                 onClick={() => setSelectedTimeframe(tf.value)}
//                 style={{
//                   padding: '1rem 1.5rem',
//                   border: selectedTimeframe === tf.value ? '2px solid #60a5fa' : '2px solid transparent',
//                   borderRadius: '12px',
//                   background: selectedTimeframe === tf.value 
//                     ? 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)'
//                     : 'rgba(30, 41, 59, 0.5)',
//                   color: selectedTimeframe === tf.value ? 'white' : '#93c5fd',
//                   fontSize: '1rem',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   boxShadow: selectedTimeframe === tf.value ? '0 8px 20px rgba(59, 130, 246, 0.4)' : 'none'
//                 }}
//               >
//                 <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>{tf.icon}</span>
//                 {tf.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: '#93c5fd'
//           }}>
//             🏭 Your Annual Carbon Footprint
//           </h3>
//           <input
//             type="range"
//             min="3"
//             max="50"
//             value={userCarbonFootprint}
//             onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
//             style={{
//               width: '100%',
//               height: '12px',
//               borderRadius: '6px',
//               background: 'linear-gradient(to right, #22c55e 0%, #eab308 50%, #ef4444 100%)',
//               outline: 'none',
//               cursor: 'pointer'
//             }}
//           />
//           <div style={{
//             textAlign: 'center',
//             marginTop: '1rem'
//           }}>
//             <span style={{
//               fontSize: '3rem',
//               fontWeight: '700',
//               color: '#ef4444'
//             }}>
//               {userCarbonFootprint}
//             </span>
//             <span style={{
//               fontSize: '1.25rem',
//               color: '#93c5fd',
//               marginLeft: '0.5rem'
//             }}>
//               tons CO₂/year
//             </span>
//           </div>
//         </div>

//         <button 
//           onClick={() => setIsPlaying(!isPlaying)}
//           style={{
//             display: 'block',
//             margin: '2rem auto 0',
//             padding: '1rem 2rem',
//             fontSize: '1.25rem',
//             fontWeight: '600',
//             color: 'white',
//             background: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
//             border: 'none',
//             borderRadius: '12px',
//             cursor: 'pointer',
//             transition: 'all 0.3s ease'
//           }}
//         >
//           {isPlaying ? '⏸️ Pause' : '▶️ Play'} Rotation
//         </button>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
//         gap: '3rem',
//         maxWidth: '1200px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.3) 0%, rgba(153, 27, 27, 0.2) 100%)',
//           border: '2px solid rgba(239, 68, 68, 0.3)'
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: '#fca5a5'
//           }}>
//             🔥 Current Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived like you ({userCarbonFootprint} tons/year)
//           </p>
          
//           <ClimateGlobe impact={currentImpact} type="negative" isPlaying={isPlaying} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${currentImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${currentImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${currentImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${currentImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: 'rgba(239, 68, 68, 0.2)',
//                 border: '1px solid rgba(239, 68, 68, 0.4)'
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: '#fca5a5'
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.3) 0%, rgba(6, 95, 70, 0.2) 100%)',
//           border: '2px solid rgba(34, 197, 94, 0.3)'
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: '#86efac'
//           }}>
//             🌱 Sustainable Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived sustainably (3 tons/year)
//           </p>
          
//           <ClimateGlobe impact={sustainableImpact} type="positive" isPlaying={isPlaying} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${sustainableImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${sustainableImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${sustainableImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${sustainableImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: 'rgba(34, 197, 94, 0.2)',
//                 border: '1px solid rgba(34, 197, 94, 0.4)'
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: '#86efac'
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={{
//         maxWidth: '900px',
//         margin: '0 auto',
//         padding: '2rem',
//         background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.6) 0%, rgba(51, 65, 85, 0.4) 100%)',
//         borderRadius: '20px',
//         border: '2px solid rgba(148, 163, 184, 0.2)'
//       }}>
//         <h3 style={{
//           fontSize: '2rem',
//           textAlign: 'center',
//           marginBottom: '2rem',
//           color: '#93c5fd'
//         }}>
//           📊 Your Impact vs. Sustainable Living
//         </h3>
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1.5rem',
//           marginBottom: '2rem'
//         }}>
//           {[
//             { label: 'Ice Saved', value: `${(currentImpact.iceLoss - sustainableImpact.iceLoss).toFixed(1)}%` },
//             { label: 'Temperature Reduced', value: `${(currentImpact.temperatureRise - sustainableImpact.temperatureRise).toFixed(1)}°C` },
//             { label: 'Sea Level Prevented', value: `${(currentImpact.seaLevelRise - sustainableImpact.seaLevelRise).toFixed(1)}m` },
//             { label: 'Pollution Reduced', value: `${(currentImpact.pollutionLevel - sustainableImpact.pollutionLevel).toFixed(0)}%` }
//           ].map((item, i) => (
//             <div key={i} style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               padding: '1rem',
//               background: 'rgba(15, 23, 42, 0.5)',
//               borderRadius: '12px',
//               border: '1px solid rgba(148, 163, 184, 0.2)'
//             }}>
//               <div style={{
//                 fontSize: '0.875rem',
//                 opacity: 0.8,
//                 marginBottom: '0.5rem',
//                 textAlign: 'center'
//               }}>
//                 {item.label}
//               </div>
//               <div style={{
//                 fontSize: '1.5rem',
//                 fontWeight: '700',
//                 color: '#86efac'
//               }}>
//                 {item.value}
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div style={{
//           textAlign: 'center',
//           padding: '1.5rem',
//           background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
//           borderRadius: '12px',
//           border: '1px solid rgba(96, 165, 250, 0.3)'
//         }}>
//           <p style={{
//             fontSize: '1.125rem',
//             margin: 0,
//             color: '#93c5fd'
//           }}>
//             💡 Every ton of CO₂ you save makes a visible difference. Start your sustainability journey today!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ClimateSimulation;


// import React, { useState, useEffect, useRef } from 'react';
// import * as THREE from 'three';

// // Color palette - matching all other pages
// const palette = {
//   cream: '#f5f3ed',
//   lightGreen: '#a3b18a',
//   sage: '#88a382',
//   fern: '#588157',
//   pine: '#3a5a40',
//   forest: '#344e41',
//   deepForest: '#2d4333'
// };

// const ClimateGlobe = ({ impact, type, isPlaying }) => {
//   const mountRef = useRef();
//   const sceneRef = useRef();
//   const rendererRef = useRef();
//   const cameraRef = useRef();
//   const earthRef = useRef();
//   const cloudsRef = useRef();
//   const atmosphereRef = useRef();
//   const iceCapsRef = useRef();
//   const pollutionRef = useRef();
//   const animationIdRef = useRef();
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const initScene = async () => {
//       if (!mountRef.current) return;

//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         mountRef.current.innerHTML = '';
//         rendererRef.current.dispose();
//       }

//       try {
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
//         camera.position.z = 2.8;

//         const renderer = new THREE.WebGLRenderer({ 
//           antialias: true, 
//           alpha: true 
//         });
//         renderer.setSize(350, 350);
//         renderer.setClearColor(0x000000, 0);
//         if (renderer.outputColorSpace !== undefined) {
//           renderer.outputColorSpace = THREE.SRGBColorSpace;
//         } else {
//           renderer.outputEncoding = THREE.sRGBEncoding;
//         }
//         renderer.toneMapping = THREE.ACESFilmicToneMapping;
//         renderer.toneMappingExposure = type === 'positive' ? 1.15 : 1.1;
//         mountRef.current.appendChild(renderer.domElement);

//         const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
//         scene.add(ambientLight);
        
//         const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
//         sunLight.position.set(5, 3, 5);
//         scene.add(sunLight);

//         const rimLight = new THREE.DirectionalLight(0x88aaff, 0.35);
//         rimLight.position.set(-4, -2, -5);
//         scene.add(rimLight);

//         const textureLoader = new THREE.TextureLoader();
//         let earthTexture;
//         const canvas = document.createElement('canvas');
//         canvas.width = 2048;
//         canvas.height = 1024;
//         const ctx = canvas.getContext('2d');
        
//         const oceanColor = type === 'positive' ? '#0d47a1' : '#1a237e';
//         ctx.fillStyle = oceanColor;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         const landColor = type === 'positive' ? '#2e7d32' : '#795548';
//         ctx.fillStyle = landColor;
        
//         // NORTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(150, 200);
//         ctx.lineTo(200, 180);
//         ctx.lineTo(280, 220);
//         ctx.lineTo(350, 250);
//         ctx.lineTo(400, 300);
//         ctx.lineTo(450, 380);
//         ctx.lineTo(420, 450);
//         ctx.lineTo(380, 480);
//         ctx.lineTo(340, 500);
//         ctx.lineTo(320, 510);
//         ctx.lineTo(200, 450);
//         ctx.lineTo(150, 380);
//         ctx.lineTo(120, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(350, 520);
//         ctx.lineTo(400, 540);
//         ctx.lineTo(430, 580);
//         ctx.lineTo(440, 650);
//         ctx.lineTo(430, 720);
//         ctx.lineTo(400, 760);
//         ctx.lineTo(360, 780);
//         ctx.lineTo(320, 770);
//         ctx.lineTo(300, 730);
//         ctx.lineTo(290, 670);
//         ctx.lineTo(300, 600);
//         ctx.lineTo(320, 550);
//         ctx.closePath();
//         ctx.fill();
        
//         // EUROPE
//         ctx.beginPath();
//         ctx.moveTo(900, 240);
//         ctx.lineTo(950, 220);
//         ctx.lineTo(1000, 230);
//         ctx.lineTo(1050, 260);
//         ctx.lineTo(1070, 300);
//         ctx.lineTo(1060, 340);
//         ctx.lineTo(1020, 360);
//         ctx.lineTo(970, 350);
//         ctx.lineTo(930, 320);
//         ctx.lineTo(910, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // AFRICA
//         ctx.beginPath();
//         ctx.moveTo(970, 380);
//         ctx.lineTo(1050, 370);
//         ctx.lineTo(1120, 390);
//         ctx.lineTo(1150, 420);
//         ctx.lineTo(1160, 480);
//         ctx.lineTo(1155, 540);
//         ctx.lineTo(1145, 600);
//         ctx.lineTo(1130, 650);
//         ctx.lineTo(1100, 690);
//         ctx.lineTo(1060, 710);
//         ctx.lineTo(1010, 715);
//         ctx.lineTo(970, 700);
//         ctx.lineTo(950, 660);
//         ctx.lineTo(945, 600);
//         ctx.lineTo(950, 540);
//         ctx.lineTo(960, 480);
//         ctx.lineTo(965, 420);
//         ctx.closePath();
//         ctx.fill();
        
//         // ASIA
//         ctx.beginPath();
//         ctx.moveTo(1100, 200);
//         ctx.lineTo(1300, 180);
//         ctx.lineTo(1500, 200);
//         ctx.lineTo(1650, 230);
//         ctx.lineTo(1720, 270);
//         ctx.lineTo(1750, 320);
//         ctx.lineTo(1760, 380);
//         ctx.lineTo(1740, 440);
//         ctx.lineTo(1700, 480);
//         ctx.lineTo(1640, 500);
//         ctx.lineTo(1560, 490);
//         ctx.lineTo(1480, 470);
//         ctx.lineTo(1400, 440);
//         ctx.lineTo(1320, 400);
//         ctx.lineTo(1260, 350);
//         ctx.lineTo(1200, 300);
//         ctx.lineTo(1150, 250);
//         ctx.closePath();
//         ctx.fill();
        
//         // INDIA
//         ctx.beginPath();
//         ctx.moveTo(1360, 460);
//         ctx.lineTo(1420, 450);
//         ctx.lineTo(1460, 480);
//         ctx.lineTo(1470, 530);
//         ctx.lineTo(1465, 580);
//         ctx.lineTo(1445, 610);
//         ctx.lineTo(1410, 615);
//         ctx.lineTo(1370, 600);
//         ctx.lineTo(1345, 560);
//         ctx.lineTo(1340, 510);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTHEAST ASIA
//         ctx.beginPath();
//         ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // AUSTRALIA
//         ctx.beginPath();
//         ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // GREENLAND
//         ctx.beginPath();
//         ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // UK
//         ctx.beginPath();
//         ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // JAPAN
//         ctx.beginPath();
//         ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
//         ctx.fill();
        
//         // NEW ZEALAND
//         ctx.beginPath();
//         ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         ctx.fillStyle = type === 'positive' ? 'rgba(76, 175, 80, 0.3)' : 'rgba(139, 69, 19, 0.3)';
//         for (let i = 0; i < 100; i++) {
//           const x = Math.random() * canvas.width;
//           const y = Math.random() * canvas.height;
//           ctx.beginPath();
//           ctx.arc(x, y, Math.random() * 20, 0, Math.PI * 2);
//           ctx.fill();
//         }
        
//         earthTexture = new THREE.CanvasTexture(canvas);

//         const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
//         const earthMaterial = new THREE.MeshPhongMaterial({ 
//           map: earthTexture,
//           specular: new THREE.Color(type === 'positive' ? 0x222222 : 0x111111),
//           shininess: 65
//         });
        
//         if (type === 'positive') {
//           earthMaterial.emissive = new THREE.Color(0x0a2a1a);
//           earthMaterial.emissiveIntensity = 0.18;
//         }
        
//         const earth = new THREE.Mesh(earthGeometry, earthMaterial);
//         earthRef.current = earth;
//         scene.add(earth);

//         textureLoader.load(
//           'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
//           (texture) => {
//             if (earthRef.current) {
//               const mat = earthRef.current.material;
//               mat.map = texture;
//               mat.needsUpdate = true;
//             }
//           },
//           undefined,
//           () => {
//             textureLoader.load(
//               'https://unpkg.com/three@0.128.0/examples/textures/planets/earth_atmos_2048.jpg',
//               (texture) => {
//                 if (earthRef.current) {
//                   const mat = earthRef.current.material;
//                   mat.map = texture;
//                   mat.needsUpdate = true;
//                 }
//               }
//             );
//           }
//         );

//         const createCloudsTexture = () => {
//           const canvas = document.createElement('canvas');
//           canvas.width = 2048;
//           canvas.height = 1024;
//           const ctx = canvas.getContext('2d');
          
//           ctx.fillStyle = 'rgba(0, 0, 0, 0)';
//           ctx.fillRect(0, 0, canvas.width, canvas.height);
          
//           const cloudCount = type === 'positive' ? 24 : 60;
//           const baseOpacity = type === 'positive' ? 0.15 : 0.35;
//           const cloudColor = type === 'positive' ? 'rgba(255, 255, 255, ' : 'rgba(200, 200, 200, ';
          
//           for (let i = 0; i < cloudCount; i++) {
//             const x = Math.random() * canvas.width;
//             const y = Math.random() * canvas.height;
//             const radius = (type === 'positive' ? 15 : 20) + Math.random() * (type === 'positive' ? 40 : 60);
//             const opacity = baseOpacity + Math.random() * (type === 'positive' ? 0.1 : 0.15);
            
//             const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//             grad.addColorStop(0, cloudColor + opacity + ')');
//             grad.addColorStop(1, cloudColor + '0)');
//             ctx.fillStyle = grad;
//             ctx.beginPath();
//             ctx.arc(x, y, radius, 0, Math.PI * 2);
//             ctx.fill();
            
//             const puffs = 2 + Math.floor(Math.random() * 3);
//             for (let j = 0; j < puffs; j++) {
//               const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
//               const distance = radius * 0.6;
//               const puffX = x + Math.cos(angle) * distance;
//               const puffY = y + Math.sin(angle) * distance;
//               const puffRadius = radius * (0.35 + Math.random() * 0.25);
              
//               const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//               puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
//               puffGrad.addColorStop(1, cloudColor + '0)');
//               ctx.fillStyle = puffGrad;
//               ctx.beginPath();
//               ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//               ctx.fill();
//             }
//           }
          
//           return new THREE.CanvasTexture(canvas);
//         };

//         const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
//         const cloudsTexture = createCloudsTexture();
//         const cloudsMaterial = new THREE.MeshPhongMaterial({ 
//           map: cloudsTexture,
//           transparent: true,
//           opacity: type === 'positive' ? 0.45 : 0.75,
//           depthWrite: false
//         });
//         const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
//         cloudsRef.current = clouds;
//         scene.add(clouds);

//         const atmosphereGeometry = new THREE.SphereGeometry(1.15, 32, 32);
//         const atmosphereMaterial = new THREE.ShaderMaterial({
//           vertexShader: `
//             varying vec3 vNormal;
//             void main() {
//               vNormal = normalize(normalMatrix * normal);
//               gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//             }
//           `,
//           fragmentShader: `
//             varying vec3 vNormal;
//             uniform vec3 glowColor;
//             uniform float intensity;
//             void main() {
//               float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
//               gl_FragColor = vec4(glowColor, glow * intensity);
//             }
//           `,
//           uniforms: {
//             glowColor: {
//               value: new THREE.Color(type === 'negative' ? 0xff4444 : 0x88ccff)
//             },
//             intensity: {
//               value: type === 'negative' ? 0.8 : 0.35
//             }
//           },
//           side: THREE.BackSide,
//           blending: THREE.AdditiveBlending,
//           transparent: true
//         });
//         const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
//         atmosphereRef.current = atmosphere;
//         scene.add(atmosphere);

//         const createIceCap = (isNorth) => {
//           const iceSize = Math.max(0.15, 0.35 - (impact.iceLoss / 100) * 0.25);
//           let iceOpacity = Math.max(0.2, 1 - impact.iceLoss / 100);
//           if (type === 'positive') iceOpacity = Math.min(1, iceOpacity * 1.1);
          
//           const iceGeometry = new THREE.SphereGeometry(
//             1.01,
//             32,
//             16,
//             0,
//             Math.PI * 2,
//             isNorth ? 0 : Math.PI - 0.5,
//             0.5
//           );
          
//           const iceMaterial = new THREE.MeshPhongMaterial({ 
//             color: 0xffffff,
//             transparent: true,
//             opacity: iceOpacity,
//             emissive: 0xddeeff,
//             emissiveIntensity: type === 'positive' ? 0.35 : 0.2,
//             shininess: 150
//           });
          
//           const ice = new THREE.Mesh(iceGeometry, iceMaterial);
          
//           let scale = Math.max(0.3, 1 - (impact.iceLoss / 100) * 0.7);
//           if (type === 'positive') scale = Math.min(1.15, scale + 0.1);
//           ice.scale.set(scale, scale, scale);
          
//           return ice;
//         };

//         const northIce = createIceCap(true);
//         const southIce = createIceCap(false);
//         iceCapsRef.current = { north: northIce, south: southIce };
//         scene.add(northIce, southIce);

//         if (type === 'positive') {
//           const makeHalo = (isNorth) => {
//             const haloGeometry = new THREE.SphereGeometry(
//               1.08,
//               32,
//               8,
//               0,
//               Math.PI * 2,
//               isNorth ? 0 : Math.PI - 0.3,
//               0.3
//             );
//             const haloMaterial = new THREE.MeshBasicMaterial({
//               color: 0xffffff,
//               transparent: true,
//               opacity: 0.15,
//               blending: THREE.AdditiveBlending,
//               depthWrite: false
//             });
//             return new THREE.Mesh(haloGeometry, haloMaterial);
//           };
//           const northHalo = makeHalo(true);
//           const southHalo = makeHalo(false);
//           scene.add(northHalo, southHalo);
//           iceCapsRef.current.northHalo = northHalo;
//           iceCapsRef.current.southHalo = southHalo;
//         }

//         if (type === 'negative' && impact.pollutionLevel > 5) {
//           const particleCount = Math.floor(impact.pollutionLevel * 20);
//           const particlesGeometry = new THREE.BufferGeometry();
//           const positions = new Float32Array(particleCount * 3);
          
//           for (let i = 0; i < particleCount; i++) {
//             const theta = Math.random() * Math.PI * 2;
//             const phi = Math.random() * Math.PI;
//             const radius = 1.02 + Math.random() * 0.2;
            
//             positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
//             positions[i * 3 + 1] = radius * Math.cos(phi);
//             positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
//           }
          
//           particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          
//           const particlesMaterial = new THREE.PointsMaterial({
//             color: 0x8b6914,
//             size: 0.02,
//             transparent: true,
//             opacity: 0.6,
//             blending: THREE.AdditiveBlending
//           });
          
//           const particles = new THREE.Points(particlesGeometry, particlesMaterial);
//           pollutionRef.current = particles;
//           scene.add(particles);
//         }

//         if (impact.seaLevelRise > 1) {
//           const seaGeometry = new THREE.SphereGeometry(1.005, 32, 32);
//           const seaMaterial = new THREE.MeshPhongMaterial({
//             color: 0x3b82f6,
//             transparent: true,
//             opacity: Math.min(0.3, impact.seaLevelRise / 30),
//             side: THREE.FrontSide
//           });
//           const seaLevel = new THREE.Mesh(seaGeometry, seaMaterial);
//           scene.add(seaLevel);
//         }

//         sceneRef.current = scene;
//         rendererRef.current = renderer;
//         cameraRef.current = camera;
//         setIsLoading(false);

//         let time = 0;
//         const animate = () => {
//           animationIdRef.current = requestAnimationFrame(animate);
          
//           if (isPlaying) {
//             time += 0.001;
            
//             if (earthRef.current) {
//               earthRef.current.rotation.y += 0.002;
//             }
            
//             if (cloudsRef.current) {
//               cloudsRef.current.rotation.y += 0.003;
//             }
            
//             if (iceCapsRef.current) {
//               iceCapsRef.current.north.rotation.y += 0.002;
//               iceCapsRef.current.south.rotation.y += 0.002;
//               if (iceCapsRef.current.northHalo) {
//                 iceCapsRef.current.northHalo.rotation.y += 0.002;
//               }
//               if (iceCapsRef.current.southHalo) {
//                 iceCapsRef.current.southHalo.rotation.y += 0.002;
//               }
//             }
            
//             if (pollutionRef.current) {
//               pollutionRef.current.rotation.y += 0.0015;
//             }
//           }
          
//           renderer.render(scene, camera);
//         };
        
//         animate();

//       } catch (err) {
//         console.error('Globe error:', err);
//         setError(err.message);
//         setIsLoading(false);
//       }
//     };

//     initScene();

//     return () => {
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         rendererRef.current.dispose();
//       }
//     };
//   }, [impact, type, isPlaying]);

//   return (
//     <div style={{ 
//       position: 'relative', 
//       width: '350px', 
//       height: '350px',
//       margin: '0 auto'
//     }}>
//       {isLoading && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: palette.fern,
//           fontSize: '1.2rem'
//         }}>
//           Loading...
//         </div>
//       )}
//       {error && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: '#ef4444',
//           fontSize: '1rem',
//           textAlign: 'center'
//         }}>
//           Error: {error}
//         </div>
//       )}
//       <div ref={mountRef} />
//     </div>
//   );
// };

// const ClimateSimulation = () => {
//   const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
//   const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
//   const [isPlaying, setIsPlaying] = useState(true);

//   const getClimateImpact = (footprint, timeframe) => {
//     const multiplier = footprint / 15;
//     const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
//     return {
//       iceLoss: Math.min(95, multiplier * yearMultiplier * 2.5),
//       seaLevelRise: Math.min(60, multiplier * yearMultiplier * 0.8),
//       temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.15),
//       pollutionLevel: Math.min(100, multiplier * yearMultiplier * 4),
//     };
//   };

//   const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
//   const sustainableImpact = getClimateImpact(3, selectedTimeframe);

//   const timeframes = [
//     { value: '1year', label: '1 Year', icon: '📅' },
//     { value: '10year', label: '10 Years', icon: '📆' },
//     { value: '100year', label: '100 Years', icon: '🗓️' }
//   ];

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: palette.deepForest,
//       color: 'white',
//       padding: '2rem',
//       fontFamily: 'system-ui, -apple-system, sans-serif'
//     }}>
//       <div style={{
//         textAlign: 'center',
//         marginBottom: '2rem',
//         padding: '1rem'
//       }}>
//         <h1 style={{
//           fontSize: '3rem',
//           fontWeight: '800',
//           background: `linear-gradient(135deg, ${palette.lightGreen} 0%, ${palette.fern} 100%)`,
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent',
//           marginBottom: '1rem'
//         }}>
//           🌍 Climate Impact Simulation
//         </h1>
//         <p style={{
//           fontSize: '1.25rem',
//           color: palette.lightGreen,
//           opacity: 0.9
//         }}>
//           See how your carbon footprint affects our planet's future
//         </p>
//       </div>

//       <div style={{
//         maxWidth: '800px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             ⏰ Timeframe
//           </h3>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'center',
//             gap: '1rem',
//             flexWrap: 'wrap'
//           }}>
//             {timeframes.map((tf) => (
//               <button
//                 key={tf.value}
//                 onClick={() => setSelectedTimeframe(tf.value)}
//                 style={{
//                   padding: '1rem 1.5rem',
//                   border: selectedTimeframe === tf.value ? `2px solid ${palette.fern}` : '2px solid transparent',
//                   borderRadius: '12px',
//                   background: selectedTimeframe === tf.value 
//                     ? palette.fern
//                     : 'rgba(30, 41, 59, 0.5)',
//                   color: selectedTimeframe === tf.value ? 'white' : palette.lightGreen,
//                   fontSize: '1rem',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   boxShadow: selectedTimeframe === tf.value ? `0 8px 20px ${palette.pine}80` : 'none'
//                 }}
//               >
//                 <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>{tf.icon}</span>
//                 {tf.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             🏭 Your Annual Carbon Footprint
//           </h3>
//           <input
//             type="range"
//             min="3"
//             max="50"
//             value={userCarbonFootprint}
//             onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
//             style={{
//               width: '100%',
//               height: '12px',
//               borderRadius: '6px',
//               background: `linear-gradient(to right, ${palette.fern} 0%, #eab308 50%, #ef4444 100%)`,
//               outline: 'none',
//               cursor: 'pointer'
//             }}
//           />
//           <div style={{
//             textAlign: 'center',
//             marginTop: '1rem'
//           }}>
//             <span style={{
//               fontSize: '3rem',
//               fontWeight: '700',
//               color: '#ef4444'
//             }}>
//               {userCarbonFootprint}
//             </span>
//             <span style={{
//               fontSize: '1.25rem',
//               color: palette.lightGreen,
//               marginLeft: '0.5rem'
//             }}>
//               tons CO₂/year
//             </span>
//           </div>
//         </div>

//         <button 
//           onClick={() => setIsPlaying(!isPlaying)}
//           style={{
//             display: 'block',
//             margin: '2rem auto 0',
//             padding: '1rem 2rem',
//             fontSize: '1.25rem',
//             fontWeight: '600',
//             color: 'white',
//             background: `linear-gradient(135deg, ${palette.fern} 0%, ${palette.pine} 100%)`,
//             border: 'none',
//             borderRadius: '12px',
//             cursor: 'pointer',
//             transition: 'all 0.3s ease'
//           }}
//         >
//           {isPlaying ? '⏸️ Pause' : '▶️ Play'} Rotation
//         </button>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
//         gap: '3rem',
//         maxWidth: '1200px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.3) 0%, rgba(153, 27, 27, 0.2) 100%)',
//           border: '2px solid rgba(239, 68, 68, 0.3)'
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: '#fca5a5'
//           }}>
//             🔥 Current Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived like you ({userCarbonFootprint} tons/year)
//           </p>
          
//           <ClimateGlobe impact={currentImpact} type="negative" isPlaying={isPlaying} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${currentImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${currentImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${currentImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${currentImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: 'rgba(239, 68, 68, 0.2)',
//                 border: '1px solid rgba(239, 68, 68, 0.4)'
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: '#fca5a5'
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: `linear-gradient(135deg, ${palette.pine}50 0%, ${palette.forest}40 100%)`,
//           border: `2px solid ${palette.fern}50`
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: palette.lightGreen
//           }}>
//             🌱 Sustainable Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived sustainably (3 tons/year)
//           </p>
          
//           <ClimateGlobe impact={sustainableImpact} type="positive" isPlaying={isPlaying} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${sustainableImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${sustainableImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${sustainableImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${sustainableImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: `${palette.fern}30`,
//                 border: `1px solid ${palette.fern}60`
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: palette.lightGreen
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={{
//         maxWidth: '900px',
//         margin: '0 auto',
//         padding: '2rem',
//         background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`,
//         borderRadius: '20px',
//         border: `2px solid ${palette.sage}30`
//       }}>
//         <h3 style={{
//           fontSize: '2rem',
//           textAlign: 'center',
//           marginBottom: '2rem',
//           color: palette.cream
//         }}>
//           📊 Your Impact vs. Sustainable Living
//         </h3>
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1.5rem',
//           marginBottom: '2rem'
//         }}>
//           {[
//             { label: 'Ice Saved', value: `${(currentImpact.iceLoss - sustainableImpact.iceLoss).toFixed(1)}%` },
//             { label: 'Temperature Reduced', value: `${(currentImpact.temperatureRise - sustainableImpact.temperatureRise).toFixed(1)}°C` },
//             { label: 'Sea Level Prevented', value: `${(currentImpact.seaLevelRise - sustainableImpact.seaLevelRise).toFixed(1)}m` },
//             { label: 'Pollution Reduced', value: `${(currentImpact.pollutionLevel - sustainableImpact.pollutionLevel).toFixed(0)}%` }
//           ].map((item, i) => (
//             <div key={i} style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               padding: '1.5rem',
//               background: `${palette.deepForest}80`,
//               borderRadius: '12px',
//               border: `1px solid ${palette.sage}30`
//             }}>
//               <div style={{
//                 fontSize: '0.875rem',
//                 opacity: 0.8,
//                 marginBottom: '0.5rem',
//                 textAlign: 'center',
//                 color: palette.sage
//               }}>
//                 {item.label}
//               </div>
//               <div style={{
//                 fontSize: '1.75rem',
//                 fontWeight: '700',
//                 color: palette.lightGreen
//               }}>
//                 {item.value}
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div style={{
//           textAlign: 'center',
//           padding: '1.5rem',
//           background: `${palette.fern}30`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.fern}50`
//         }}>
//           <p style={{
//             fontSize: '1.125rem',
//             margin: 0,
//             color: palette.cream
//           }}>
//             💡 Every ton of CO₂ you save makes a visible difference. Start your sustainability journey today!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ClimateSimulation;

// import React, { useState, useEffect, useRef } from 'react';
// import * as THREE from 'three';

// // Color palette - matching all other pages
// const palette = {
//   cream: '#f5f3ed',
//   lightGreen: '#a3b18a',
//   sage: '#88a382',
//   fern: '#588157',
//   pine: '#3a5a40',
//   forest: '#344e41',
//   deepForest: '#2d4333'
// };

// const ClimateGlobe = ({ impact, type, isPlaying, rotationSpeed }) => {
//   const mountRef = useRef();
//   const sceneRef = useRef();
//   const rendererRef = useRef();
//   const cameraRef = useRef();
//   const earthRef = useRef();
//   const cloudsRef = useRef();
//   const atmosphereRef = useRef();
//   const iceCapsRef = useRef();
//   const pollutionRef = useRef();
//   const animationIdRef = useRef();
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const initScene = async () => {
//       if (!mountRef.current) return;

//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         mountRef.current.innerHTML = '';
//         rendererRef.current.dispose();
//       }

//       try {
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
//         camera.position.z = 2.8;

//         const renderer = new THREE.WebGLRenderer({ 
//           antialias: true, 
//           alpha: true 
//         });
//         renderer.setSize(350, 350);
//         renderer.setClearColor(0x000000, 0);
//         if (renderer.outputColorSpace !== undefined) {
//           renderer.outputColorSpace = THREE.SRGBColorSpace;
//         } else {
//           renderer.outputEncoding = THREE.sRGBEncoding;
//         }
//         renderer.toneMapping = THREE.ACESFilmicToneMapping;
//         renderer.toneMappingExposure = type === 'positive' ? 1.15 : 1.1;
//         mountRef.current.appendChild(renderer.domElement);

//         const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
//         scene.add(ambientLight);
        
//         const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
//         sunLight.position.set(5, 3, 5);
//         scene.add(sunLight);

//         const rimLight = new THREE.DirectionalLight(0x88aaff, 0.35);
//         rimLight.position.set(-4, -2, -5);
//         scene.add(rimLight);

//         const textureLoader = new THREE.TextureLoader();
//         let earthTexture;
//         const canvas = document.createElement('canvas');
//         canvas.width = 2048;
//         canvas.height = 1024;
//         const ctx = canvas.getContext('2d');
        
//         // Make negative path much muddier and polluted based on impact
//         const pollutionFactor = type === 'negative' ? (impact.pollutionLevel / 100) : 0;
//         const oceanColor = type === 'positive' ? '#0d47a1' : `rgb(${26 + pollutionFactor * 40}, ${35 + pollutionFactor * 30}, ${46 + pollutionFactor * 20})`;
//         ctx.fillStyle = oceanColor;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         const landColor = type === 'positive' ? '#2e7d32' : `rgb(${121 - pollutionFactor * 40}, ${69 - pollutionFactor * 20}, ${48 - pollutionFactor * 20})`;
//         ctx.fillStyle = landColor;
        
//         // NORTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(150, 200);
//         ctx.lineTo(200, 180);
//         ctx.lineTo(280, 220);
//         ctx.lineTo(350, 250);
//         ctx.lineTo(400, 300);
//         ctx.lineTo(450, 380);
//         ctx.lineTo(420, 450);
//         ctx.lineTo(380, 480);
//         ctx.lineTo(340, 500);
//         ctx.lineTo(320, 510);
//         ctx.lineTo(200, 450);
//         ctx.lineTo(150, 380);
//         ctx.lineTo(120, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(350, 520);
//         ctx.lineTo(400, 540);
//         ctx.lineTo(430, 580);
//         ctx.lineTo(440, 650);
//         ctx.lineTo(430, 720);
//         ctx.lineTo(400, 760);
//         ctx.lineTo(360, 780);
//         ctx.lineTo(320, 770);
//         ctx.lineTo(300, 730);
//         ctx.lineTo(290, 670);
//         ctx.lineTo(300, 600);
//         ctx.lineTo(320, 550);
//         ctx.closePath();
//         ctx.fill();
        
//         // EUROPE
//         ctx.beginPath();
//         ctx.moveTo(900, 240);
//         ctx.lineTo(950, 220);
//         ctx.lineTo(1000, 230);
//         ctx.lineTo(1050, 260);
//         ctx.lineTo(1070, 300);
//         ctx.lineTo(1060, 340);
//         ctx.lineTo(1020, 360);
//         ctx.lineTo(970, 350);
//         ctx.lineTo(930, 320);
//         ctx.lineTo(910, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // AFRICA
//         ctx.beginPath();
//         ctx.moveTo(970, 380);
//         ctx.lineTo(1050, 370);
//         ctx.lineTo(1120, 390);
//         ctx.lineTo(1150, 420);
//         ctx.lineTo(1160, 480);
//         ctx.lineTo(1155, 540);
//         ctx.lineTo(1145, 600);
//         ctx.lineTo(1130, 650);
//         ctx.lineTo(1100, 690);
//         ctx.lineTo(1060, 710);
//         ctx.lineTo(1010, 715);
//         ctx.lineTo(970, 700);
//         ctx.lineTo(950, 660);
//         ctx.lineTo(945, 600);
//         ctx.lineTo(950, 540);
//         ctx.lineTo(960, 480);
//         ctx.lineTo(965, 420);
//         ctx.closePath();
//         ctx.fill();
        
//         // ASIA
//         ctx.beginPath();
//         ctx.moveTo(1100, 200);
//         ctx.lineTo(1300, 180);
//         ctx.lineTo(1500, 200);
//         ctx.lineTo(1650, 230);
//         ctx.lineTo(1720, 270);
//         ctx.lineTo(1750, 320);
//         ctx.lineTo(1760, 380);
//         ctx.lineTo(1740, 440);
//         ctx.lineTo(1700, 480);
//         ctx.lineTo(1640, 500);
//         ctx.lineTo(1560, 490);
//         ctx.lineTo(1480, 470);
//         ctx.lineTo(1400, 440);
//         ctx.lineTo(1320, 400);
//         ctx.lineTo(1260, 350);
//         ctx.lineTo(1200, 300);
//         ctx.lineTo(1150, 250);
//         ctx.closePath();
//         ctx.fill();
        
//         // INDIA
//         ctx.beginPath();
//         ctx.moveTo(1360, 460);
//         ctx.lineTo(1420, 450);
//         ctx.lineTo(1460, 480);
//         ctx.lineTo(1470, 530);
//         ctx.lineTo(1465, 580);
//         ctx.lineTo(1445, 610);
//         ctx.lineTo(1410, 615);
//         ctx.lineTo(1370, 600);
//         ctx.lineTo(1345, 560);
//         ctx.lineTo(1340, 510);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTHEAST ASIA
//         ctx.beginPath();
//         ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // AUSTRALIA
//         ctx.beginPath();
//         ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // GREENLAND
//         ctx.beginPath();
//         ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // UK
//         ctx.beginPath();
//         ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // JAPAN
//         ctx.beginPath();
//         ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
//         ctx.fill();
        
//         // NEW ZEALAND
//         ctx.beginPath();
//         ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         ctx.fillStyle = type === 'positive' ? 'rgba(76, 175, 80, 0.3)' : `rgba(${139 - pollutionFactor * 50}, ${69 - pollutionFactor * 30}, ${19}, ${0.3 + pollutionFactor * 0.4})`;
//         for (let i = 0; i < (type === 'negative' ? 200 : 100); i++) {
//           const x = Math.random() * canvas.width;
//           const y = Math.random() * canvas.height;
//           ctx.beginPath();
//           ctx.arc(x, y, Math.random() * (type === 'negative' ? 30 : 20), 0, Math.PI * 2);
//           ctx.fill();
//         }
        
//         // Add muddy overlay for negative path
//         if (type === 'negative') {
//           ctx.fillStyle = `rgba(80, 60, 40, ${0.2 + pollutionFactor * 0.3})`;
//           ctx.fillRect(0, 0, canvas.width, canvas.height);
          
//           // Add pollution spots
//           for (let i = 0; i < pollutionFactor * 150; i++) {
//             const x = Math.random() * canvas.width;
//             const y = Math.random() * canvas.height;
//             const radius = Math.random() * 40 + 10;
//             const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
//             gradient.addColorStop(0, `rgba(60, 50, 30, ${0.3 + Math.random() * 0.3})`);
//             gradient.addColorStop(1, 'rgba(60, 50, 30, 0)');
//             ctx.fillStyle = gradient;
//             ctx.beginPath();
//             ctx.arc(x, y, radius, 0, Math.PI * 2);
//             ctx.fill();
//           }
//         }
        
//         earthTexture = new THREE.CanvasTexture(canvas);

//         const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
//         const earthMaterial = new THREE.MeshPhongMaterial({ 
//           map: earthTexture,
//           specular: new THREE.Color(type === 'positive' ? 0x222222 : 0x0a0a0a),
//           shininess: type === 'positive' ? 65 : 15
//         });
        
//         if (type === 'positive') {
//           earthMaterial.emissive = new THREE.Color(0x0a2a1a);
//           earthMaterial.emissiveIntensity = 0.18;
//         } else {
//           // Make negative earth look dull and polluted
//           earthMaterial.emissive = new THREE.Color(0x1a1410);
//           earthMaterial.emissiveIntensity = 0.05;
//         }
        
//         const earth = new THREE.Mesh(earthGeometry, earthMaterial);
//         earthRef.current = earth;
//         scene.add(earth);

//         textureLoader.load(
//           'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
//           (texture) => {
//             if (earthRef.current) {
//               const mat = earthRef.current.material;
//               mat.map = texture;
//               mat.needsUpdate = true;
//             }
//           },
//           undefined,
//           () => {
//             textureLoader.load(
//               'https://unpkg.com/three@0.128.0/examples/textures/planets/earth_atmos_2048.jpg',
//               (texture) => {
//                 if (earthRef.current) {
//                   const mat = earthRef.current.material;
//                   mat.map = texture;
//                   mat.needsUpdate = true;
//                 }
//               }
//             );
//           }
//         );

//         const createCloudsTexture = () => {
//           const canvas = document.createElement('canvas');
//           canvas.width = 2048;
//           canvas.height = 1024;
//           const ctx = canvas.getContext('2d');
          
//           ctx.fillStyle = 'rgba(0, 0, 0, 0)';
//           ctx.fillRect(0, 0, canvas.width, canvas.height);
          
//           if (type === 'positive') {
//             // Clean white clouds for sustainable path
//             const cloudCount = 24;
//             const baseOpacity = 0.15;
//             const cloudColor = 'rgba(255, 255, 255, ';
            
//             for (let i = 0; i < cloudCount; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const radius = 15 + Math.random() * 40;
//               const opacity = baseOpacity + Math.random() * 0.1;
              
//               const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//               grad.addColorStop(0, cloudColor + opacity + ')');
//               grad.addColorStop(1, cloudColor + '0)');
//               ctx.fillStyle = grad;
//               ctx.beginPath();
//               ctx.arc(x, y, radius, 0, Math.PI * 2);
//               ctx.fill();
              
//               const puffs = 2 + Math.floor(Math.random() * 3);
//               for (let j = 0; j < puffs; j++) {
//                 const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
//                 const distance = radius * 0.6;
//                 const puffX = x + Math.cos(angle) * distance;
//                 const puffY = y + Math.sin(angle) * distance;
//                 const puffRadius = radius * (0.35 + Math.random() * 0.25);
                
//                 const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//                 puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
//                 puffGrad.addColorStop(1, cloudColor + '0)');
//                 ctx.fillStyle = puffGrad;
//                 ctx.beginPath();
//                 ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//                 ctx.fill();
//               }
//             }
//           } else {
//             // Dirty, polluted clouds for current path - mapped to CO2 and time
//             const cloudCount = Math.floor(40 + pollutionFactor * 100);
//             const baseOpacity = 0.4 + pollutionFactor * 0.35;
            
//             // Mix of gray, brown, and yellow tones for pollution
//             const pollutionColors = [
//               `rgba(${140 - pollutionFactor * 40}, ${130 - pollutionFactor * 40}, ${110 - pollutionFactor * 50}, `,
//               `rgba(${120 - pollutionFactor * 30}, ${110 - pollutionFactor * 30}, ${90 - pollutionFactor * 40}, `,
//               `rgba(${100 - pollutionFactor * 20}, ${95 - pollutionFactor * 25}, ${70 - pollutionFactor * 30}, `,
//             ];
            
//             for (let i = 0; i < cloudCount; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const radius = 25 + Math.random() * 70;
//               const opacity = baseOpacity + Math.random() * 0.15;
//               const cloudColor = pollutionColors[Math.floor(Math.random() * pollutionColors.length)];
              
//               const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//               grad.addColorStop(0, cloudColor + opacity + ')');
//               grad.addColorStop(0.6, cloudColor + (opacity * 0.5) + ')');
//               grad.addColorStop(1, cloudColor + '0)');
//               ctx.fillStyle = grad;
//               ctx.beginPath();
//               ctx.arc(x, y, radius, 0, Math.PI * 2);
//               ctx.fill();
              
//               // Add irregular puffs for rough appearance
//               const puffs = 3 + Math.floor(Math.random() * 4);
//               for (let j = 0; j < puffs; j++) {
//                 const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.8;
//                 const distance = radius * (0.5 + Math.random() * 0.3);
//                 const puffX = x + Math.cos(angle) * distance;
//                 const puffY = y + Math.sin(angle) * distance;
//                 const puffRadius = radius * (0.4 + Math.random() * 0.3);
                
//                 const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//                 puffGrad.addColorStop(0, cloudColor + (opacity * 0.85) + ')');
//                 puffGrad.addColorStop(1, cloudColor + '0)');
//                 ctx.fillStyle = puffGrad;
//                 ctx.beginPath();
//                 ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//                 ctx.fill();
//               }
//             }
            
//             // Add smog streaks
//             for (let i = 0; i < pollutionFactor * 30; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const width = 100 + Math.random() * 200;
//               const height = 20 + Math.random() * 40;
              
//               ctx.fillStyle = `rgba(80, 70, 50, ${0.15 + pollutionFactor * 0.15})`;
//               ctx.fillRect(x, y, width, height);
//             }
//           }
          
//           return new THREE.CanvasTexture(canvas);
//         };

//         const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
//         const cloudsTexture = createCloudsTexture();
//         const cloudsMaterial = new THREE.MeshPhongMaterial({ 
//           map: cloudsTexture,
//           transparent: true,
//           opacity: type === 'positive' ? 0.45 : 0.85 + pollutionFactor * 0.15,
//           depthWrite: false
//         });
//         const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
//         cloudsRef.current = clouds;
//         scene.add(clouds);

//         const atmosphereGeometry = new THREE.SphereGeometry(1.15, 32, 32);
//         const atmosphereMaterial = new THREE.ShaderMaterial({
//           vertexShader: `
//             varying vec3 vNormal;
//             void main() {
//               vNormal = normalize(normalMatrix * normal);
//               gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//             }
//           `,
//           fragmentShader: `
//             varying vec3 vNormal;
//             uniform vec3 glowColor;
//             uniform float intensity;
//             void main() {
//               float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
//               gl_FragColor = vec4(glowColor, glow * intensity);
//             }
//           `,
//           uniforms: {
//             glowColor: {
//               value: new THREE.Color(type === 'negative' ? 0xff4444 : 0x88ccff)
//             },
//             intensity: {
//               value: type === 'negative' ? (0.8 + (impact.pollutionLevel / 100) * 0.4) : 0.35
//             }
//           },
//           side: THREE.BackSide,
//           blending: THREE.AdditiveBlending,
//           transparent: true
//         });
//         const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
//         atmosphereRef.current = atmosphere;
//         scene.add(atmosphere);

//         const createIceCap = (isNorth) => {
//           const iceSize = Math.max(0.15, 0.35 - (impact.iceLoss / 100) * 0.25);
//           let iceOpacity = Math.max(0.2, 1 - impact.iceLoss / 100);
//           if (type === 'positive') iceOpacity = Math.min(1, iceOpacity * 1.1);
          
//           const iceGeometry = new THREE.SphereGeometry(
//             1.01,
//             32,
//             16,
//             0,
//             Math.PI * 2,
//             isNorth ? 0 : Math.PI - 0.5,
//             0.5
//           );
          
//           const iceMaterial = new THREE.MeshPhongMaterial({ 
//             color: 0xffffff,
//             transparent: true,
//             opacity: iceOpacity,
//             emissive: 0xddeeff,
//             emissiveIntensity: type === 'positive' ? 0.35 : 0.2,
//             shininess: 150
//           });
          
//           const ice = new THREE.Mesh(iceGeometry, iceMaterial);
          
//           let scale = Math.max(0.3, 1 - (impact.iceLoss / 100) * 0.7);
//           if (type === 'positive') scale = Math.min(1.15, scale + 0.1);
//           ice.scale.set(scale, scale, scale);
          
//           return ice;
//         };

//         const northIce = createIceCap(true);
//         const southIce = createIceCap(false);
//         iceCapsRef.current = { north: northIce, south: southIce };
//         scene.add(northIce, southIce);

//         if (type === 'positive') {
//           const makeHalo = (isNorth) => {
//             const haloGeometry = new THREE.SphereGeometry(
//               1.08,
//               32,
//               8,
//               0,
//               Math.PI * 2,
//               isNorth ? 0 : Math.PI - 0.3,
//               0.3
//             );
//             const haloMaterial = new THREE.MeshBasicMaterial({
//               color: 0xffffff,
//               transparent: true,
//               opacity: 0.15,
//               blending: THREE.AdditiveBlending,
//               depthWrite: false
//             });
//             return new THREE.Mesh(haloGeometry, haloMaterial);
//           };
//           const northHalo = makeHalo(true);
//           const southHalo = makeHalo(false);
//           scene.add(northHalo, southHalo);
//           iceCapsRef.current.northHalo = northHalo;
//           iceCapsRef.current.southHalo = southHalo;
//         }

//         if (type === 'negative' && impact.pollutionLevel > 5) {
//           // Create smog/dust layer instead of particles to avoid diamond effect
//           const smogGeometry = new THREE.SphereGeometry(1.025, 32, 32);
//           const smogCanvas = document.createElement('canvas');
//           smogCanvas.width = 1024;
//           smogCanvas.height = 512;
//           const smogCtx = smogCanvas.getContext('2d');
          
//           smogCtx.fillStyle = 'rgba(0, 0, 0, 0)';
//           smogCtx.fillRect(0, 0, smogCanvas.width, smogCanvas.height);
          
//           // Create dusty, smog-like texture
//           const smogIntensity = impact.pollutionLevel / 100;
//           const smogPatchCount = Math.floor(smogIntensity * 80);
          
//           for (let i = 0; i < smogPatchCount; i++) {
//             const x = Math.random() * smogCanvas.width;
//             const y = Math.random() * smogCanvas.height;
//             const radius = 30 + Math.random() * 60;
//             const opacity = 0.1 + Math.random() * 0.2;
            
//             const gradient = smogCtx.createRadialGradient(x, y, 0, x, y, radius);
//             gradient.addColorStop(0, `rgba(${90 - smogIntensity * 20}, ${75 - smogIntensity * 15}, ${50 - smogIntensity * 10}, ${opacity})`);
//             gradient.addColorStop(0.5, `rgba(${80 - smogIntensity * 15}, ${70 - smogIntensity * 15}, ${45 - smogIntensity * 10}, ${opacity * 0.5})`);
//             gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
//             smogCtx.fillStyle = gradient;
//             smogCtx.beginPath();
//             smogCtx.arc(x, y, radius, 0, Math.PI * 2);
//             smogCtx.fill();
//           }
          
//           const smogTexture = new THREE.CanvasTexture(smogCanvas);
//           const smogMaterial = new THREE.MeshPhongMaterial({
//             map: smogTexture,
//             transparent: true,
//             opacity: 0.6 + smogIntensity * 0.3,
//             depthWrite: false,
//             side: THREE.DoubleSide
//           });
          
//           const smog = new THREE.Mesh(smogGeometry, smogMaterial);
//           pollutionRef.current = smog;
//           scene.add(smog);
//         }

//         if (impact.seaLevelRise > 1) {
//           const seaGeometry = new THREE.SphereGeometry(1.005, 32, 32);
//           const seaMaterial = new THREE.MeshPhongMaterial({
//             color: 0x3b82f6,
//             transparent: true,
//             opacity: Math.min(0.3, impact.seaLevelRise / 30),
//             side: THREE.FrontSide
//           });
//           const seaLevel = new THREE.Mesh(seaGeometry, seaMaterial);
//           scene.add(seaLevel);
//         }

//         sceneRef.current = scene;
//         rendererRef.current = renderer;
//         cameraRef.current = camera;
//         setIsLoading(false);

//         let time = 0;
//         const animate = () => {
//           animationIdRef.current = requestAnimationFrame(animate);
          
//           if (isPlaying) {
//             time += 0.001;
            
//             // Both globes rotate at same speed
//             const speedFactor = 1;
            
//             if (earthRef.current) {
//               earthRef.current.rotation.y += 0.002 * speedFactor;
//             }
            
//             if (cloudsRef.current) {
//               cloudsRef.current.rotation.y += 0.003 * speedFactor;
//             }
            
//             if (iceCapsRef.current) {
//               iceCapsRef.current.north.rotation.y += 0.002 * speedFactor;
//               iceCapsRef.current.south.rotation.y += 0.002 * speedFactor;
//               if (iceCapsRef.current.northHalo) {
//                 iceCapsRef.current.northHalo.rotation.y += 0.002 * speedFactor;
//               }
//               if (iceCapsRef.current.southHalo) {
//                 iceCapsRef.current.southHalo.rotation.y += 0.002 * speedFactor;
//               }
//             }
            
//             if (pollutionRef.current) {
//               pollutionRef.current.rotation.y += 0.0015 * speedFactor;
//               // Add subtle drift to smog layer
//               pollutionRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;
//             }
            
//             // Add wobble effect for negative globe based on pollution
//             if (type === 'negative' && earthRef.current) {
//               const wobbleIntensity = (impact.pollutionLevel / 100) * 0.015;
//               earthRef.current.rotation.x = Math.sin(time * 2) * wobbleIntensity;
//             }
//           }
          
//           renderer.render(scene, camera);
//         };
        
//         animate();

//       } catch (err) {
//         console.error('Globe error:', err);
//         setError(err.message);
//         setIsLoading(false);
//       }
//     };

//     initScene();

//     return () => {
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         rendererRef.current.dispose();
//       }
//     };
//   }, [impact, type, isPlaying, rotationSpeed]);

//   return (
//     <div style={{ 
//       position: 'relative', 
//       width: '350px', 
//       height: '350px',
//       margin: '0 auto'
//     }}>
//       {isLoading && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: palette.fern,
//           fontSize: '1.2rem'
//         }}>
//           Loading...
//         </div>
//       )}
//       {error && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: '#ef4444',
//           fontSize: '1rem',
//           textAlign: 'center'
//         }}>
//           Error: {error}
//         </div>
//       )}
//       <div ref={mountRef} />
//     </div>
//   );
// };

// const ClimateSimulation = () => {
//   const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
//   const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [rotationSpeed, setRotationSpeed] = useState(1);

//   useEffect(() => {
//     // Both globes rotate at the same speed
//     setRotationSpeed(1);
//   }, [userCarbonFootprint]);

//   const getClimateImpact = (footprint, timeframe) => {
//     const multiplier = footprint / 15;
//     const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
//     return {
//       iceLoss: Math.min(95, multiplier * yearMultiplier * 2.5),
//       seaLevelRise: Math.min(60, multiplier * yearMultiplier * 0.8),
//       temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.15),
//       pollutionLevel: Math.min(100, multiplier * yearMultiplier * 4),
//     };
//   };

//   const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
//   const sustainableImpact = getClimateImpact(3, selectedTimeframe);

//   const timeframes = [
//     { value: '1year', label: '1 Year', icon: '📅' },
//     { value: '10year', label: '10 Years', icon: '📆' },
//     { value: '100year', label: '100 Years', icon: '🗓️' }
//   ];

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: palette.deepForest,
//       color: 'white',
//       padding: '2rem',
//       fontFamily: 'system-ui, -apple-system, sans-serif'
//     }}>
//       <div style={{
//         textAlign: 'center',
//         marginBottom: '2rem',
//         padding: '1rem'
//       }}>
//         <h1 style={{
//           fontSize: '3rem',
//           fontWeight: '800',
//           background: `linear-gradient(135deg, ${palette.lightGreen} 0%, ${palette.fern} 100%)`,
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent',
//           marginBottom: '1rem'
//         }}>
//           🌍 Climate Impact Simulation
//         </h1>
//         <p style={{
//           fontSize: '1.25rem',
//           color: palette.lightGreen,
//           opacity: 0.9
//         }}>
//           See how your carbon footprint affects our planet's future
//         </p>
//       </div>

//       <div style={{
//         maxWidth: '800px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             ⏰ Timeframe
//           </h3>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'center',
//             gap: '1rem',
//             flexWrap: 'wrap'
//           }}>
//             {timeframes.map((tf) => (
//               <button
//                 key={tf.value}
//                 onClick={() => setSelectedTimeframe(tf.value)}
//                 style={{
//                   padding: '1rem 1.5rem',
//                   border: selectedTimeframe === tf.value ? `2px solid ${palette.fern}` : '2px solid transparent',
//                   borderRadius: '12px',
//                   background: selectedTimeframe === tf.value 
//                     ? palette.fern
//                     : 'rgba(30, 41, 59, 0.5)',
//                   color: selectedTimeframe === tf.value ? 'white' : palette.lightGreen,
//                   fontSize: '1rem',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   boxShadow: selectedTimeframe === tf.value ? `0 8px 20px ${palette.pine}80` : 'none'
//                 }}
//               >
//                 <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>{tf.icon}</span>
//                 {tf.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             🏭 Your Annual Carbon Footprint
//           </h3>
//           <input
//             type="range"
//             min="3"
//             max="50"
//             value={userCarbonFootprint}
//             onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
//             style={{
//               width: '100%',
//               height: '12px',
//               borderRadius: '6px',
//               background: `linear-gradient(to right, ${palette.fern} 0%, #eab308 50%, #ef4444 100%)`,
//               outline: 'none',
//               cursor: 'pointer'
//             }}
//           />
//           <div style={{
//             textAlign: 'center',
//             marginTop: '1rem'
//           }}>
//             <span style={{
//               fontSize: '3rem',
//               fontWeight: '700',
//               color: '#ef4444'
//             }}>
//               {userCarbonFootprint}
//             </span>
//             <span style={{
//               fontSize: '1.25rem',
//               color: palette.lightGreen,
//               marginLeft: '0.5rem'
//             }}>
//               tons CO₂/year
//             </span>
//           </div>
//         </div>

//         <button 
//           onClick={() => setIsPlaying(!isPlaying)}
//           style={{
//             display: 'block',
//             margin: '2rem auto 0',
//             padding: '1rem 2rem',
//             fontSize: '1.25rem',
//             fontWeight: '600',
//             color: 'white',
//             background: `linear-gradient(135deg, ${palette.fern} 0%, ${palette.pine} 100%)`,
//             border: 'none',
//             borderRadius: '12px',
//             cursor: 'pointer',
//             transition: 'all 0.3s ease'
//           }}
//         >
//           {isPlaying ? '⏸️ Pause' : '▶️ Play'} Rotation
//         </button>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
//         gap: '3rem',
//         maxWidth: '1200px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.3) 0%, rgba(153, 27, 27, 0.2) 100%)',
//           border: '2px solid rgba(239, 68, 68, 0.3)'
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: '#fca5a5'
//           }}>
//             🔥 Current Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived like you ({userCarbonFootprint} tons/year)
//           </p>
          
//           <ClimateGlobe impact={currentImpact} type="negative" isPlaying={isPlaying} rotationSpeed={rotationSpeed} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${currentImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${currentImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${currentImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${currentImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: 'rgba(239, 68, 68, 0.2)',
//                 border: '1px solid rgba(239, 68, 68, 0.4)'
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: '#fca5a5'
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: `linear-gradient(135deg, ${palette.pine}50 0%, ${palette.forest}40 100%)`,
//           border: `2px solid ${palette.fern}50`
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: palette.lightGreen
//           }}>
//             🌱 Sustainable Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived sustainably (3 tons/year)
//           </p>
          
//           <ClimateGlobe impact={sustainableImpact} type="positive" isPlaying={isPlaying} rotationSpeed={1} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${sustainableImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${sustainableImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${sustainableImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${sustainableImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: `${palette.fern}30`,
//                 border: `1px solid ${palette.fern}60`
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: palette.lightGreen
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={{
//         maxWidth: '900px',
//         margin: '0 auto',
//         padding: '2rem',
//         background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`,
//         borderRadius: '20px',
//         border: `2px solid ${palette.sage}30`
//       }}>
//         <h3 style={{
//           fontSize: '2rem',
//           textAlign: 'center',
//           marginBottom: '2rem',
//           color: palette.cream
//         }}>
//           📊 Your Impact vs. Sustainable Living
//         </h3>
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1.5rem',
//           marginBottom: '2rem'
//         }}>
//           {[
//             { label: 'Ice Saved', value: `${(currentImpact.iceLoss - sustainableImpact.iceLoss).toFixed(1)}%` },
//             { label: 'Temperature Reduced', value: `${(currentImpact.temperatureRise - sustainableImpact.temperatureRise).toFixed(1)}°C` },
//             { label: 'Sea Level Prevented', value: `${(currentImpact.seaLevelRise - sustainableImpact.seaLevelRise).toFixed(1)}m` },
//             { label: 'Pollution Reduced', value: `${(currentImpact.pollutionLevel - sustainableImpact.pollutionLevel).toFixed(0)}%` }
//           ].map((item, i) => (
//             <div key={i} style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               padding: '1.5rem',
//               background: `${palette.deepForest}80`,
//               borderRadius: '12px',
//               border: `1px solid ${palette.sage}30`
//             }}>
//               <div style={{
//                 fontSize: '0.875rem',
//                 opacity: 0.8,
//                 marginBottom: '0.5rem',
//                 textAlign: 'center',
//                 color: palette.sage
//               }}>
//                 {item.label}
//               </div>
//               <div style={{
//                 fontSize: '1.75rem',
//                 fontWeight: '700',
//                 color: palette.lightGreen
//               }}>
//                 {item.value}
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div style={{
//           textAlign: 'center',
//           padding: '1.5rem',
//           background: `${palette.fern}30`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.fern}50`
//         }}>
//           <p style={{
//             fontSize: '1.125rem',
//             margin: 0,
//             color: palette.cream
//           }}>
//             💡 Every ton of CO₂ you save makes a visible difference. Start your sustainability journey today!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ClimateSimulation;

// import React, { useState, useEffect, useRef } from 'react';
// import * as THREE from 'three';

// // Color palette - matching all other pages
// const palette = {
//   cream: '#f5f3ed',
//   lightGreen: '#a3b18a',
//   sage: '#88a382',
//   fern: '#588157',
//   pine: '#3a5a40',
//   forest: '#344e41',
//   deepForest: '#2d4333'
// };

// const ClimateGlobe = ({ impact, type, isPlaying, rotationSpeed }) => {
//   const mountRef = useRef();
//   const sceneRef = useRef();
//   const rendererRef = useRef();
//   const cameraRef = useRef();
//   const earthRef = useRef();
//   const cloudsRef = useRef();
//   const atmosphereRef = useRef();
//   const iceCapsRef = useRef();
//   const pollutionRef = useRef();
//   const animationIdRef = useRef();
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const initScene = async () => {
//       if (!mountRef.current) return;

//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         mountRef.current.innerHTML = '';
//         rendererRef.current.dispose();
//       }

//       try {
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
//         camera.position.z = 2.8;

//         const renderer = new THREE.WebGLRenderer({ 
//           antialias: true, 
//           alpha: true 
//         });
//         renderer.setSize(350, 350);
//         renderer.setClearColor(0x000000, 0);
//         if (renderer.outputColorSpace !== undefined) {
//           renderer.outputColorSpace = THREE.SRGBColorSpace;
//         } else {
//           renderer.outputEncoding = THREE.sRGBEncoding;
//         }
//         renderer.toneMapping = THREE.ACESFilmicToneMapping;
//         renderer.toneMappingExposure = type === 'positive' ? 1.15 : 1.1;
//         mountRef.current.appendChild(renderer.domElement);

//         const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
//         scene.add(ambientLight);
        
//         const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
//         sunLight.position.set(5, 3, 5);
//         scene.add(sunLight);

//         const rimLight = new THREE.DirectionalLight(0x88aaff, 0.35);
//         rimLight.position.set(-4, -2, -5);
//         scene.add(rimLight);

//         const textureLoader = new THREE.TextureLoader();
//         let earthTexture;
//         const canvas = document.createElement('canvas');
//         canvas.width = 2048;
//         canvas.height = 1024;
//         const ctx = canvas.getContext('2d');
        
//         // Make negative path much muddier and polluted based on impact
//         const pollutionFactor = type === 'negative' ? (impact.pollutionLevel / 100) : 0;
//         const oceanColor = type === 'positive' ? '#0d47a1' : `rgb(${26 + pollutionFactor * 40}, ${35 + pollutionFactor * 30}, ${46 + pollutionFactor * 20})`;
//         ctx.fillStyle = oceanColor;
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
        
//         const landColor = type === 'positive' ? '#2e7d32' : `rgb(${121 - pollutionFactor * 40}, ${69 - pollutionFactor * 20}, ${48 - pollutionFactor * 20})`;
//         ctx.fillStyle = landColor;
        
//         // NORTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(150, 200);
//         ctx.lineTo(200, 180);
//         ctx.lineTo(280, 220);
//         ctx.lineTo(350, 250);
//         ctx.lineTo(400, 300);
//         ctx.lineTo(450, 380);
//         ctx.lineTo(420, 450);
//         ctx.lineTo(380, 480);
//         ctx.lineTo(340, 500);
//         ctx.lineTo(320, 510);
//         ctx.lineTo(200, 450);
//         ctx.lineTo(150, 380);
//         ctx.lineTo(120, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTH AMERICA
//         ctx.beginPath();
//         ctx.moveTo(350, 520);
//         ctx.lineTo(400, 540);
//         ctx.lineTo(430, 580);
//         ctx.lineTo(440, 650);
//         ctx.lineTo(430, 720);
//         ctx.lineTo(400, 760);
//         ctx.lineTo(360, 780);
//         ctx.lineTo(320, 770);
//         ctx.lineTo(300, 730);
//         ctx.lineTo(290, 670);
//         ctx.lineTo(300, 600);
//         ctx.lineTo(320, 550);
//         ctx.closePath();
//         ctx.fill();
        
//         // EUROPE
//         ctx.beginPath();
//         ctx.moveTo(900, 240);
//         ctx.lineTo(950, 220);
//         ctx.lineTo(1000, 230);
//         ctx.lineTo(1050, 260);
//         ctx.lineTo(1070, 300);
//         ctx.lineTo(1060, 340);
//         ctx.lineTo(1020, 360);
//         ctx.lineTo(970, 350);
//         ctx.lineTo(930, 320);
//         ctx.lineTo(910, 280);
//         ctx.closePath();
//         ctx.fill();
        
//         // AFRICA
//         ctx.beginPath();
//         ctx.moveTo(970, 380);
//         ctx.lineTo(1050, 370);
//         ctx.lineTo(1120, 390);
//         ctx.lineTo(1150, 420);
//         ctx.lineTo(1160, 480);
//         ctx.lineTo(1155, 540);
//         ctx.lineTo(1145, 600);
//         ctx.lineTo(1130, 650);
//         ctx.lineTo(1100, 690);
//         ctx.lineTo(1060, 710);
//         ctx.lineTo(1010, 715);
//         ctx.lineTo(970, 700);
//         ctx.lineTo(950, 660);
//         ctx.lineTo(945, 600);
//         ctx.lineTo(950, 540);
//         ctx.lineTo(960, 480);
//         ctx.lineTo(965, 420);
//         ctx.closePath();
//         ctx.fill();
        
//         // ASIA
//         ctx.beginPath();
//         ctx.moveTo(1100, 200);
//         ctx.lineTo(1300, 180);
//         ctx.lineTo(1500, 200);
//         ctx.lineTo(1650, 230);
//         ctx.lineTo(1720, 270);
//         ctx.lineTo(1750, 320);
//         ctx.lineTo(1760, 380);
//         ctx.lineTo(1740, 440);
//         ctx.lineTo(1700, 480);
//         ctx.lineTo(1640, 500);
//         ctx.lineTo(1560, 490);
//         ctx.lineTo(1480, 470);
//         ctx.lineTo(1400, 440);
//         ctx.lineTo(1320, 400);
//         ctx.lineTo(1260, 350);
//         ctx.lineTo(1200, 300);
//         ctx.lineTo(1150, 250);
//         ctx.closePath();
//         ctx.fill();
        
//         // INDIA
//         ctx.beginPath();
//         ctx.moveTo(1360, 460);
//         ctx.lineTo(1420, 450);
//         ctx.lineTo(1460, 480);
//         ctx.lineTo(1470, 530);
//         ctx.lineTo(1465, 580);
//         ctx.lineTo(1445, 610);
//         ctx.lineTo(1410, 615);
//         ctx.lineTo(1370, 600);
//         ctx.lineTo(1345, 560);
//         ctx.lineTo(1340, 510);
//         ctx.closePath();
//         ctx.fill();
        
//         // SOUTHEAST ASIA
//         ctx.beginPath();
//         ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // AUSTRALIA
//         ctx.beginPath();
//         ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // GREENLAND
//         ctx.beginPath();
//         ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // UK
//         ctx.beginPath();
//         ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         // JAPAN
//         ctx.beginPath();
//         ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
//         ctx.fill();
        
//         // NEW ZEALAND
//         ctx.beginPath();
//         ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
//         ctx.fill();
        
//         ctx.fillStyle = type === 'positive' ? 'rgba(76, 175, 80, 0.3)' : `rgba(${139 - pollutionFactor * 50}, ${69 - pollutionFactor * 30}, ${19}, ${0.3 + pollutionFactor * 0.4})`;
//         for (let i = 0; i < (type === 'negative' ? 200 : 100); i++) {
//           const x = Math.random() * canvas.width;
//           const y = Math.random() * canvas.height;
//           ctx.beginPath();
//           ctx.arc(x, y, Math.random() * (type === 'negative' ? 30 : 20), 0, Math.PI * 2);
//           ctx.fill();
//         }
        
//         // Add muddy overlay for negative path
//         if (type === 'negative') {
//           ctx.fillStyle = `rgba(80, 60, 40, ${0.2 + pollutionFactor * 0.3})`;
//           ctx.fillRect(0, 0, canvas.width, canvas.height);
          
//           // Add pollution spots
//           for (let i = 0; i < pollutionFactor * 150; i++) {
//             const x = Math.random() * canvas.width;
//             const y = Math.random() * canvas.height;
//             const radius = Math.random() * 40 + 10;
//             const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
//             gradient.addColorStop(0, `rgba(60, 50, 30, ${0.3 + Math.random() * 0.3})`);
//             gradient.addColorStop(1, 'rgba(60, 50, 30, 0)');
//             ctx.fillStyle = gradient;
//             ctx.beginPath();
//             ctx.arc(x, y, radius, 0, Math.PI * 2);
//             ctx.fill();
//           }
//         }
        
//         earthTexture = new THREE.CanvasTexture(canvas);

//         const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
//         const earthMaterial = new THREE.MeshPhongMaterial({ 
//           map: earthTexture,
//           specular: new THREE.Color(type === 'positive' ? 0x222222 : 0x0a0a0a),
//           shininess: type === 'positive' ? 65 : 15
//         });
        
//         if (type === 'positive') {
//           earthMaterial.emissive = new THREE.Color(0x0a2a1a);
//           earthMaterial.emissiveIntensity = 0.18;
//         } else {
//           // Make negative earth look dull and polluted
//           earthMaterial.emissive = new THREE.Color(0x1a1410);
//           earthMaterial.emissiveIntensity = 0.05;
//         }
        
//         const earth = new THREE.Mesh(earthGeometry, earthMaterial);
//         earthRef.current = earth;
//         scene.add(earth);

//         textureLoader.load(
//           'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
//           (texture) => {
//             if (earthRef.current) {
//               const mat = earthRef.current.material;
//               mat.map = texture;
//               mat.needsUpdate = true;
//             }
//           },
//           undefined,
//           () => {
//             textureLoader.load(
//               'https://unpkg.com/three@0.128.0/examples/textures/planets/earth_atmos_2048.jpg',
//               (texture) => {
//                 if (earthRef.current) {
//                   const mat = earthRef.current.material;
//                   mat.map = texture;
//                   mat.needsUpdate = true;
//                 }
//               }
//             );
//           }
//         );

//         const createCloudsTexture = () => {
//           const canvas = document.createElement('canvas');
//           canvas.width = 2048;
//           canvas.height = 1024;
//           const ctx = canvas.getContext('2d');
          
//           ctx.fillStyle = 'rgba(0, 0, 0, 0)';
//           ctx.fillRect(0, 0, canvas.width, canvas.height);
          
//           if (type === 'positive') {
//             // Clean white clouds for sustainable path
//             const cloudCount = 24;
//             const baseOpacity = 0.15;
//             const cloudColor = 'rgba(255, 255, 255, ';
            
//             for (let i = 0; i < cloudCount; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const radius = 15 + Math.random() * 40;
//               const opacity = baseOpacity + Math.random() * 0.1;
              
//               const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//               grad.addColorStop(0, cloudColor + opacity + ')');
//               grad.addColorStop(1, cloudColor + '0)');
//               ctx.fillStyle = grad;
//               ctx.beginPath();
//               ctx.arc(x, y, radius, 0, Math.PI * 2);
//               ctx.fill();
              
//               const puffs = 2 + Math.floor(Math.random() * 3);
//               for (let j = 0; j < puffs; j++) {
//                 const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
//                 const distance = radius * 0.6;
//                 const puffX = x + Math.cos(angle) * distance;
//                 const puffY = y + Math.sin(angle) * distance;
//                 const puffRadius = radius * (0.35 + Math.random() * 0.25);
                
//                 const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//                 puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
//                 puffGrad.addColorStop(1, cloudColor + '0)');
//                 ctx.fillStyle = puffGrad;
//                 ctx.beginPath();
//                 ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//                 ctx.fill();
//               }
//             }
//           } else {
//             // Dirty, polluted clouds for current path - mapped to CO2 and time
//             const cloudCount = Math.floor(40 + pollutionFactor * 100);
//             const baseOpacity = 0.4 + pollutionFactor * 0.35;
            
//             // Mix of gray, brown, and yellow tones for pollution
//             const pollutionColors = [
//               `rgba(${140 - pollutionFactor * 40}, ${130 - pollutionFactor * 40}, ${110 - pollutionFactor * 50}, `,
//               `rgba(${120 - pollutionFactor * 30}, ${110 - pollutionFactor * 30}, ${90 - pollutionFactor * 40}, `,
//               `rgba(${100 - pollutionFactor * 20}, ${95 - pollutionFactor * 25}, ${70 - pollutionFactor * 30}, `,
//             ];
            
//             for (let i = 0; i < cloudCount; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const radius = 25 + Math.random() * 70;
//               const opacity = baseOpacity + Math.random() * 0.15;
//               const cloudColor = pollutionColors[Math.floor(Math.random() * pollutionColors.length)];
              
//               const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
//               grad.addColorStop(0, cloudColor + opacity + ')');
//               grad.addColorStop(0.6, cloudColor + (opacity * 0.5) + ')');
//               grad.addColorStop(1, cloudColor + '0)');
//               ctx.fillStyle = grad;
//               ctx.beginPath();
//               ctx.arc(x, y, radius, 0, Math.PI * 2);
//               ctx.fill();
              
//               // Add irregular puffs for rough appearance
//               const puffs = 3 + Math.floor(Math.random() * 4);
//               for (let j = 0; j < puffs; j++) {
//                 const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.8;
//                 const distance = radius * (0.5 + Math.random() * 0.3);
//                 const puffX = x + Math.cos(angle) * distance;
//                 const puffY = y + Math.sin(angle) * distance;
//                 const puffRadius = radius * (0.4 + Math.random() * 0.3);
                
//                 const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
//                 puffGrad.addColorStop(0, cloudColor + (opacity * 0.85) + ')');
//                 puffGrad.addColorStop(1, cloudColor + '0)');
//                 ctx.fillStyle = puffGrad;
//                 ctx.beginPath();
//                 ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
//                 ctx.fill();
//               }
//             }
            
//             // Add smog streaks
//             for (let i = 0; i < pollutionFactor * 30; i++) {
//               const x = Math.random() * canvas.width;
//               const y = Math.random() * canvas.height;
//               const width = 100 + Math.random() * 200;
//               const height = 20 + Math.random() * 40;
              
//               ctx.fillStyle = `rgba(80, 70, 50, ${0.15 + pollutionFactor * 0.15})`;
//               ctx.fillRect(x, y, width, height);
//             }
//           }
          
//           return new THREE.CanvasTexture(canvas);
//         };

//         const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
//         const cloudsTexture = createCloudsTexture();
//         const cloudsMaterial = new THREE.MeshPhongMaterial({ 
//           map: cloudsTexture,
//           transparent: true,
//           opacity: type === 'positive' ? 0.45 : 0.85 + pollutionFactor * 0.15,
//           depthWrite: false
//         });
//         const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
//         cloudsRef.current = clouds;
//         scene.add(clouds);

//         const atmosphereGeometry = new THREE.SphereGeometry(1.15, 32, 32);
//         const atmosphereMaterial = new THREE.ShaderMaterial({
//           vertexShader: `
//             varying vec3 vNormal;
//             void main() {
//               vNormal = normalize(normalMatrix * normal);
//               gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
//             }
//           `,
//           fragmentShader: `
//             varying vec3 vNormal;
//             uniform vec3 glowColor;
//             uniform float intensity;
//             void main() {
//               float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
//               gl_FragColor = vec4(glowColor, glow * intensity);
//             }
//           `,
//           uniforms: {
//             glowColor: {
//               value: new THREE.Color(type === 'negative' ? 0xff4444 : 0x88ccff)
//             },
//             intensity: {
//               value: type === 'negative' ? (0.8 + (impact.pollutionLevel / 100) * 0.4) : 0.35
//             }
//           },
//           side: THREE.BackSide,
//           blending: THREE.AdditiveBlending,
//           transparent: true
//         });
//         const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
//         atmosphereRef.current = atmosphere;
//         scene.add(atmosphere);

//         const createIceCap = (isNorth) => {
//           const iceSize = Math.max(0.15, 0.35 - (impact.iceLoss / 100) * 0.25);
//           let iceOpacity = Math.max(0.2, 1 - impact.iceLoss / 100);
//           if (type === 'positive') iceOpacity = Math.min(1, iceOpacity * 1.1);
          
//           const iceGeometry = new THREE.SphereGeometry(
//             1.01,
//             32,
//             16,
//             0,
//             Math.PI * 2,
//             isNorth ? 0 : Math.PI - 0.5,
//             0.5
//           );
          
//           const iceMaterial = new THREE.MeshPhongMaterial({ 
//             color: 0xffffff,
//             transparent: true,
//             opacity: iceOpacity,
//             emissive: 0xddeeff,
//             emissiveIntensity: type === 'positive' ? 0.35 : 0.2,
//             shininess: 150
//           });
          
//           const ice = new THREE.Mesh(iceGeometry, iceMaterial);
          
//           let scale = Math.max(0.3, 1 - (impact.iceLoss / 100) * 0.7);
//           if (type === 'positive') scale = Math.min(1.15, scale + 0.1);
//           ice.scale.set(scale, scale, scale);
          
//           return ice;
//         };

//         const northIce = createIceCap(true);
//         const southIce = createIceCap(false);
//         iceCapsRef.current = { north: northIce, south: southIce };
//         scene.add(northIce, southIce);

//         if (type === 'positive') {
//           const makeHalo = (isNorth) => {
//             const haloGeometry = new THREE.SphereGeometry(
//               1.08,
//               32,
//               8,
//               0,
//               Math.PI * 2,
//               isNorth ? 0 : Math.PI - 0.3,
//               0.3
//             );
//             const haloMaterial = new THREE.MeshBasicMaterial({
//               color: 0xffffff,
//               transparent: true,
//               opacity: 0.15,
//               blending: THREE.AdditiveBlending,
//               depthWrite: false
//             });
//             return new THREE.Mesh(haloGeometry, haloMaterial);
//           };
//           const northHalo = makeHalo(true);
//           const southHalo = makeHalo(false);
//           scene.add(northHalo, southHalo);
//           iceCapsRef.current.northHalo = northHalo;
//           iceCapsRef.current.southHalo = southHalo;
//         }

//         if (type === 'negative' && impact.pollutionLevel > 5) {
//           // Create smog/dust layer instead of particles to avoid diamond effect
//           const smogGeometry = new THREE.SphereGeometry(1.025, 32, 32);
//           const smogCanvas = document.createElement('canvas');
//           smogCanvas.width = 1024;
//           smogCanvas.height = 512;
//           const smogCtx = smogCanvas.getContext('2d');
          
//           smogCtx.fillStyle = 'rgba(0, 0, 0, 0)';
//           smogCtx.fillRect(0, 0, smogCanvas.width, smogCanvas.height);
          
//           // Create dusty, smog-like texture
//           const smogIntensity = impact.pollutionLevel / 100;
//           const smogPatchCount = Math.floor(smogIntensity * 80);
          
//           for (let i = 0; i < smogPatchCount; i++) {
//             const x = Math.random() * smogCanvas.width;
//             const y = Math.random() * smogCanvas.height;
//             const radius = 30 + Math.random() * 60;
//             const opacity = 0.1 + Math.random() * 0.2;
            
//             const gradient = smogCtx.createRadialGradient(x, y, 0, x, y, radius);
//             gradient.addColorStop(0, `rgba(${90 - smogIntensity * 20}, ${75 - smogIntensity * 15}, ${50 - smogIntensity * 10}, ${opacity})`);
//             gradient.addColorStop(0.5, `rgba(${80 - smogIntensity * 15}, ${70 - smogIntensity * 15}, ${45 - smogIntensity * 10}, ${opacity * 0.5})`);
//             gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
//             smogCtx.fillStyle = gradient;
//             smogCtx.beginPath();
//             smogCtx.arc(x, y, radius, 0, Math.PI * 2);
//             smogCtx.fill();
//           }
          
//           const smogTexture = new THREE.CanvasTexture(smogCanvas);
//           const smogMaterial = new THREE.MeshPhongMaterial({
//             map: smogTexture,
//             transparent: true,
//             opacity: 0.6 + smogIntensity * 0.3,
//             depthWrite: false,
//             side: THREE.DoubleSide
//           });
          
//           const smog = new THREE.Mesh(smogGeometry, smogMaterial);
//           pollutionRef.current = smog;
//           scene.add(smog);
//         }

//         if (impact.seaLevelRise > 1) {
//           const seaGeometry = new THREE.SphereGeometry(1.005, 32, 32);
//           const seaMaterial = new THREE.MeshPhongMaterial({
//             color: 0x3b82f6,
//             transparent: true,
//             opacity: Math.min(0.3, impact.seaLevelRise / 30),
//             side: THREE.FrontSide
//           });
//           const seaLevel = new THREE.Mesh(seaGeometry, seaMaterial);
//           scene.add(seaLevel);
//         }

//         sceneRef.current = scene;
//         rendererRef.current = renderer;
//         cameraRef.current = camera;
//         setIsLoading(false);

//         let time = 0;
//         const animate = () => {
//           animationIdRef.current = requestAnimationFrame(animate);
          
//           if (isPlaying) {
//             time += 0.001;
            
//             // Both globes rotate at same speed
//             const speedFactor = 1;
            
//             if (earthRef.current) {
//               earthRef.current.rotation.y += 0.002 * speedFactor;
//             }
            
//             if (cloudsRef.current) {
//               cloudsRef.current.rotation.y += 0.003 * speedFactor;
//             }
            
//             if (iceCapsRef.current) {
//               iceCapsRef.current.north.rotation.y += 0.002 * speedFactor;
//               iceCapsRef.current.south.rotation.y += 0.002 * speedFactor;
//               if (iceCapsRef.current.northHalo) {
//                 iceCapsRef.current.northHalo.rotation.y += 0.002 * speedFactor;
//               }
//               if (iceCapsRef.current.southHalo) {
//                 iceCapsRef.current.southHalo.rotation.y += 0.002 * speedFactor;
//               }
//             }
            
//             if (pollutionRef.current) {
//               pollutionRef.current.rotation.y += 0.0015 * speedFactor;
//               // Add subtle drift to smog layer
//               pollutionRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;
//             }
            
//             // Add wobble effect for negative globe based on pollution
//             if (type === 'negative' && earthRef.current) {
//               const wobbleIntensity = (impact.pollutionLevel / 100) * 0.015;
//               earthRef.current.rotation.x = Math.sin(time * 2) * wobbleIntensity;
//             }
//           }
          
//           renderer.render(scene, camera);
//         };
        
//         animate();

//       } catch (err) {
//         console.error('Globe error:', err);
//         setError(err.message);
//         setIsLoading(false);
//       }
//     };

//     initScene();

//     return () => {
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         rendererRef.current.dispose();
//       }
//     };
//   }, [impact, type, isPlaying, rotationSpeed]);

//   return (
//     <div style={{ 
//       position: 'relative', 
//       width: '350px', 
//       height: '350px',
//       margin: '0 auto'
//     }}>
//       {isLoading && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: palette.fern,
//           fontSize: '1.2rem'
//         }}>
//           Loading...
//         </div>
//       )}
//       {error && (
//         <div style={{
//           position: 'absolute',
//           top: '50%',
//           left: '50%',
//           transform: 'translate(-50%, -50%)',
//           color: '#ef4444',
//           fontSize: '1rem',
//           textAlign: 'center'
//         }}>
//           Error: {error}
//         </div>
//       )}
//       <div ref={mountRef} />
//     </div>
//   );
// };

// const CO2VolumeComparison = ({ userCarbonFootprint, selectedTimeframe, isPlaying }) => {
//   const mountRef = useRef();
//   const sceneRef = useRef();
//   const rendererRef = useRef();
//   const cameraRef = useRef();
//   const earthRef = useRef();
//   const co2SphereRef = useRef();
//   const co2GasRef = useRef();
//   const animationIdRef = useRef();

//   useEffect(() => {
//     const initScene = async () => {
//       if (!mountRef.current) return;

//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         mountRef.current.innerHTML = '';
//         rendererRef.current.dispose();
//       }

//       try {
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 1000);
//         camera.position.z = 6;

//         const renderer = new THREE.WebGLRenderer({ 
//           antialias: true, 
//           alpha: true 
//         });
//         renderer.setSize(700, 350);
//         renderer.setClearColor(0x000000, 0);
//         if (renderer.outputColorSpace !== undefined) {
//           renderer.outputColorSpace = THREE.SRGBColorSpace;
//         } else {
//           renderer.outputEncoding = THREE.sRGBEncoding;
//         }
//         mountRef.current.appendChild(renderer.domElement);

//         const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
//         scene.add(ambientLight);
        
//         const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
//         sunLight.position.set(5, 3, 5);
//         scene.add(sunLight);

//         // Create Earth on the left
//         const textureLoader = new THREE.TextureLoader();
//         const canvas = document.createElement('canvas');
//         canvas.width = 2048;
//         canvas.height = 1024;
//         const ctx = canvas.getContext('2d');
        
//         ctx.fillStyle = '#0d47a1';
//         ctx.fillRect(0, 0, canvas.width, canvas.height);
//         ctx.fillStyle = '#2e7d32';
        
//         // Simplified continents
//         ctx.beginPath();
//         ctx.arc(400, 300, 150, 0, Math.PI * 2);
//         ctx.fill();
//         ctx.beginPath();
//         ctx.arc(1200, 400, 200, 0, Math.PI * 2);
//         ctx.fill();
//         ctx.beginPath();
//         ctx.arc(1600, 300, 120, 0, Math.PI * 2);
//         ctx.fill();
        
//         const earthTexture = new THREE.CanvasTexture(canvas);
//         const earthGeometry = new THREE.SphereGeometry(1, 32, 32);
//         const earthMaterial = new THREE.MeshPhongMaterial({ 
//           map: earthTexture,
//           shininess: 60
//         });
        
//         const earth = new THREE.Mesh(earthGeometry, earthMaterial);
//         earth.position.x = -2.5;
//         earthRef.current = earth;
//         scene.add(earth);

//         // Calculate CO2 volume fill percentage
//         // 1 ton of CO2 = ~509 cubic meters at standard conditions
//         // Earth volume = ~1.08 trillion cubic km
//         // Scale factor to make it visible: let's say 1 ton per year fills 0.5% of sphere
//         const yearMultiplier = selectedTimeframe === '1year' ? 1 : selectedTimeframe === '10year' ? 10 : 100;
//         const totalCO2 = userCarbonFootprint * yearMultiplier;
        
//         // Visual scaling: 1 ton = 2%, so 50 tons = 100%
//         const fillPercentage = Math.min(1, (totalCO2 / 50) * 1);

//         // Create transparent container sphere on the right
//         const containerGeometry = new THREE.SphereGeometry(1, 32, 32);
//         const containerMaterial = new THREE.MeshPhongMaterial({
//           color: 0x88ccff,
//           transparent: true,
//           opacity: 0.15,
//           side: THREE.DoubleSide,
//           shininess: 100
//         });
//         const container = new THREE.Mesh(containerGeometry, containerMaterial);
//         container.position.x = 2.5;
//         scene.add(container);

//         // Create wireframe for container
//         const wireframeGeometry = new THREE.EdgesGeometry(containerGeometry);
//         const wireframeMaterial = new THREE.LineBasicMaterial({ 
//           color: 0x4488cc, 
//           linewidth: 1 
//         });
//         const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
//         wireframe.position.x = 2.5;
//         scene.add(wireframe);

//         // Create CO2 gas/liquid inside
//         const co2Geometry = new THREE.SphereGeometry(1, 32, 32, 0, Math.PI * 2, 0, Math.PI * fillPercentage);
        
//         // Create swirling gas texture
//         const gasCanvas = document.createElement('canvas');
//         gasCanvas.width = 512;
//         gasCanvas.height = 512;
//         const gasCtx = gasCanvas.getContext('2d');
        
//         // Create gradient background
//         const gradient = gasCtx.createRadialGradient(256, 256, 0, 256, 256, 256);
//         gradient.addColorStop(0, 'rgba(255, 100, 100, 0.8)');
//         gradient.addColorStop(0.5, 'rgba(220, 80, 80, 0.6)');
//         gradient.addColorStop(1, 'rgba(180, 60, 60, 0.4)');
//         gasCtx.fillStyle = gradient;
//         gasCtx.fillRect(0, 0, 512, 512);
        
//         // Add swirl patterns
//         for (let i = 0; i < 30; i++) {
//           const x = Math.random() * 512;
//           const y = Math.random() * 512;
//           const radius = 20 + Math.random() * 40;
//           const grad = gasCtx.createRadialGradient(x, y, 0, x, y, radius);
//           grad.addColorStop(0, 'rgba(255, 120, 100, 0.4)');
//           grad.addColorStop(1, 'rgba(255, 120, 100, 0)');
//           gasCtx.fillStyle = grad;
//           gasCtx.beginPath();
//           gasCtx.arc(x, y, radius, 0, Math.PI * 2);
//           gasCtx.fill();
//         }
        
//         const gasTexture = new THREE.CanvasTexture(gasCanvas);
        
//         const co2Material = new THREE.MeshPhongMaterial({
//           color: 0xff6666,
//           map: gasTexture,
//           transparent: true,
//           opacity: 0.7,
//           side: THREE.DoubleSide,
//           emissive: 0xff3333,
//           emissiveIntensity: 0.3
//         });
        
//         const co2Gas = new THREE.Mesh(co2Geometry, co2Material);
//         co2Gas.position.x = 2.5;
//         co2Gas.rotation.x = Math.PI;
//         co2GasRef.current = co2Gas;
//         scene.add(co2Gas);

//         // Add particles floating in CO2
//         if (fillPercentage > 0.1) {
//           const particleCount = Math.floor(fillPercentage * 100);
//           const particlesGeometry = new THREE.BufferGeometry();
//           const positions = new Float32Array(particleCount * 3);
          
//           for (let i = 0; i < particleCount; i++) {
//             const theta = Math.random() * Math.PI * 2;
//             const phi = Math.random() * Math.PI * fillPercentage;
//             const radius = 0.3 + Math.random() * 0.6;
            
//             positions[i * 3] = 2.5 + radius * Math.sin(phi) * Math.cos(theta);
//             positions[i * 3 + 1] = radius * Math.cos(phi) - 0.5;
//             positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
//           }
          
//           particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          
//           const particlesMaterial = new THREE.PointsMaterial({
//             color: 0xff4444,
//             size: 0.02,
//             transparent: true,
//             opacity: 0.6
//           });
          
//           const particles = new THREE.Points(particlesGeometry, particlesMaterial);
//           co2SphereRef.current = particles;
//           scene.add(particles);
//         }

//         sceneRef.current = scene;
//         rendererRef.current = renderer;
//         cameraRef.current = camera;

//         let time = 0;
//         const animate = () => {
//           animationIdRef.current = requestAnimationFrame(animate);
          
//           if (isPlaying) {
//             time += 0.005;
            
//             if (earthRef.current) {
//               earthRef.current.rotation.y += 0.002;
//             }
            
//             if (co2GasRef.current) {
//               co2GasRef.current.rotation.y += 0.001;
//               co2GasRef.current.rotation.z = Math.sin(time) * 0.05;
//             }
            
//             if (co2SphereRef.current) {
//               co2SphereRef.current.rotation.y += 0.003;
//               // Particles float up and down
//               const positions = co2SphereRef.current.geometry.attributes.position.array;
//               for (let i = 0; i < positions.length; i += 3) {
//                 positions[i + 1] += Math.sin(time + i) * 0.001;
//               }
//               co2SphereRef.current.geometry.attributes.position.needsUpdate = true;
//             }
//           }
          
//           renderer.render(scene, camera);
//         };
        
//         animate();

//       } catch (err) {
//         console.error('CO2 Comparison error:', err);
//       }
//     };

//     initScene();

//     return () => {
//       if (animationIdRef.current) {
//         cancelAnimationFrame(animationIdRef.current);
//       }
//       if (rendererRef.current) {
//         rendererRef.current.dispose();
//       }
//     };
//   }, [userCarbonFootprint, selectedTimeframe, isPlaying]);

//   // Calculate values for display
//   const yearMultiplier = selectedTimeframe === '1year' ? 1 : selectedTimeframe === '10year' ? 10 : 100;
//   const totalCO2 = userCarbonFootprint * yearMultiplier;
//   const fillPercentage = Math.min(100, (totalCO2 / 50) * 100);
//   const co2Volume = (totalCO2 * 509).toLocaleString(); // cubic meters

//   return (
//     <div style={{
//       padding: '2rem',
//       borderRadius: '20px',
//       background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`,
//       border: `2px solid ${palette.sage}30`,
//       marginTop: '3rem'
//     }}>
//       <h3 style={{
//         fontSize: '2rem',
//         textAlign: 'center',
//         marginBottom: '1rem',
//         color: palette.cream
//       }}>
//         💨 Visualizing Your CO₂ Volume
//       </h3>
//       <p style={{
//         textAlign: 'center',
//         fontSize: '1rem',
//         opacity: 0.9,
//         marginBottom: '2rem',
//         color: palette.lightGreen
//       }}>
//         If all your CO₂ emissions were compressed into a sphere next to Earth
//       </p>

//       <div ref={mountRef} style={{ 
//         display: 'flex', 
//         justifyContent: 'center',
//         marginBottom: '2rem'
//       }} />

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//         gap: '1.5rem',
//         maxWidth: '800px',
//         margin: '0 auto'
//       }}>
//         <div style={{
//           padding: '1.5rem',
//           background: `${palette.deepForest}80`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.sage}30`,
//           textAlign: 'center'
//         }}>
//           <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>
//             Total CO₂ Produced
//           </div>
//           <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>
//             {totalCO2} tons
//           </div>
//         </div>

//         <div style={{
//           padding: '1.5rem',
//           background: `${palette.deepForest}80`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.sage}30`,
//           textAlign: 'center'
//         }}>
//           <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>
//             CO₂ Volume
//           </div>
//           <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>
//             {co2Volume} m³
//           </div>
//         </div>

//         <div style={{
//           padding: '1.5rem',
//           background: `${palette.deepForest}80`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.sage}30`,
//           textAlign: 'center'
//         }}>
//           <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>
//             Sphere Fill
//           </div>
//           <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>
//             {fillPercentage.toFixed(1)}%
//           </div>
//         </div>
//       </div>

//       <div style={{
//         marginTop: '2rem',
//         padding: '1.5rem',
//         background: `${palette.fern}30`,
//         borderRadius: '12px',
//         border: `1px solid ${palette.fern}50`,
//         textAlign: 'center'
//       }}>
//         <p style={{ fontSize: '1rem', margin: 0, color: palette.cream }}>
//           🌡️ That's enough CO₂ gas to fill {Math.floor(totalCO2 * 509 / 2500)} Olympic swimming pools!
//         </p>
//       </div>
//     </div>
//   );
// };

// const ClimateSimulation = () => {
//   const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
//   const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [rotationSpeed, setRotationSpeed] = useState(1);

//   useEffect(() => {
//     // Both globes rotate at the same speed
//     setRotationSpeed(1);
//   }, [userCarbonFootprint]);

//   const getClimateImpact = (footprint, timeframe) => {
//     const multiplier = footprint / 15;
//     const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
//     return {
//       iceLoss: Math.min(95, multiplier * yearMultiplier * 2.5),
//       seaLevelRise: Math.min(60, multiplier * yearMultiplier * 0.8),
//       temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.15),
//       pollutionLevel: Math.min(100, multiplier * yearMultiplier * 4),
//     };
//   };

//   const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
//   const sustainableImpact = getClimateImpact(3, selectedTimeframe);

//   const timeframes = [
//     { value: '1year', label: '1 Year', icon: '📅' },
//     { value: '10year', label: '10 Years', icon: '📆' },
//     { value: '100year', label: '100 Years', icon: '🗓️' }
//   ];

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: palette.deepForest,
//       color: 'white',
//       padding: '2rem',
//       fontFamily: 'system-ui, -apple-system, sans-serif'
//     }}>
//       <div style={{
//         textAlign: 'center',
//         marginBottom: '2rem',
//         padding: '1rem'
//       }}>
//         <h1 style={{
//           fontSize: '3rem',
//           fontWeight: '800',
//           background: `linear-gradient(135deg, ${palette.lightGreen} 0%, ${palette.fern} 100%)`,
//           WebkitBackgroundClip: 'text',
//           WebkitTextFillColor: 'transparent',
//           marginBottom: '1rem'
//         }}>
//           🌍 Climate Impact Simulation
//         </h1>
//         <p style={{
//           fontSize: '1.25rem',
//           color: palette.lightGreen,
//           opacity: 0.9
//         }}>
//           See how your carbon footprint affects our planet's future
//         </p>
//       </div>

//       <div style={{
//         maxWidth: '800px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             ⏰ Timeframe
//           </h3>
//           <div style={{
//             display: 'flex',
//             justifyContent: 'center',
//             gap: '1rem',
//             flexWrap: 'wrap'
//           }}>
//             {timeframes.map((tf) => (
//               <button
//                 key={tf.value}
//                 onClick={() => setSelectedTimeframe(tf.value)}
//                 style={{
//                   padding: '1rem 1.5rem',
//                   border: selectedTimeframe === tf.value ? `2px solid ${palette.fern}` : '2px solid transparent',
//                   borderRadius: '12px',
//                   background: selectedTimeframe === tf.value 
//                     ? palette.fern
//                     : 'rgba(30, 41, 59, 0.5)',
//                   color: selectedTimeframe === tf.value ? 'white' : palette.lightGreen,
//                   fontSize: '1rem',
//                   fontWeight: '600',
//                   cursor: 'pointer',
//                   transition: 'all 0.3s ease',
//                   boxShadow: selectedTimeframe === tf.value ? `0 8px 20px ${palette.pine}80` : 'none'
//                 }}
//               >
//                 <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>{tf.icon}</span>
//                 {tf.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div style={{ marginBottom: '2.5rem' }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             marginBottom: '1rem',
//             textAlign: 'center',
//             color: palette.cream
//           }}>
//             🏭 Your Annual Carbon Footprint
//           </h3>
//           <input
//             type="range"
//             min="3"
//             max="50"
//             value={userCarbonFootprint}
//             onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
//             style={{
//               width: '100%',
//               height: '12px',
//               borderRadius: '6px',
//               background: `linear-gradient(to right, ${palette.fern} 0%, #eab308 50%, #ef4444 100%)`,
//               outline: 'none',
//               cursor: 'pointer'
//             }}
//           />
//           <div style={{
//             textAlign: 'center',
//             marginTop: '1rem'
//           }}>
//             <span style={{
//               fontSize: '3rem',
//               fontWeight: '700',
//               color: '#ef4444'
//             }}>
//               {userCarbonFootprint}
//             </span>
//             <span style={{
//               fontSize: '1.25rem',
//               color: palette.lightGreen,
//               marginLeft: '0.5rem'
//             }}>
//               tons CO₂/year
//             </span>
//           </div>
//         </div>

//         <button 
//           onClick={() => setIsPlaying(!isPlaying)}
//           style={{
//             display: 'block',
//             margin: '2rem auto 0',
//             padding: '1rem 2rem',
//             fontSize: '1.25rem',
//             fontWeight: '600',
//             color: 'white',
//             background: `linear-gradient(135deg, ${palette.fern} 0%, ${palette.pine} 100%)`,
//             border: 'none',
//             borderRadius: '12px',
//             cursor: 'pointer',
//             transition: 'all 0.3s ease'
//           }}
//         >
//           {isPlaying ? '⏸️ Pause' : '▶️ Play'} Rotation
//         </button>
//       </div>

//       <div style={{
//         display: 'grid',
//         gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
//         gap: '3rem',
//         maxWidth: '1200px',
//         margin: '0 auto 4rem'
//       }}>
//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.3) 0%, rgba(153, 27, 27, 0.2) 100%)',
//           border: '2px solid rgba(239, 68, 68, 0.3)'
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: '#fca5a5'
//           }}>
//             🔥 Current Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived like you ({userCarbonFootprint} tons/year)
//           </p>
          
//           <ClimateGlobe impact={currentImpact} type="negative" isPlaying={isPlaying} rotationSpeed={rotationSpeed} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${currentImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${currentImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${currentImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${currentImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: 'rgba(239, 68, 68, 0.2)',
//                 border: '1px solid rgba(239, 68, 68, 0.4)'
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: '#fca5a5'
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div style={{
//           borderRadius: '20px',
//           padding: '2rem',
//           background: `linear-gradient(135deg, ${palette.pine}50 0%, ${palette.forest}40 100%)`,
//           border: `2px solid ${palette.fern}50`
//         }}>
//           <h3 style={{
//             fontSize: '2rem',
//             fontWeight: '700',
//             textAlign: 'center',
//             marginBottom: '0.5rem',
//             color: palette.lightGreen
//           }}>
//             🌱 Sustainable Path
//           </h3>
//           <p style={{
//             textAlign: 'center',
//             fontSize: '1rem',
//             opacity: 0.8,
//             marginBottom: '2rem'
//           }}>
//             If everyone lived sustainably (3 tons/year)
//           </p>
          
//           <ClimateGlobe impact={sustainableImpact} type="positive" isPlaying={isPlaying} rotationSpeed={1} />
          
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1rem',
//             marginTop: '2rem'
//           }}>
//             {[
//               { label: 'Ice Loss', value: `${sustainableImpact.iceLoss.toFixed(1)}%` },
//               { label: 'Temperature', value: `+${sustainableImpact.temperatureRise.toFixed(1)}°C` },
//               { label: 'Sea Level', value: `${sustainableImpact.seaLevelRise.toFixed(1)}m` },
//               { label: 'Pollution', value: `${sustainableImpact.pollutionLevel.toFixed(0)}%` }
//             ].map((stat, i) => (
//               <div key={i} style={{
//                 padding: '1rem',
//                 borderRadius: '12px',
//                 textAlign: 'center',
//                 background: `${palette.fern}30`,
//                 border: `1px solid ${palette.fern}60`
//               }}>
//                 <div style={{
//                   fontSize: '1.75rem',
//                   fontWeight: '700',
//                   marginBottom: '0.25rem',
//                   color: palette.lightGreen
//                 }}>
//                   {stat.value}
//                 </div>
//                 <div style={{
//                   fontSize: '0.875rem',
//                   opacity: 0.8
//                 }}>
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       <div style={{
//         maxWidth: '900px',
//         margin: '0 auto',
//         padding: '2rem',
//         background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`,
//         borderRadius: '20px',
//         border: `2px solid ${palette.sage}30`
//       }}>
//         <h3 style={{
//           fontSize: '2rem',
//           textAlign: 'center',
//           marginBottom: '2rem',
//           color: palette.cream
//         }}>
//           📊 Your Impact vs. Sustainable Living
//         </h3>
//         <div style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
//           gap: '1.5rem',
//           marginBottom: '2rem'
//         }}>
//           {[
//             { label: 'Ice Saved', value: `${(currentImpact.iceLoss - sustainableImpact.iceLoss).toFixed(1)}%` },
//             { label: 'Temperature Reduced', value: `${(currentImpact.temperatureRise - sustainableImpact.temperatureRise).toFixed(1)}°C` },
//             { label: 'Sea Level Prevented', value: `${(currentImpact.seaLevelRise - sustainableImpact.seaLevelRise).toFixed(1)}m` },
//             { label: 'Pollution Reduced', value: `${(currentImpact.pollutionLevel - sustainableImpact.pollutionLevel).toFixed(0)}%` }
//           ].map((item, i) => (
//             <div key={i} style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//               padding: '1.5rem',
//               background: `${palette.deepForest}80`,
//               borderRadius: '12px',
//               border: `1px solid ${palette.sage}30`
//             }}>
//               <div style={{
//                 fontSize: '0.875rem',
//                 opacity: 0.8,
//                 marginBottom: '0.5rem',
//                 textAlign: 'center',
//                 color: palette.sage
//               }}>
//                 {item.label}
//               </div>
//               <div style={{
//                 fontSize: '1.75rem',
//                 fontWeight: '700',
//                 color: palette.lightGreen
//               }}>
//                 {item.value}
//               </div>
//             </div>
//           ))}
//         </div>
        
//         <div style={{
//           textAlign: 'center',
//           padding: '1.5rem',
//           background: `${palette.fern}30`,
//           borderRadius: '12px',
//           border: `1px solid ${palette.fern}50`
//         }}>
//           <p style={{
//             fontSize: '1.125rem',
//             margin: 0,
//             color: palette.cream
//           }}>
//             💡 Every ton of CO₂ you save makes a visible difference. Start your sustainability journey today!
//           </p>
//         </div>
//       </div>

//       <CO2VolumeComparison 
//         userCarbonFootprint={userCarbonFootprint}
//         selectedTimeframe={selectedTimeframe}
//         isPlaying={isPlaying}
//       />
//     </div>
//   );
// };

// export default ClimateSimulation;

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

// Color palette - matching all other pages
const palette = {
  cream: '#f5f3ed',
  lightGreen: '#a3b18a',
  sage: '#88a382',
  fern: '#588157',
  pine: '#3a5a40',
  forest: '#344e41',
  deepForest: '#2d4333'
};

/**
 * Renders the 3D globe visualization for climate impact.
 * @param {object} impact - Impact metrics (iceLoss, seaLevelRise, etc.).
 * @param {string} type - 'positive' (sustainable) or 'negative' (current path).
 * @param {boolean} isPlaying - Controls rotation animation.
 */
const ClimateGlobe = ({ impact, type, isPlaying, rotationSpeed }) => {
  const mountRef = useRef();
  const sceneRef = useRef();
  const rendererRef = useRef();
  const cameraRef = useRef();
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  const iceCapsRef = useRef();
  const pollutionRef = useRef();
  const animationIdRef = useRef();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initScene = async () => {
      if (!mountRef.current) return;

      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (rendererRef.current) {
        mountRef.current.innerHTML = '';
        rendererRef.current.dispose();
      }

      try {
        const scene = new THREE.Scene();
        // Camera position set for the 350x350 container size
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.z = 2.8; 

        const renderer = new THREE.WebGLRenderer({ 
          antialias: true, 
          alpha: true 
        });
        renderer.setSize(350, 350);
        renderer.setClearColor(0x000000, 0);
        
        // Setup color space and tone mapping
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = type === 'positive' ? 1.15 : 1.1;
        mountRef.current.appendChild(renderer.domElement);

        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
        scene.add(ambientLight);
        
        const sunLight = new THREE.DirectionalLight(0xffffff, 1.7);
        sunLight.position.set(5, 3, 5);
        scene.add(sunLight);

        const rimLight = new THREE.DirectionalLight(0x88aaff, 0.35);
        rimLight.position.set(-4, -2, -5);
        scene.add(rimLight);

        const textureLoader = new THREE.TextureLoader();
        textureLoader.setCrossOrigin('anonymous');
        let earthTexture;
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d');
        
        // --- Custom Earth Map Generation ---
        const pollutionFactor = type === 'negative' ? (impact.pollutionLevel / 100) : 0;
        const oceanColor = type === 'positive' ? '#0d47a1' : `rgb(${26 + pollutionFactor * 40}, ${35 + pollutionFactor * 30}, ${46 + pollutionFactor * 20})`;
        ctx.fillStyle = oceanColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const landColor = type === 'positive' ? '#2e7d32' : `rgb(${121 - pollutionFactor * 40}, ${69 - pollutionFactor * 20}, ${48 - pollutionFactor * 20})`;
        ctx.fillStyle = landColor;
        
        // Continent shapes (Simplified yet detailed enough to be recognizable)
        const drawContinents = (ctx) => {
          // NORTH AMERICA
          ctx.beginPath();
          ctx.moveTo(150, 200); ctx.lineTo(200, 180); ctx.lineTo(280, 220); ctx.lineTo(350, 250);
          ctx.lineTo(400, 300); ctx.lineTo(450, 380); ctx.lineTo(420, 450); ctx.lineTo(380, 480);
          ctx.lineTo(340, 500); ctx.lineTo(320, 510); ctx.lineTo(200, 450); ctx.lineTo(150, 380);
          ctx.lineTo(120, 280);
          ctx.closePath();
          ctx.fill();
          
          // SOUTH AMERICA
          ctx.beginPath();
          ctx.moveTo(350, 520); ctx.lineTo(400, 540); ctx.lineTo(430, 580); ctx.lineTo(440, 650);
          ctx.lineTo(430, 720); ctx.lineTo(400, 760); ctx.lineTo(360, 780); ctx.lineTo(320, 770);
          ctx.lineTo(300, 730); ctx.lineTo(290, 670); ctx.lineTo(300, 600); ctx.lineTo(320, 550);
          ctx.closePath();
          ctx.fill();
          
          // EUROPE
          ctx.beginPath();
          ctx.moveTo(900, 240); ctx.lineTo(950, 220); ctx.lineTo(1000, 230); ctx.lineTo(1050, 260);
          ctx.lineTo(1070, 300); ctx.lineTo(1060, 340); ctx.lineTo(1020, 360); ctx.lineTo(970, 350);
          ctx.lineTo(930, 320); ctx.lineTo(910, 280);
          ctx.closePath();
          ctx.fill();
          
          // AFRICA
          ctx.beginPath();
          ctx.moveTo(970, 380); ctx.lineTo(1050, 370); ctx.lineTo(1120, 390); ctx.lineTo(1150, 420);
          ctx.lineTo(1160, 480); ctx.lineTo(1155, 540); ctx.lineTo(1145, 600); ctx.lineTo(1130, 650);
          ctx.lineTo(1100, 690); ctx.lineTo(1060, 710); ctx.lineTo(1010, 715); ctx.lineTo(970, 700);
          ctx.lineTo(950, 660); ctx.lineTo(945, 600); ctx.lineTo(950, 540); ctx.lineTo(960, 480);
          ctx.lineTo(965, 420);
          ctx.closePath();
          ctx.fill();
          
          // ASIA
          ctx.beginPath();
          ctx.moveTo(1100, 200); ctx.lineTo(1300, 180); ctx.lineTo(1500, 200); ctx.lineTo(1650, 230);
          ctx.lineTo(1720, 270); ctx.lineTo(1750, 320); ctx.lineTo(1760, 380); ctx.lineTo(1740, 440);
          ctx.lineTo(1700, 480); ctx.lineTo(1640, 500); ctx.lineTo(1560, 490); ctx.lineTo(1480, 470);
          ctx.lineTo(1400, 440); ctx.lineTo(1320, 400); ctx.lineTo(1260, 350); ctx.lineTo(1200, 300);
          ctx.lineTo(1150, 250);
          ctx.closePath();
          ctx.fill();
          
          // INDIA
          ctx.beginPath();
          ctx.moveTo(1360, 460); ctx.lineTo(1420, 450); ctx.lineTo(1460, 480); ctx.lineTo(1470, 530);
          ctx.lineTo(1465, 580); ctx.lineTo(1445, 610); ctx.lineTo(1410, 615); ctx.lineTo(1370, 600);
          ctx.lineTo(1345, 560); ctx.lineTo(1340, 510);
          ctx.closePath();
          ctx.fill();
          
          // SOUTHEAST ASIA
          ctx.beginPath();
          ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // AUSTRALIA
          ctx.beginPath();
          ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // GREENLAND
          ctx.beginPath();
          ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // UK
          ctx.beginPath();
          ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
          ctx.fill();
          
          // JAPAN
          ctx.beginPath();
          ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
          ctx.fill();
          
          // NEW ZEALAND
          ctx.beginPath();
          ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
          ctx.fill();
        };

        drawContinents(ctx);
        
        ctx.fillStyle = type === 'positive' ? 'rgba(76, 175, 80, 0.3)' : `rgba(${139 - pollutionFactor * 50}, ${69 - pollutionFactor * 30}, ${19}, ${0.3 + pollutionFactor * 0.4})`;
        for (let i = 0; i < (type === 'negative' ? 200 : 100); i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          ctx.beginPath();
          ctx.arc(x, y, Math.random() * (type === 'negative' ? 30 : 20), 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Add muddy overlay for negative path
        if (type === 'negative') {
          ctx.fillStyle = `rgba(80, 60, 40, ${0.2 + pollutionFactor * 0.3})`;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          // Add pollution spots
          for (let i = 0; i < pollutionFactor * 150; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const radius = Math.random() * 40 + 10;
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
            gradient.addColorStop(0, `rgba(60, 50, 30, ${0.3 + Math.random() * 0.3})`);
            gradient.addColorStop(1, 'rgba(60, 50, 30, 0)');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        
        earthTexture = new THREE.CanvasTexture(canvas);

        const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
        const earthMaterial = new THREE.MeshPhongMaterial({ 
          map: earthTexture,
          specular: new THREE.Color(type === 'positive' ? 0x222222 : 0x0a0a0a),
          shininess: type === 'positive' ? 65 : 15
        });
        
        if (type === 'positive') {
          earthMaterial.emissive = new THREE.Color(0x0a2a1a);
          earthMaterial.emissiveIntensity = 0.18;
        } else {
          // Make negative earth look dull and polluted
          earthMaterial.emissive = new THREE.Color(0x1a1410);
          earthMaterial.emissiveIntensity = 0.05;
        }
        
        const earth = new THREE.Mesh(earthGeometry, earthMaterial);
        earthRef.current = earth;
        scene.add(earth);

        // Load NASA Earth texture and apply to both globes
        textureLoader.load(
          'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
          (texture) => {
            if (earthRef.current) {
              earthRef.current.material.map = texture;
              earthRef.current.material.needsUpdate = true;
            }
          },
          undefined,
          (err) => {
            console.warn('Earth texture failed to load, using synthetic map.', err);
          }
        );

        // --- Clouds Layer ---
        const createCloudsTexture = () => {
          const canvas = document.createElement('canvas');
          canvas.width = 2048;
          canvas.height = 1024;
          const ctx = canvas.getContext('2d');
          
          ctx.fillStyle = 'rgba(0, 0, 0, 0)';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          
          if (type === 'positive') {
            // Clean white clouds for sustainable path
            const cloudCount = 24;
            const baseOpacity = 0.15;
            const cloudColor = 'rgba(255, 255, 255, ';
            
            for (let i = 0; i < cloudCount; i++) {
              const x = Math.random() * canvas.width;
              const y = Math.random() * canvas.height;
              const radius = 15 + Math.random() * 40;
              const opacity = baseOpacity + Math.random() * 0.1;
              
              const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
              grad.addColorStop(0, cloudColor + opacity + ')');
              grad.addColorStop(1, cloudColor + '0)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(x, y, radius, 0, Math.PI * 2);
              ctx.fill();
              
              // Add irregular puffs
              const puffs = 2 + Math.floor(Math.random() * 3);
              for (let j = 0; j < puffs; j++) {
                const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
                const distance = radius * 0.6;
                const puffX = x + Math.cos(angle) * distance;
                const puffY = y + Math.sin(angle) * distance;
                const puffRadius = radius * (0.35 + Math.random() * 0.25);
                
                const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
                puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
                puffGrad.addColorStop(1, cloudColor + '0)');
                ctx.fillStyle = puffGrad;
                ctx.beginPath();
                ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          } else {
            // Dirty, polluted clouds for current path
            const cloudCount = Math.floor(40 + pollutionFactor * 100);
            const baseOpacity = 0.4 + pollutionFactor * 0.35;
            
            const pollutionColors = [
              `rgba(${140 - pollutionFactor * 40}, ${130 - pollutionFactor * 40}, ${110 - pollutionFactor * 50}, `,
              `rgba(${120 - pollutionFactor * 30}, ${110 - pollutionFactor * 30}, ${90 - pollutionFactor * 40}, `,
            ];
            
            for (let i = 0; i < cloudCount; i++) {
              const x = Math.random() * canvas.width;
              const y = Math.random() * canvas.height;
              const radius = 25 + Math.random() * 70;
              const opacity = baseOpacity + Math.random() * 0.15;
              const cloudColor = pollutionColors[Math.floor(Math.random() * pollutionColors.length)];
              
              const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
              grad.addColorStop(0, cloudColor + opacity + ')');
              grad.addColorStop(0.6, cloudColor + (opacity * 0.5) + ')');
              grad.addColorStop(1, cloudColor + '0)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(x, y, radius, 0, Math.PI * 2);
              ctx.fill();
              
              // Add irregular puffs for rough appearance
              const puffs = 3 + Math.floor(Math.random() * 4);
              for (let j = 0; j < puffs; j++) {
                const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.8;
                const distance = radius * (0.5 + Math.random() * 0.3);
                const puffX = x + Math.cos(angle) * distance;
                const puffY = y + Math.sin(angle) * distance;
                const puffRadius = radius * (0.4 + Math.random() * 0.3);
                
                const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
                puffGrad.addColorStop(0, cloudColor + (opacity * 0.85) + ')');
                puffGrad.addColorStop(1, cloudColor + '0)');
                ctx.fillStyle = puffGrad;
                ctx.beginPath();
                ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
                ctx.fill();
              }
            }
            
            // Add smog streaks
            for (let i = 0; i < pollutionFactor * 30; i++) {
              const x = Math.random() * canvas.width;
              const y = Math.random() * canvas.height;
              const width = 100 + Math.random() * 200;
              const height = 20 + Math.random() * 40;
              
              ctx.fillStyle = `rgba(80, 70, 50, ${0.15 + pollutionFactor * 0.15})`;
              ctx.fillRect(x, y, width, height);
            }
          }
          
          return new THREE.CanvasTexture(canvas);
        };

        const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
        const cloudsTexture = createCloudsTexture();
        const cloudsMaterial = new THREE.MeshPhongMaterial({ 
          map: cloudsTexture,
          transparent: true,
          opacity: type === 'positive' ? 0.45 : 0.85 + pollutionFactor * 0.15,
          depthWrite: false
        });
        const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
        cloudsRef.current = clouds;
        scene.add(clouds);

        // --- Atmosphere Glow ---
        const atmosphereGeometry = new THREE.SphereGeometry(1.15, 32, 32);
        const atmosphereMaterial = new THREE.ShaderMaterial({
          vertexShader: `
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            varying vec3 vNormal;
            uniform vec3 glowColor;
            uniform float intensity;
            void main() {
              float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
              gl_FragColor = vec4(glowColor, glow * intensity);
            }
          `,
          uniforms: {
            glowColor: {
              value: new THREE.Color(type === 'negative' ? 0xff4444 : 0x88ccff)
            },
            intensity: {
              value: type === 'negative' ? (0.8 + (impact.pollutionLevel / 100) * 0.4) : 0.35
            }
          },
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          transparent: true
        });
        const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
        atmosphereRef.current = atmosphere;
        scene.add(atmosphere);

        // --- Ice Caps ---
        const createIceCap = (isNorth) => {
          let iceOpacity = Math.max(0.2, 1 - impact.iceLoss / 100);
          if (type === 'positive') iceOpacity = Math.min(1, iceOpacity * 1.1);
          
          const iceGeometry = new THREE.SphereGeometry(
            1.01,
            32,
            16,
            0,
            Math.PI * 2,
            isNorth ? 0 : Math.PI - 0.5,
            0.5
          );
          
          const iceMaterial = new THREE.MeshPhongMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: iceOpacity,
            emissive: 0xddeeff,
            emissiveIntensity: type === 'positive' ? 0.35 : 0.2,
            shininess: 150
          });
          
          const ice = new THREE.Mesh(iceGeometry, iceMaterial);
          
          let scale = Math.max(0.3, 1 - (impact.iceLoss / 100) * 0.7);
          if (type === 'positive') scale = Math.min(1.15, scale + 0.1);
          ice.scale.set(scale, scale, scale);
          
          return ice;
        };

        const northIce = createIceCap(true);
        const southIce = createIceCap(false);
        iceCapsRef.current = { north: northIce, south: southIce };
        scene.add(northIce, southIce);

        // Add 'positive' halos for sustainable path
        if (type === 'positive') {
          const makeHalo = (isNorth) => {
            const haloGeometry = new THREE.SphereGeometry(
              1.08,
              32,
              8,
              0,
              Math.PI * 2,
              isNorth ? 0 : Math.PI - 0.3,
              0.3
            );
            const haloMaterial = new THREE.MeshBasicMaterial({
              color: 0xffffff,
              transparent: true,
              opacity: 0.15,
              blending: THREE.AdditiveBlending,
              depthWrite: false
            });
            return new THREE.Mesh(haloGeometry, haloMaterial);
          };
          const northHalo = makeHalo(true);
          const southHalo = makeHalo(false);
          scene.add(northHalo, southHalo);
          iceCapsRef.current.northHalo = northHalo;
          iceCapsRef.current.southHalo = southHalo;
        }

        // --- Pollution Smog Layer for negative path ---
        if (type === 'negative' && impact.pollutionLevel > 5) {
          const smogGeometry = new THREE.SphereGeometry(1.025, 32, 32);
          const smogCanvas = document.createElement('canvas');
          smogCanvas.width = 1024;
          smogCanvas.height = 512;
          const smogCtx = smogCanvas.getContext('2d');
          
          smogCtx.fillStyle = 'rgba(0, 0, 0, 0)';
          smogCtx.fillRect(0, 0, smogCanvas.width, smogCanvas.height);
          
          const smogIntensity = impact.pollutionLevel / 100;
          const smogPatchCount = Math.floor(smogIntensity * 80);
          
          for (let i = 0; i < smogPatchCount; i++) {
            const x = Math.random() * smogCanvas.width;
            const y = Math.random() * smogCanvas.height;
            const radius = 30 + Math.random() * 60;
            const opacity = 0.1 + Math.random() * 0.2;
            
            const gradient = smogCtx.createRadialGradient(x, y, 0, x, y, radius);
            gradient.addColorStop(0, `rgba(${90 - smogIntensity * 20}, ${75 - smogIntensity * 15}, ${50 - smogIntensity * 10}, ${opacity})`);
            gradient.addColorStop(0.5, `rgba(${80 - smogIntensity * 15}, ${70 - smogIntensity * 15}, ${45 - smogIntensity * 10}, ${opacity * 0.5})`);
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
            
            smogCtx.fillStyle = gradient;
            smogCtx.beginPath();
            smogCtx.arc(x, y, radius, 0, Math.PI * 2);
            smogCtx.fill();
          }
          
          const smogTexture = new THREE.CanvasTexture(smogCanvas);
          const smogMaterial = new THREE.MeshPhongMaterial({
            map: smogTexture,
            transparent: true,
            opacity: 0.6 + smogIntensity * 0.3,
            depthWrite: false,
            side: THREE.DoubleSide
          });
          
          const smog = new THREE.Mesh(smogGeometry, smogMaterial);
          pollutionRef.current = smog;
          scene.add(smog);
        }

        // --- Sea Level Rise Indicator ---
        if (impact.seaLevelRise > 1) {
          const seaGeometry = new THREE.SphereGeometry(1.005, 32, 32);
          const seaMaterial = new THREE.MeshPhongMaterial({
            color: 0x3b82f6,
            transparent: true,
            opacity: Math.min(0.3, impact.seaLevelRise / 30),
            side: THREE.FrontSide
          });
          const seaLevel = new THREE.Mesh(seaGeometry, seaMaterial);
          scene.add(seaLevel);
        }

        sceneRef.current = scene;
        rendererRef.current = renderer;
        cameraRef.current = camera;
        setIsLoading(false);

        let time = 0;
        const animate = () => {
          animationIdRef.current = requestAnimationFrame(animate);
          
          if (isPlaying) {
            time += 0.001;
            
            // Both globes rotate at same speed
            const speedFactor = 1;
            
            if (earthRef.current) {
              earthRef.current.rotation.y += 0.002 * speedFactor;
            }
            
            if (cloudsRef.current) {
              cloudsRef.current.rotation.y += 0.003 * speedFactor;
            }
            
            if (iceCapsRef.current) {
              iceCapsRef.current.north.rotation.y += 0.002 * speedFactor;
              iceCapsRef.current.south.rotation.y += 0.002 * speedFactor;
              if (iceCapsRef.current.northHalo) {
                iceCapsRef.current.northHalo.rotation.y += 0.002 * speedFactor;
              }
              if (iceCapsRef.current.southHalo) {
                iceCapsRef.current.southHalo.rotation.y += 0.002 * speedFactor;
              }
            }
            
            if (pollutionRef.current) {
              pollutionRef.current.rotation.y += 0.0015 * speedFactor;
              // Add subtle drift to smog layer
              pollutionRef.current.rotation.x = Math.sin(time * 0.3) * 0.05;
            }
            
            // Add wobble effect for negative globe based on pollution
            if (type === 'negative' && earthRef.current) {
              const wobbleIntensity = (impact.pollutionLevel / 100) * 0.015;
              earthRef.current.rotation.x = Math.sin(time * 2) * wobbleIntensity;
            }
          }
          
          renderer.render(scene, camera);
        };
        
        animate();

      } catch (err) {
        console.error('Globe error:', err);
        setError(err.message);
        setIsLoading(false);
      }
    };

    initScene();

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [impact, type, isPlaying, rotationSpeed]);

  return (
    <div style={{ 
      position: 'relative', 
      width: '350px', 
      height: '350px',
      margin: '0 auto'
    }}>
      {isLoading && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: palette.fern,
          fontSize: '1.2rem'
        }}>
          Loading...
        </div>
      )}
      {error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#ef4444',
          fontSize: '1rem',
          textAlign: 'center'
        }}>
          Error: {error}
        </div>
      )}
      <div ref={mountRef} />
    </div>
  );
};

/**
 * Compares the user's CO2 emissions volume to the size of Earth.
 */
const CO2VolumeComparison = ({ userCarbonFootprint, selectedTimeframe, isPlaying }) => {
  // Separate containers for left (Earth) and right (CO₂ spheres)
  const leftMountRef = useRef();
  const rightMountRef = useRef();

  // Left scene refs
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  const iceCapsRef = useRef();
  const leftAnimationIdRef = useRef();
  const leftRendererRef = useRef();

  // Right scene refs
  const co2SpheresRef = useRef([]);
  const rightAnimationIdRef = useRef();
  const rightRendererRef = useRef();

  // Helpers reused from the previous implementation
  const drawContinents = (ctx) => {
    ctx.beginPath();
    ctx.moveTo(150, 200); ctx.lineTo(200, 180); ctx.lineTo(280, 220); ctx.lineTo(350, 250);
    ctx.lineTo(400, 300); ctx.lineTo(450, 380); ctx.lineTo(420, 450); ctx.lineTo(380, 480);
    ctx.lineTo(340, 500); ctx.lineTo(320, 510); ctx.lineTo(200, 450); ctx.lineTo(150, 380);
    ctx.lineTo(120, 280);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(350, 520); ctx.lineTo(400, 540); ctx.lineTo(430, 580); ctx.lineTo(440, 650);
    ctx.lineTo(430, 720); ctx.lineTo(400, 760); ctx.lineTo(360, 780); ctx.lineTo(320, 770);
    ctx.lineTo(300, 730); ctx.lineTo(290, 670); ctx.lineTo(300, 600); ctx.lineTo(320, 550);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(900, 240); ctx.lineTo(950, 220); ctx.lineTo(1000, 230); ctx.lineTo(1050, 260);
    ctx.lineTo(1070, 300); ctx.lineTo(1060, 340); ctx.lineTo(1020, 360); ctx.lineTo(970, 350);
    ctx.lineTo(930, 320); ctx.lineTo(910, 280);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(970, 380); ctx.lineTo(1050, 370); ctx.lineTo(1120, 390); ctx.lineTo(1150, 420);
    ctx.lineTo(1160, 480); ctx.lineTo(1155, 540); ctx.lineTo(1145, 600); ctx.lineTo(1130, 650);
    ctx.lineTo(1100, 690); ctx.lineTo(1060, 710); ctx.lineTo(1010, 715); ctx.lineTo(970, 700);
    ctx.lineTo(950, 660); ctx.lineTo(945, 600); ctx.lineTo(950, 540); ctx.lineTo(960, 480);
    ctx.lineTo(965, 420);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1100, 200); ctx.lineTo(1300, 180); ctx.lineTo(1500, 200); ctx.lineTo(1650, 230);
    ctx.lineTo(1720, 270); ctx.lineTo(1750, 320); ctx.lineTo(1760, 380); ctx.lineTo(1740, 440);
    ctx.lineTo(1700, 480); ctx.lineTo(1640, 500); ctx.lineTo(1560, 490); ctx.lineTo(1480, 470);
    ctx.lineTo(1400, 440); ctx.lineTo(1320, 400); ctx.lineTo(1260, 350); ctx.lineTo(1200, 300);
    ctx.lineTo(1150, 250);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1360, 460); ctx.lineTo(1420, 450); ctx.lineTo(1460, 480); ctx.lineTo(1470, 530);
    ctx.lineTo(1465, 580); ctx.lineTo(1445, 610); ctx.lineTo(1410, 615); ctx.lineTo(1370, 600);
    ctx.lineTo(1345, 560); ctx.lineTo(1340, 510);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(1520, 570, 140, 35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(1630, 680, 160, 110, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(550, 180, 100, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(980, 280, 20, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(1740, 350, 20, 60, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(1880, 740, 25, 60, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  const createCloudsTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(0, 0, 0, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cloudCount = 24;
    const baseOpacity = 0.15;
    const cloudColor = 'rgba(255, 255, 255, ';
    for (let i = 0; i < cloudCount; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 15 + Math.random() * 40;
      const opacity = baseOpacity + Math.random() * 0.1;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
      grad.addColorStop(0, cloudColor + opacity + ')');
      grad.addColorStop(1, cloudColor + '0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      const puffs = 2 + Math.floor(Math.random() * 3);
      for (let j = 0; j < puffs; j++) {
        const angle = (Math.PI * 2 * j) / puffs + Math.random() * 0.5;
        const distance = radius * 0.6;
        const puffX = x + Math.cos(angle) * distance;
        const puffY = y + Math.sin(angle) * distance;
        const puffRadius = radius * (0.35 + Math.random() * 0.25);
        const puffGrad = ctx.createRadialGradient(puffX, puffY, 0, puffX, puffY, puffRadius);
        puffGrad.addColorStop(0, cloudColor + (opacity * 0.9) + ')');
        puffGrad.addColorStop(1, cloudColor + '0)');
        ctx.fillStyle = puffGrad;
        ctx.beginPath();
        ctx.arc(puffX, puffY, puffRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    return new THREE.CanvasTexture(canvas);
  };

  const createIceCap = (isNorth, positionX) => {
    const iceGeometry = new THREE.SphereGeometry(1.01, 32, 16, 0, Math.PI * 2, isNorth ? 0 : Math.PI - 0.5, 0.5);
    const iceMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 1, emissive: 0xddeeff, emissiveIntensity: 0.35, shininess: 150 });
    const ice = new THREE.Mesh(iceGeometry, iceMaterial);
    ice.scale.set(1.15, 1.15, 1.15);
    ice.position.x = positionX;
    return ice;
  };

  const makeHalo = (isNorth, positionX) => {
    const haloGeometry = new THREE.SphereGeometry(1.08, 32, 8, 0, Math.PI * 2, isNorth ? 0 : Math.PI - 0.3, 0.3);
    const haloMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    halo.position.x = positionX;
    return halo;
  };

  useEffect(() => {
    // Dispose previous renderers if any
    if (leftAnimationIdRef.current) cancelAnimationFrame(leftAnimationIdRef.current);
    if (rightAnimationIdRef.current) cancelAnimationFrame(rightAnimationIdRef.current);
    if (leftRendererRef.current && leftMountRef.current) {
      leftMountRef.current.innerHTML = '';
      leftRendererRef.current.dispose();
      leftRendererRef.current = null;
    }
    if (rightRendererRef.current && rightMountRef.current) {
      rightMountRef.current.innerHTML = '';
      rightRendererRef.current.dispose();
      rightRendererRef.current = null;
    }

    // Guard refs
    if (!leftMountRef.current || !rightMountRef.current) return;

    // --- Left (Earth) ---
    const leftScene = new THREE.Scene();
    const leftCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    leftCamera.position.z = 2.8;
    const leftRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    leftRenderer.setSize(350, 350);
    leftRenderer.setClearColor(0x000000, 0);
    leftRenderer.outputColorSpace = THREE.SRGBColorSpace;
    leftRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    leftRenderer.toneMappingExposure = 1.15;
    leftMountRef.current.appendChild(leftRenderer.domElement);
    leftRendererRef.current = leftRenderer;

    const ambientLightLeft = new THREE.AmbientLight(0xffffff, 0.35);
    leftScene.add(ambientLightLeft);
    const sunLightLeft = new THREE.DirectionalLight(0xffffff, 1.7);
    sunLightLeft.position.set(5, 3, 5);
    leftScene.add(sunLightLeft);
    const rimLightLeft = new THREE.DirectionalLight(0x88aaff, 0.35);
    rimLightLeft.position.set(-4, -2, -5);
    leftScene.add(rimLightLeft);

    const earthPosX = 0;
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0d47a1';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#2e7d32';
    drawContinents(ctx);
    ctx.fillStyle = 'rgba(76, 175, 80, 0.3)';
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 20, 0, Math.PI * 2);
      ctx.fill();
    }
    const earthTexture = new THREE.CanvasTexture(canvas);
    const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
    const earthMaterial = new THREE.MeshPhongMaterial({ map: earthTexture, specular: new THREE.Color(0x222222), shininess: 65, emissive: new THREE.Color(0x0a2a1a), emissiveIntensity: 0.18 });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.position.x = earthPosX;
    earthRef.current = earth;
    leftScene.add(earth);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    loader.load(
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg',
      (texture) => {
        if (earthRef.current) {
          earthRef.current.material.map = texture;
          earthRef.current.material.needsUpdate = true;
        }
      },
      undefined,
      (err) => console.warn('CO2 sim earth texture failed, using synthetic map.', err)
    );

    const cloudsGeometry = new THREE.SphereGeometry(1.015, 32, 32);
    const cloudsTexture = createCloudsTexture();
    const cloudsMaterial = new THREE.MeshPhongMaterial({ map: cloudsTexture, transparent: true, opacity: 0.45, depthWrite: false });
    const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    clouds.position.x = earthPosX;
    cloudsRef.current = clouds;
    leftScene.add(clouds);

    const atmosphereGeometry = new THREE.SphereGeometry(1.1, 32, 32);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        uniform float intensity;
        void main() {
          float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
          gl_FragColor = vec4(glowColor, glow * intensity);
        }
      `,
      uniforms: { glowColor: { value: new THREE.Color(0x88ccff) }, intensity: { value: 0.35 } },
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    atmosphere.position.x = earthPosX;
    atmosphereRef.current = atmosphere;
    leftScene.add(atmosphere);

    const northIce = createIceCap(true, earthPosX);
    const southIce = createIceCap(false, earthPosX);
    const northHalo = makeHalo(true, earthPosX);
    const southHalo = makeHalo(false, earthPosX);
    iceCapsRef.current = { north: northIce, south: southIce, northHalo: northHalo, southHalo: southHalo };
    leftScene.add(northIce, southIce, northHalo, southHalo);

    let tLeft = 0;
    const animateLeft = () => {
      leftAnimationIdRef.current = requestAnimationFrame(animateLeft);
      if (isPlaying) {
        tLeft += 0.005;
        if (earthRef.current) earthRef.current.rotation.y += 0.002;
        if (cloudsRef.current) cloudsRef.current.rotation.y += 0.003;
        if (iceCapsRef.current) {
          iceCapsRef.current.north.rotation.y += 0.002;
          iceCapsRef.current.south.rotation.y += 0.002;
          if (iceCapsRef.current.northHalo) iceCapsRef.current.northHalo.rotation.y += 0.002;
          if (iceCapsRef.current.southHalo) iceCapsRef.current.southHalo.rotation.y += 0.002;
        }
      }
      leftRenderer.render(leftScene, leftCamera);
    };
    animateLeft();

    // --- Right (CO₂ spheres) ---
    const rightScene = new THREE.Scene();
    const rightCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    rightCamera.position.z = 2.8;
    const rightRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rightRenderer.setSize(350, 350);
    rightRenderer.setClearColor(0x000000, 0);
    rightRenderer.outputColorSpace = THREE.SRGBColorSpace;
    rightRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    rightRenderer.toneMappingExposure = 1.15;
    rightMountRef.current.appendChild(rightRenderer.domElement);
    rightRendererRef.current = rightRenderer;

    const ambientLightRight = new THREE.AmbientLight(0xffffff, 0.35);
    rightScene.add(ambientLightRight);
    const sunLightRight = new THREE.DirectionalLight(0xffffff, 1.7);
    sunLightRight.position.set(5, 3, 5);
    rightScene.add(sunLightRight);
    const rimLightRight = new THREE.DirectionalLight(0x88aaff, 0.35);
    rimLightRight.position.set(-4, -2, -5);
    rightScene.add(rimLightRight);

    const yearMultiplier = selectedTimeframe === '1year' ? 1 : selectedTimeframe === '10year' ? 10 : 100;
    const totalCO2 = userCarbonFootprint * yearMultiplier;
    const totalSpheres = Math.max(1, Math.ceil(totalCO2 / 50));
    const lastSphereFill = (totalCO2 % 50) / 50;
    const actualLastFill = lastSphereFill === 0 ? 1 : lastSphereFill;

    // Always render a single globe that represents the fractional fill of the last globe.
    const spherePositions = [];
    spherePositions.push({ x: 0, y: 0, scale: 1.05, fill: actualLastFill });

    co2SpheresRef.current = [];
    spherePositions.forEach((pos) => {
      const containerGeometry = new THREE.SphereGeometry(1, 64, 64);
      const containerMaterial = new THREE.MeshPhongMaterial({ color: 0x88ccff, transparent: true, opacity: 0.15, side: THREE.DoubleSide, shininess: 100, specular: new THREE.Color(0x4488cc) });
      const container = new THREE.Mesh(containerGeometry, containerMaterial);
      container.position.set(pos.x, pos.y, 0);
      container.scale.set(pos.scale, pos.scale, pos.scale);
      rightScene.add(container);

      const wireframeGeometry = new THREE.EdgesGeometry(containerGeometry);
      const wireframeMaterial = new THREE.LineBasicMaterial({ color: 0x66aaee, linewidth: 1.5, transparent: true, opacity: 0.5 });
      const wireframe = new THREE.LineSegments(wireframeGeometry, wireframeMaterial);
      wireframe.position.set(pos.x, pos.y, 0);
      wireframe.scale.set(pos.scale, pos.scale, pos.scale);
      rightScene.add(wireframe);

      const co2Geometry = new THREE.SphereGeometry(1, 64, 64, 0, Math.PI * 2, 0, Math.PI * pos.fill);
      const gasCanvas = document.createElement('canvas');
      gasCanvas.width = 512; gasCanvas.height = 512;
      const gasCtx = gasCanvas.getContext('2d');
      const gradient = gasCtx.createRadialGradient(256, 256, 0, 256, 256, 256);
      gradient.addColorStop(0, 'rgba(255, 100, 100, 0.9)');
      gradient.addColorStop(0.5, 'rgba(220, 80, 80, 0.7)');
      gradient.addColorStop(1, 'rgba(180, 60, 60, 0.5)');
      gasCtx.fillStyle = gradient; gasCtx.fillRect(0, 0, 512, 512);
      const gasTexture = new THREE.CanvasTexture(gasCanvas);
      const co2Material = new THREE.MeshPhongMaterial({ color: 0xff6666, map: gasTexture, transparent: true, opacity: 0.8, side: THREE.DoubleSide, emissive: 0xff3333, emissiveIntensity: 0.4, shininess: 80 });
      const co2Gas = new THREE.Mesh(co2Geometry, co2Material);
      co2Gas.position.set(pos.x, pos.y, 0);
      co2Gas.scale.set(pos.scale, pos.scale, pos.scale);
      co2Gas.rotation.x = Math.PI;
      rightScene.add(co2Gas);

      const containerAtmosphereGeometry = new THREE.SphereGeometry(1.1, 32, 32);
      const containerAtmosphereMaterial = new THREE.ShaderMaterial({
        vertexShader: `
          varying vec3 vNormal;
          void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: `
          varying vec3 vNormal; uniform vec3 glowColor; uniform float intensity; 
          void main() { float glow = pow(0.65 - dot(vNormal, vec3(0, 0, 1.0)), 2.5); gl_FragColor = vec4(glowColor, glow * intensity); }
        `,
        uniforms: { glowColor: { value: new THREE.Color(0xff6666) }, intensity: { value: 0.4 } },
        side: THREE.BackSide, blending: THREE.AdditiveBlending, transparent: true
      });
      const containerAtmosphere = new THREE.Mesh(containerAtmosphereGeometry, containerAtmosphereMaterial);
      containerAtmosphere.position.set(pos.x, pos.y, 0);
      containerAtmosphere.scale.set(pos.scale, pos.scale, pos.scale);
      rightScene.add(containerAtmosphere);

      co2SpheresRef.current.push({ container, wireframe, gas: co2Gas, atmosphere: containerAtmosphere });
    });

    const animateRight = () => {
      rightAnimationIdRef.current = requestAnimationFrame(animateRight);
      if (isPlaying) {
        co2SpheresRef.current.forEach(sphere => {
          if (sphere.container) sphere.container.rotation.y += 0.001;
          if (sphere.wireframe) sphere.wireframe.rotation.y += 0.001;
          if (sphere.gas) sphere.gas.rotation.y += 0.0015;
        });
      }
      rightRenderer.render(rightScene, rightCamera);
    };
    animateRight();

    return () => {
      if (leftAnimationIdRef.current) cancelAnimationFrame(leftAnimationIdRef.current);
      if (rightAnimationIdRef.current) cancelAnimationFrame(rightAnimationIdRef.current);
      if (leftRendererRef.current) leftRendererRef.current.dispose();
      if (rightRendererRef.current) rightRendererRef.current.dispose();
    };
  }, [userCarbonFootprint, selectedTimeframe, isPlaying]);

  // Values for display
  const yearMultiplier = selectedTimeframe === '1year' ? 1 : selectedTimeframe === '10year' ? 10 : 100;
  const totalCO2 = userCarbonFootprint * yearMultiplier;
  const co2Volume = (totalCO2 * 509).toLocaleString();
  const globeMultiplier = totalCO2 / 50;

  return (
    <div style={{ padding: '2rem', borderRadius: '20px', background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`, border: `2px solid ${palette.sage}30`, marginTop: '3rem' }}>
      <h3 style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '1rem', color: palette.cream }}>💨 Visualizing Your CO₂ Volume</h3>
      <p style={{ textAlign: 'center', fontSize: '1rem', opacity: 0.9, marginBottom: '2rem', color: palette.lightGreen }}>If all your CO₂ emissions were compressed into a sphere next to Earth</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '2rem', marginBottom: '2rem', width: '100%' }}>
        <div ref={leftMountRef} style={{ width: 350, height: 350 }} />
        <div style={{ position: 'relative', width: 350, height: 350 }}>
          <div ref={rightMountRef} style={{ width: '100%', height: '100%' }} />
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            transform: 'translate(-110%, -50%)',
            color: '#ff6666',
            fontWeight: 800,
            letterSpacing: '0.5px',
            textShadow: '0 2px 6px rgba(0,0,0,0.35)',
            whiteSpace: 'nowrap',
            fontSize: `${Math.min(3, 1 + (globeMultiplier / 8)) * 1.8}rem`
          }}>
            {`${globeMultiplier.toFixed(1)}x`}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ padding: '1.5rem', background: `${palette.deepForest}80`, borderRadius: '12px', border: `1px solid ${palette.sage}30`, textAlign: 'center' }}>
          <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>Total CO₂ Produced</div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>{totalCO2} tons</div>
        </div>
        <div style={{ padding: '1.5rem', background: `${palette.deepForest}80`, borderRadius: '12px', border: `1px solid ${palette.sage}30`, textAlign: 'center' }}>
          <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>CO₂ Volume</div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>{co2Volume} m³</div>
        </div>
        <div style={{ padding: '1.5rem', background: `${palette.deepForest}80`, borderRadius: '12px', border: `1px solid ${palette.sage}30`, textAlign: 'center' }}>
          <div style={{ fontSize: '0.875rem', opacity: 0.8, marginBottom: '0.5rem', color: palette.sage }}>Spheres Filled</div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#ff6666' }}>{`${globeMultiplier.toFixed(1)}x Globes`}</div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '1.5rem', background: `${palette.fern}30`, borderRadius: '12px', border: `1px solid ${palette.fern}50`, textAlign: 'center' }}>
        <p style={{ fontSize: '1rem', margin: 0, color: palette.cream }}>🌡️ That's enough CO₂ gas to fill {Math.floor(totalCO2 * 509 / 2500)} Olympic swimming pools!</p>
      </div>
    </div>
  );
};

/**
 * Main application component handling state and layout.
 */
const ClimateSimulation = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1year');
  const [userCarbonFootprint, setUserCarbonFootprint] = useState(15);
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotationSpeed, setRotationSpeed] = useState(1);

  // Set rotation speed whenever footprint changes, although the current logic keeps it at 1
  useEffect(() => {
    setRotationSpeed(1);
  }, [userCarbonFootprint]);

  const getClimateImpact = (footprint, timeframe) => {
    const multiplier = footprint / 15;
    const yearMultiplier = timeframe === '1year' ? 1 : timeframe === '10year' ? 10 : 100;
    
    // Impact calculations based on normalized footprint and time scale
    return {
      iceLoss: Math.min(95, multiplier * yearMultiplier * 2.5),
      seaLevelRise: Math.min(60, multiplier * yearMultiplier * 0.8),
      temperatureRise: Math.min(8, multiplier * yearMultiplier * 0.15),
      pollutionLevel: Math.min(100, multiplier * yearMultiplier * 4),
    };
  };

  const currentImpact = getClimateImpact(userCarbonFootprint, selectedTimeframe);
  const sustainableImpact = getClimateImpact(3, selectedTimeframe); // Sustainable is 3 tons/year

  const timeframes = [
    { value: '1year', label: '1 Year', icon: '📅' },
    { value: '10year', label: '10 Years', icon: '📆' },
    { value: '100year', label: '100 Years', icon: '🗓️' }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: palette.deepForest,
      color: 'white',
      padding: '2rem',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '2rem',
        padding: '1rem'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: '800',
          background: `linear-gradient(135deg, ${palette.lightGreen} 0%, ${palette.fern} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1rem'
        }}>
          🌍 Climate Impact Simulation
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: palette.lightGreen,
          opacity: 0.9
        }}>
          See how your carbon footprint affects our planet's future
        </p>
      </div>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto 4rem'
      }}>
        {/* --- Timeframe Selector --- */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            textAlign: 'center',
            color: palette.cream
          }}>
            ⏰ Timeframe
          </h3>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            {timeframes.map((tf) => (
              <button
                key={tf.value}
                onClick={() => setSelectedTimeframe(tf.value)}
                style={{
                  padding: '1rem 1.5rem',
                  border: selectedTimeframe === tf.value ? `2px solid ${palette.fern}` : '2px solid transparent',
                  borderRadius: '12px',
                  background: selectedTimeframe === tf.value 
                    ? palette.fern
                    : 'rgba(30, 41, 59, 0.5)',
                  color: selectedTimeframe === tf.value ? 'white' : palette.lightGreen,
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedTimeframe === tf.value ? `0 8px 20px ${palette.pine}80` : 'none'
                }}
              >
                <span style={{ fontSize: '1.5rem', marginRight: '0.5rem' }}>{tf.icon}</span>
                {tf.label}
              </button>
            ))}
          </div>
        </div>

        {/* --- Carbon Footprint Slider --- */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h3 style={{
            fontSize: '1.5rem',
            marginBottom: '1rem',
            textAlign: 'center',
            color: palette.cream
          }}>
            🏭 Your Annual Carbon Footprint
          </h3>
          <input
            type="range"
            min="3"
            max="50"
            step="1"
            value={userCarbonFootprint}
            onChange={(e) => setUserCarbonFootprint(Number(e.target.value))}
            style={{
              width: '100%',
              height: '12px',
              borderRadius: '6px',
              background: `linear-gradient(to right, ${palette.fern} 0%, #eab308 50%, #ef4444 100%)`,
              outline: 'none',
              cursor: 'pointer'
            }}
          />
          <div style={{
            textAlign: 'center',
            marginTop: '1rem'
          }}>
            <span style={{
              fontSize: '3rem',
              fontWeight: '700',
              color: '#ef4444'
            }}>
              {userCarbonFootprint}
            </span>
            <span style={{
              fontSize: '1.25rem',
              color: palette.lightGreen,
              marginLeft: '0.5rem'
            }}>
              tons CO₂/year
            </span>
          </div>
        </div>

        {/* --- Play/Pause Button --- */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          style={{
            display: 'block',
            margin: '2rem auto 0',
            padding: '1rem 2rem',
            fontSize: '1.25rem',
            fontWeight: '600',
            color: 'white',
            background: `linear-gradient(135deg, ${palette.fern} 0%, ${palette.pine} 100%)`,
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
        >
          {isPlaying ? '⏸️ Pause' : '▶️ Play'} Rotation
        </button>
      </div>

      {/* --- Globe Comparison Section --- */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: window.innerWidth > 1024 ? '1fr 1fr' : '1fr',
        gap: '3rem',
        maxWidth: '1200px',
        margin: '0 auto 4rem'
      }}>
        {/* Current Path Globe */}
        <div style={{
          borderRadius: '20px',
          padding: '2rem',
          background: 'linear-gradient(135deg, rgba(127, 29, 29, 0.3) 0%, rgba(153, 27, 27, 0.2) 100%)',
          border: '2px solid rgba(239, 68, 68, 0.3)'
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '0.5rem',
            color: '#fca5a5'
          }}>
            🔥 Current Path
          </h3>
          <p style={{
            textAlign: 'center',
            fontSize: '1rem',
            opacity: 0.8,
            marginBottom: '2rem'
          }}>
            If everyone lived like you ({userCarbonFootprint} tons/year)
          </p>
          
          <ClimateGlobe impact={currentImpact} type="negative" isPlaying={isPlaying} rotationSpeed={rotationSpeed} />
          
          {/* Impact Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            {[
              { label: 'Ice Loss', value: `${currentImpact.iceLoss.toFixed(1)}%` },
              { label: 'Temperature', value: `+${currentImpact.temperatureRise.toFixed(1)}°C` },
              { label: 'Sea Level', value: `${currentImpact.seaLevelRise.toFixed(1)}m` },
              { label: 'Pollution', value: `${currentImpact.pollutionLevel.toFixed(0)}%` }
            ].map((stat, i) => (
              <div key={i} style={{
                padding: '1rem',
                borderRadius: '12px',
                textAlign: 'center',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.4)'
              }}>
                <div style={{
                  fontSize: '1.75rem',
                  fontWeight: '700',
                  marginBottom: '0.25rem',
                  color: '#fca5a5'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  opacity: 0.8
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainable Path Globe */}
        <div style={{
          borderRadius: '20px',
          padding: '2rem',
          background: `linear-gradient(135deg, ${palette.pine}50 0%, ${palette.forest}40 100%)`,
          border: `2px solid ${palette.fern}50`
        }}>
          <h3 style={{
            fontSize: '2rem',
            fontWeight: '700',
            textAlign: 'center',
            marginBottom: '0.5rem',
            color: palette.lightGreen
          }}>
            🌱 Sustainable Path
          </h3>
          <p style={{
            textAlign: 'center',
            fontSize: '1rem',
            opacity: 0.8,
            marginBottom: '2rem'
          }}>
            If everyone lived sustainably (3 tons/year)
          </p>
          
          <ClimateGlobe impact={sustainableImpact} type="positive" isPlaying={isPlaying} rotationSpeed={1} />
          
          {/* Impact Stats */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginTop: '2rem'
          }}>
            {[
              { label: 'Ice Loss', value: `${sustainableImpact.iceLoss.toFixed(1)}%` },
              { label: 'Temperature', value: `+${sustainableImpact.temperatureRise.toFixed(1)}°C` },
              { label: 'Sea Level', value: `${sustainableImpact.seaLevelRise.toFixed(1)}m` },
              { label: 'Pollution', value: `${sustainableImpact.pollutionLevel.toFixed(0)}%` }
            ].map((stat, i) => (
              <div key={i} style={{
                padding: '1rem',
                borderRadius: '12px',
                textAlign: 'center',
                background: `${palette.fern}30`,
                border: `1px solid ${palette.fern}60`
              }}>
                <div style={{
                  fontSize: '1.75rem',
                  fontWeight: '700',
                  marginBottom: '0.25rem',
                  color: palette.lightGreen
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: '0.875rem',
                  opacity: 0.8
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Impact Comparison Summary --- */}
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '2rem',
        background: `linear-gradient(135deg, ${palette.forest}90 0%, ${palette.pine}70 100%)`,
        borderRadius: '20px',
        border: `2px solid ${palette.sage}30`
      }}>
        <h3 style={{
          fontSize: '2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          color: palette.cream
        }}>
          📊 Your Impact vs. Sustainable Living
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          {[
            { label: 'Ice Saved', value: `${(currentImpact.iceLoss - sustainableImpact.iceLoss).toFixed(1)}%` },
            { label: 'Temperature Reduced', value: `${(currentImpact.temperatureRise - sustainableImpact.temperatureRise).toFixed(1)}°C` },
            { label: 'Sea Level Prevented', value: `${(currentImpact.seaLevelRise - sustainableImpact.seaLevelRise).toFixed(1)}m` },
            { label: 'Pollution Reduced', value: `${(currentImpact.pollutionLevel - sustainableImpact.pollutionLevel).toFixed(0)}%` }
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '1.5rem',
              background: `${palette.deepForest}80`,
              borderRadius: '12px',
              border: `1px solid ${palette.sage}30`
            }}>
              <div style={{
                fontSize: '0.875rem',
                opacity: 0.8,
                marginBottom: '0.5rem',
                textAlign: 'center',
                color: palette.sage
              }}>
                {item.label}
              </div>
              <div style={{
                fontSize: '1.75rem',
                fontWeight: '700',
                color: palette.lightGreen
              }}>
                {item.value}
              </div>
            </div>
          ))}
        </div>
        
        <div style={{
          textAlign: 'center',
          padding: '1.5rem',
          background: `${palette.fern}30`,
          borderRadius: '12px',
          border: `1px solid ${palette.fern}50`
        }}>
          <p style={{
            fontSize: '1.125rem',
            margin: 0,
            color: palette.cream
          }}>
            💡 Every ton of CO₂ you save makes a visible difference. Start your sustainability journey today!
          </p>
        </div>
      </div>

      {/* --- CO2 Volume Comparison Section --- */}
      <CO2VolumeComparison 
        userCarbonFootprint={userCarbonFootprint}
        selectedTimeframe={selectedTimeframe}
        isPlaying={isPlaying}
      />
    </div>
  );
};

export default ClimateSimulation;