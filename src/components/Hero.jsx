import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  Mail,
  Github,
  Linkedin,
  Twitter,
  ArrowDown,
  Sparkles,
  Zap,
  Code,
  Palette,
  Star,
  Heart,
} from "lucide-react";
import resumeFile from "../assets/Resume.pdf";

const Hero = () => {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -50]);

  // Mouse tracking for magnetic effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!vantaEffect) {
      import("vanta/dist/vanta.birds.min.js").then((VANTA) => {
        setVantaEffect(
          VANTA.default.birds({
            el: vantaRef.current,
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.0,
            minWidth: 200.0,
            scale: 1.0,
            scaleMobile: 1.0,
            backgroundColor: 0x0a0a0a,
            color1: 0x3b82f6,
            color2: 0x8b5cf6,
            colorMode: "lerpGradient",
            birdSize: 1.5,
            wingSpan: 20.0,
            speedLimit: 4.0,
            separation: 50.0,
            alignment: 1.0,
            cohesion: 1.0,
            quantity: 3.0,
          })
        );
      });
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  // Enhanced floating animations with more variety
  const floatingVariants = {
    float1: {
      y: [0, -30, 0],
      x: [0, 10, 0],
      rotate: [0, 5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
    float2: {
      y: [0, 25, 0],
      x: [0, -15, 0],
      rotate: [0, -8, 0],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      },
    },
    float3: {
      y: [0, -40, 0],
      x: [0, 20, 0],
      rotate: [0, 12, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 2,
      },
    },
    float4: {
      y: [0, 35, 0],
      x: [0, -25, 0],
      rotate: [0, -15, 0],
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 3,
      },
    },
  };

  // Glitch text effect variants
  const glitchVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
    glitch: {
      x: [0, -2, 2, -2, 0],
      y: [0, 2, -2, 2, 0],
      transition: {
        duration: 0.2,
        repeat: 3,
        repeatType: "reverse",
      },
    },
  };

  // Magnetic effect for interactive elements
  const magneticVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.3 },
    },
  };

  // Enhanced name animation with morphing effect
  const nameVariants = {
    hidden: {
      opacity: 0,
      x: -100,
      filter: "blur(10px)",
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1,
      },
    },
  };

  // Individual name part animations
  const khalidVariants = {
    hidden: {
      opacity: 0,
      x: -200,
      filter: "blur(10px)",
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.3,
      },
    },
  };

  const ahmadVariants = {
    hidden: {
      opacity: 0,
      x: 200,
      filter: "blur(10px)",
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.6,
      },
    },
  };

  const razaVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      filter: "blur(10px)",
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: 0.9,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Enhanced button animations
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 1.5,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      y: -5,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1,
      },
    },
  };

  // Enhanced social media animations
  const socialVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        delay: 2.2,
      },
    },
  };

  const socialItemVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -180 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.3,
      rotate: 360,
      y: -10,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // Particle animation variants
  const particleVariants = {
    float: {
      y: [0, -100, 0],
      x: [0, 20, 0],
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      transition: {
        duration: Math.random() * 4 + 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: Math.random() * 3,
      },
    },
  };

  return (
    <section
      ref={vantaRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900"
    >
      {/* Enhanced Animated Background Elements */}
      <motion.div
        variants={floatingVariants}
        animate="float1"
        className="absolute top-20 left-20 w-24 h-24 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full blur-xl"
        style={{
          filter: "blur(40px)",
        }}
      />
      <motion.div
        variants={floatingVariants}
        animate="float2"
        className="absolute top-40 right-32 w-36 h-36 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full blur-xl"
        style={{
          filter: "blur(50px)",
        }}
      />
      <motion.div
        variants={floatingVariants}
        animate="float3"
        className="absolute bottom-32 left-1/4 w-28 h-28 bg-gradient-to-r from-pink-500/30 to-red-500/30 rounded-full blur-xl"
        style={{
          filter: "blur(45px)",
        }}
      />
      <motion.div
        variants={floatingVariants}
        animate="float4"
        className="absolute top-1/2 right-1/4 w-20 h-20 bg-gradient-to-r from-green-500/30 to-blue-500/30 rounded-full blur-xl"
        style={{
          filter: "blur(35px)",
        }}
      />

      {/* Enhanced Floating Icons with Magnetic Effect */}
      <motion.div
        variants={floatingVariants}
        animate="float1"
        className="absolute top-1/4 right-1/4 text-blue-400/40"
        whileHover={{ scale: 1.5, rotate: 360 }}
        transition={{ duration: 0.5 }}
      >
        <Code size={48} />
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="float2"
        className="absolute bottom-1/4 left-1/3 text-purple-400/40"
        whileHover={{ scale: 1.5, rotate: -360 }}
        transition={{ duration: 0.5 }}
      >
        <Palette size={40} />
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="float3"
        className="absolute top-1/3 left-1/2 text-pink-400/40"
        whileHover={{ scale: 1.5, rotate: 360 }}
        transition={{ duration: 0.5 }}
      >
        <Zap size={36} />
      </motion.div>
      <motion.div
        variants={floatingVariants}
        animate="float4"
        className="absolute bottom-1/3 right-1/3 text-green-400/40"
        whileHover={{ scale: 1.5, rotate: -360 }}
        transition={{ duration: 0.5 }}
      >
        <Star size={32} />
      </motion.div>

      <div
        ref={containerRef}
        className="container-custom text-center relative z-10"
        style={{ y }}
      >
        <motion.div
          variants={glitchVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Enhanced Greeting with Sparkle Effect */}
          <motion.div
            variants={letterVariants}
            className="flex items-center justify-center gap-3 text-lg text-blue-300 mb-4"
          >
            <motion.div
              animate={{
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-2xl"
            >
              👋
            </motion.div>
            <motion.span
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Hello, I'm
            </motion.span>
            <motion.div
              animate={{
                rotate: [0, -15, 15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="text-2xl"
            >
              ✨
            </motion.div>
          </motion.div>

          {/* Enhanced Name with Glitch Effect */}
          <motion.h1
            variants={nameVariants}
            initial="hidden"
            animate="visible"
            className="text-6xl md:text-8xl font-bold text-white mb-4 perspective-3d"
            whileHover="glitch"
          >
            <motion.span
              className="inline-block transform-3d hover:rotate-y-12 transition-transform duration-500 text-shadow"
              variants={khalidVariants}
            >
              Khalid
            </motion.span>
            <motion.span
              className="inline-block transform-3d hover:rotate-y-12 transition-transform duration-500 text-shadow ml-4"
              variants={ahmadVariants}
            >
              Ahmad
            </motion.span>
            <br />
            <motion.span
              className="inline-block transform-3d hover:rotate-y-12 transition-transform duration-500 text-shadow"
              variants={razaVariants}
            >
              Raza
            </motion.span>
          </motion.h1>

          {/* Enhanced Title with Morphing Effect */}
          <motion.div variants={letterVariants} className="relative">
            <h2 className="text-2xl md:text-4xl font-semibold text-blue-300 mb-2">
              I'm a{" "}
              <motion.span
                className="gradient-text font-bold"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  backgroundSize: "200% 200%",
                }}
              >
                Frontend Developer
              </motion.span>
            </h2>
            <motion.div
              animate={{
                opacity: [1, 0, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-block w-1 h-8 bg-blue-400 ml-1 rounded-full"
            />
          </motion.div>

          {/* Enhanced Tagline */}
          <motion.p
            variants={letterVariants}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            animate={{
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Crafting beautiful, responsive, and user-friendly web experiences
            with modern technologies and creative design solutions.
          </motion.p>

          {/* Enhanced CTA Buttons with Magnetic Effect */}
          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
          >
            <motion.a
              href={resumeFile}
              download="Khalid_Ahmad_Raza_Resume.pdf"
              variants={magneticVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="btn-primary flex items-center gap-2 group relative overflow-hidden"
              style={{
                x: (mousePosition.x - 400) * 0.1,
                y: (mousePosition.y - 300) * 0.1,
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <Download size={20} className="group-hover:animate-bounce" />
              Download Resume
            </motion.a>

            <motion.button
              variants={magneticVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="btn-secondary flex items-center gap-2 group relative overflow-hidden"
              style={{
                x: (mousePosition.x - 400) * 0.1,
                y: (mousePosition.y - 300) * 0.1,
              }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/20 to-transparent"
                animate={{
                  x: ["-100%", "100%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
              <Mail size={20} className="group-hover:animate-pulse" />
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            variants={socialVariants}
            initial="hidden"
            animate="visible"
            className="flex justify-center gap-6 mt-12"
          >
            {[
              {
                icon: Github,
                href: "#",
                label: "GitHub",
                color: "hover:text-gray-400",
              },
              {
                icon: Linkedin,
                href: "#",
                label: "LinkedIn",
                color: "hover:text-blue-400",
              },
              {
                icon: Twitter,
                href: "#",
                label: "Twitter",
                color: "hover:text-sky-400",
              },
              {
                icon: Mail,
                href: "#",
                label: "Email",
                color: "hover:text-red-400",
              },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                variants={socialItemVariants}
                whileHover="hover"
                href={social.href}
                className={`w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300 border border-white/20 ${social.color}`}
                aria-label={social.label}
                style={{
                  x: (mousePosition.x - 400) * 0.05,
                  y: (mousePosition.y - 300) * 0.05,
                }}
              >
                <social.icon size={28} />
              </motion.a>
            ))}
          </motion.div>

          {/* Enhanced Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{
                y: [0, 15, 0],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex flex-col items-center text-white/60"
            >
              <span className="text-sm mb-2 font-medium">Scroll Down</span>
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <ArrowDown size={24} />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Particle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            variants={particleVariants}
            animate="float"
          />
        ))}

        {/* Special floating hearts */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-pink-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          >
            <Heart size={16} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
