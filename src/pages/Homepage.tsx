import { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text3D, Center } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import heroImage from '@/assets/hero-campus.jpg';

// 3D Campus Scene Component
const CampusScene = () => {
  const meshRef = useRef<any>();
  const floatingRef1 = useRef<any>();
  const floatingRef2 = useRef<any>();

  useEffect(() => {
    if (meshRef.current) {
      gsap.to(meshRef.current.rotation, {
        y: Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: "none"
      });
    }

    // Floating animations for academic elements
    if (floatingRef1.current) {
      gsap.to(floatingRef1.current.position, {
        y: "+=0.5",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
      });
    }

    if (floatingRef2.current) {
      gsap.to(floatingRef2.current.position, {
        y: "+=0.3",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        delay: 0.5
      });
    }
  }, []);

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffd700" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#40e0d0" />
      
      <Center>
        <group ref={meshRef}>
          {/* Main building */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[2, 3, 1]} />
            <meshStandardMaterial color="#1a1a2e" />
          </mesh>
          
          {/* Academic elements */}
          <mesh ref={floatingRef1} position={[-3, 1, 0]}>
            <sphereGeometry args={[0.3]} />
            <meshStandardMaterial 
              color="#ffd700" 
              emissive="#ffd700" 
              emissiveIntensity={0.2} 
            />
          </mesh>
          
          <mesh ref={floatingRef2} position={[3, 1, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 1]} />
            <meshStandardMaterial 
              color="#40e0d0" 
              emissive="#40e0d0" 
              emissiveIntensity={0.2} 
            />
          </mesh>
        </group>
      </Center>
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={1}
      />
    </>
  );
};

const Homepage = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(34, 40, 60, 0.8), rgba(34, 40, 60, 0.9)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero opacity-80"></div>
        
        {/* 3D Scene */}
        <div className="absolute right-0 top-0 w-1/2 h-full">
          <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
            <CampusScene />
          </Canvas>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h1 className="academic-heading text-5xl md:text-7xl font-bold leading-tight">
                Shaping Future
                <br />
                <span className="text-accent">Leaders</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                Excellence in Education — Where innovation meets tradition to create tomorrow's visionaries.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="glow-hover group">
                  Explore Programs
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" className="glow-hover">
                  Virtual Tour
                </Button>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="academic-heading text-3xl font-bold">15K+</div>
                  <p className="text-muted-foreground">Students</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="academic-heading text-3xl font-bold">200+</div>
                  <p className="text-muted-foreground">Programs</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="academic-heading text-3xl font-bold">50+</div>
                  <p className="text-muted-foreground">Years</p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="academic-heading text-4xl font-bold mb-4">
              Start Your Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover world-class education opportunities and join a community of excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/departments" className="block group">
                <div className="interactive-card glass p-8 rounded-2xl h-full">
                  <div className="bg-gradient-primary p-3 rounded-lg w-fit mb-6">
                    <BookOpen className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    Departments
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Explore our comprehensive range of academic departments and specialized programs.
                  </p>
                  <Button variant="ghost" className="group-hover:bg-primary/10">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/about" className="block group">
                <div className="interactive-card glass p-8 rounded-2xl h-full">
                  <div className="bg-gradient-accent p-3 rounded-lg w-fit mb-6">
                    <Users className="h-8 w-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-accent transition-colors">
                    About Us
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Learn about our rich history, mission, and commitment to academic excellence.
                  </p>
                  <Button variant="ghost" className="group-hover:bg-accent/10">
                    Discover More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/contact" className="block group">
                <div className="interactive-card glass p-8 rounded-2xl h-full">
                  <div className="bg-gradient-primary p-3 rounded-lg w-fit mb-6">
                    <Award className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    Get Started
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Ready to apply? Contact our admissions team and begin your academic journey.
                  </p>
                  <Button variant="ghost" className="group-hover:bg-primary/10">
                    Contact Us
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;