import React, { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import './App.css';

// 3D City Component
function City({ scale = 1 }) {
  return (
    <group scale={scale}>
      {/* Buildings with solar panels */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[(i % 4 - 1.5) * 3, 1.5, Math.floor(i / 4) * 3 - 1.5]}>
          <boxGeometry args={[1.5, 3, 1.5]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.2} />
        </mesh>
      ))}
      
      {/* Ground with greenery */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#065f46" />
      </mesh>
      
      {/* Trees */}
      {[...Array(12)].map((_, i) => (
        <group key={`tree-${i}`} position={[(Math.random() - 0.5) * 15, 0, (Math.random() - 0.5) * 15]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 1]} />
            <meshStandardMaterial color="#78350f" />
          </mesh>
          <mesh position={[0, 1.2, 0]}>
            <sphereGeometry args={[0.4, 8, 8]} />
            <meshStandardMaterial color="#059669" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// Globe Component
function Globe({ scale = 1 }) {
  return (
    <mesh scale={scale}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshStandardMaterial 
        color="#3b82f6" 
        emissive="#1e40af" 
        emissiveIntensity={0.3}
        wireframe={false}
      />
    </mesh>
  );
}

// Molecular Structure Component
function MolecularStructure({ scale = 1 }) {
  return (
    <group scale={scale}>
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(angle) * 2, Math.sin(angle) * 2, 0]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.5} />
          </mesh>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// Tech Icons Component
function TechIcons({ scale = 1 }) {
  return (
    <group scale={scale}>
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[(i - 2) * 2, 0, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'][i]} 
            emissive={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'][i]}
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3D Scene Component
function Scene3D({ slideIndex }) {
  const sceneComponents = {
    0: <City scale={1.5} />,
    1: <Globe scale={1.2} />,
    2: <MolecularStructure scale={1} />,
    3: <TechIcons scale={1} />,
    4: <TechIcons scale={0.8} />,
    5: <Globe scale={1} />,
    6: <City scale={1.2} />,
    7: <City scale={1.3} />,
    8: <TechIcons scale={1} />,
    9: <MolecularStructure scale={1.2} />,
    10: <City scale={2} />,
  };

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 5, 10]} />
      <OrbitControls enableZoom={true} enablePan={true} autoRotate autoRotateSpeed={0.5} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <Suspense fallback={null}>
        {sceneComponents[slideIndex] || <City />}
      </Suspense>
    </>
  );
}

// Slide Data
const slides = [
  {
    title: "Verdura – The Green Citadel of Tomorrow",
    subtitle: "A Futuristic Smart City Model",
    content: "Verdura is a futuristic smart city model designed to be self-sustaining and eco-friendly. It integrates AI, renewable energy, nanotechnology, and ecological protection.",
    duration: "30s"
  },
  {
    title: "The Problem",
    subtitle: "Urban Sustainability Crisis",
    content: "Cities consume massive energy and produce high emissions. Climate risks: heat stress, water scarcity, pollution. Infrastructure is unsustainable, and marginalized communities suffer most.",
    duration: "45s"
  },
  {
    title: "Background Research",
    subtitle: "Scientific Foundation",
    content: "Research shows AI can optimize energy use in real time. Nanoparticles like cobalt oxide and ferrites absorb heat/light efficiently. Hybrid energy systems with LFP batteries and supercapacitors balance power flow. Green synthesis methods using tea extract and yogurt make coatings safer and cheaper.",
    duration: "50s"
  },
  {
    title: "Our Hypothesis",
    subtitle: "Integrated Solution Approach",
    content: "Cities can become self-sufficient and climate-adaptive by combining AI energy management, renewable energy systems, eco-friendly construction materials, and ecological protection systems.",
    duration: "40s"
  },
  {
    title: "Research Methods",
    subtitle: "Multi-Stakeholder Approach",
    content: "Expert feedback from engineers, scientists, planners. Scientific review of material properties and energy models. Community input through surveys and workshops.",
    duration: "35s"
  },
  {
    title: "Key Results",
    subtitle: "Validated Findings",
    content: "Simplicity equals scalability. Cobalt-based materials show strong performance. Green synthesis is sustainable. Hybrid energy system improves efficiency. Team improved communication and collaboration.",
    duration: "45s"
  },
  {
    title: "The Verdura Solution",
    subtitle: "Five Integrated Technologies",
    content: "1. AI Energy Management 2. Nanotech Solar Surfaces 3. Biodegradable Nano-Bricks 4. Tree Warming & Soil Protection 5. Salt & Moisture Condensation Units. Impact: Lower emissions and energy waste. Protect greenery and provide water. Inclusive design with community voices. Scalable with existing technology.",
    duration: "60s"
  },
  {
    title: "Sustainability & Community",
    subtitle: "Inclusive Green Future",
    content: "Inclusive planning with local voices. Eco-friendly materials and renewable systems. Scalable to any city size. Educational outreach through workshops and simulations.",
    duration: "50s"
  },
  {
    title: "Team Reflections",
    subtitle: "Lessons Learned",
    content: "Learned that simplicity drives innovation. Collaboration strengthened the project. Real-world feedback made Verdura more practical. Project became a shared vision, not just an idea.",
    duration: "40s"
  },
  {
    title: "Next Steps",
    subtitle: "Path to Implementation",
    content: "Simulate energy systems and materials. Partner with universities for testing. Expand community engagement. Prepare Verdura for pilot implementation.",
    duration: "45s"
  },
  {
    title: "Building Tomorrow, Together",
    subtitle: "Join the Green Revolution",
    content: "Verdura transforms cities into sustainable, inclusive ecosystems. Let's build the future together.",
    duration: "30s"
  }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      const duration = parseInt(slides[currentSlide].duration) * 1000;
      timer = setTimeout(() => {
        if (currentSlide < slides.length - 1) {
          setCurrentSlide(currentSlide + 1);
        } else {
          setIsPlaying(false);
        }
      }, duration);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentSlide]);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-blue-900 text-white overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="fixed inset-0 z-0">
        <Canvas>
          <Scene3D slideIndex={currentSlide} />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-verdura-green">Verdura</h1>
              <p className="text-sm text-gray-300">The Green Citadel of Tomorrow</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-300">Team: Avreen, Khushal, Rohan, Nabonita, Avrosina</p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-4xl w-full bg-black bg-opacity-60 backdrop-blur-md rounded-2xl p-12 shadow-2xl border border-verdura-green border-opacity-30">
            <div className="text-center mb-8">
              <h2 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-verdura-green to-verdura-blue animate-pulse-slow">
                {slides[currentSlide].title}
              </h2>
              <h3 className="text-2xl text-verdura-gold mb-6">
                {slides[currentSlide].subtitle}
              </h3>
            </div>
            
            <div className="text-lg leading-relaxed text-gray-200 mb-8 min-h-[200px]">
              {slides[currentSlide].content.split('. ').map((sentence, idx) => (
                <p key={idx} className="mb-4">{sentence}{sentence.endsWith('.') ? '' : '.'}</p>
              ))}
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-verdura-green to-verdura-blue h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-center text-sm text-gray-400 mt-2">
                Slide {currentSlide + 1} of {slides.length}
              </p>
            </div>
          </div>
        </main>

        {/* Controls */}
        <footer className="p-6 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <button
              onClick={prevSlide}
              disabled={currentSlide === 0}
              className="px-6 py-3 bg-verdura-blue hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              ← Previous
            </button>

            <button
              onClick={togglePlay}
              className="px-8 py-3 bg-verdura-green hover:bg-green-600 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              {isPlaying ? '⏸ Pause' : '▶ Play'}
            </button>

            <button
              onClick={nextSlide}
              disabled={currentSlide === slides.length - 1}
              className="px-6 py-3 bg-verdura-blue hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Next →
            </button>
          </div>

          {/* Project Link */}
          <div className="text-center mt-4">
            <a 
              href="https://joinlaunchpad.com/#/projects/6223/green-citadel-of-tomorrow"
              target="_blank"
              rel="noopener noreferrer"
              className="text-verdura-gold hover:text-yellow-300 underline text-sm"
            >
              View Project on Launchpad
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
