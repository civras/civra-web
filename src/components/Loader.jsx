import { motion, AnimatePresence } from "framer-motion";
import imagotipo from "../assets/logos/imagotipo.png";

function Loader({ loading }) {

  return (

    <AnimatePresence>

      {loading && (

        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0E1117]"
        >

          {/* Glow */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.2, 0.35, 0.2],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute w-[400px] h-[400px] bg-[#2563FF] rounded-full blur-[120px]"
          />

          {/* Logo */}
          <motion.img
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            src={imagotipo}
            alt="CIVRA"
            className="relative z-10 w-[220px] md:w-[320px]"
          />

        </motion.div>

      )}

    </AnimatePresence>

  );
}

export default Loader;