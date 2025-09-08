import { useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";

function App() {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Particles background */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: "#000000" },
          fpsLimit: 120,
          interactivity: {
            events: {
              onClick: { enable: true, mode: "push" },
              onHover: { enable: true, mode: "repulse" },
              resize: true,
            },
            modes: {
              push: { quantity: 4 },
              repulse: { distance: 100, duration: 0.4 },
            },
          },
          particles: {
            color: { value: "#ffffff" },
            links: { color: "#ffffff", distance: 150, enable: true, opacity: 0.5, width: 1 },
            collisions: { enable: true },
            move: { enable: true, speed: 2, outModes: { default: "bounce" } },
            number: { value: 50, density: { enable: true, area: 800 } },
            opacity: { value: 0.5 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 5 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0"
      />

      {/* Hero Section */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <ReactTyped
            strings={[
              "Hey Riya 👋",
              "Congratulations on TCS Bengaluru 🎉",
              "I built this just for you 💖",
            ]}
            typeSpeed={40}
            backSpeed={50}
            loop
          />
        </h1>
        <p className="text-lg md:text-2xl mt-4">
          From our Chandigarh Engineering College memories to this moment...  
          this journey has been truly special ✨
        </p>
      </motion.div>

      {/* Proposal Section */}
      <motion.div
        className="relative z-10 mt-16 p-8 bg-gray-900 rounded-2xl shadow-2xl max-w-lg"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-6">Will you be mine forever? ❤️</h2>
        <div className="flex gap-4 justify-center">
          <button className="px-6 py-2 bg-green-500 rounded-full text-white font-semibold hover:bg-green-600 transition">
            Yes ✅
          </button>
          <button className="px-6 py-2 bg-red-500 rounded-full text-white font-semibold hover:bg-red-600 transition">
            Let’s stay friends 🤝
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default App;

