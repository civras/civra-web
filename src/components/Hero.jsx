import { motion } from "framer-motion";
import imagotipo from "../assets/logos/imagotipo.png";

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">

      {/* Glow */}
      <motion.div
  animate={{
    scale: [1, 1.1, 1],
    opacity: [0.15, 0.25, 0.15],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute w-[500px] h-[500px] bg-[#2563FF] blur-[120px] rounded-full"
/>

      <div className="relative z-10 text-center max-w-4xl">

        <motion.img
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.03 }}
  transition={{ duration: 0.8 }}
  src={imagotipo}
  alt="CIVRA"
  className="w-[220px] md:w-[420px] mx-auto mb-8"
/>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-xl md:text-2xl text-gray-300 mb-6"
        >
          Tecnología • Diseño • Sistemas
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Soluciones digitales modernas para proyectos, negocios y sistemas personalizados.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#projects">
            <button className="bg-[#2563FF] hover:bg-blue-500 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold shadow-[0_0_30px_rgba(37,99,255,0.35)] hover:scale-105">
              Ver proyectos
            </button>
          </a>
<a href="#contact">
<button className="border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 px-8 py-4 rounded-2xl font-semibold hover:scale-105">
  Contactar
</button>
</a>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;