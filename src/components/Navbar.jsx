import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import logotipo from "../assets/logos/logotipo.png";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#0E1117]/60 border-b border-white/10 shadow-[0_0_40px_rgba(37,99,255,0.05)]">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <img
            src={logotipo}
            alt="CIVRA"
            className="h-10 w-auto"
          />

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">

            <a
              href="#"
              className="hover:text-white transition"
            >
              Inicio
            </a>

            <a
              href="#services"
              className="hover:text-white transition"
            >
              Servicios
            </a>

            <a
              href="#projects"
              className="hover:text-white transition"
            >
              Proyectos
            </a>

            <a
              href="#contact"
              className="hover:text-white transition"
            >
              Contacto
            </a>

          </div>

          {/* Desktop Button */}
          <button className="hidden md:block bg-[#2563FF] hover:bg-blue-500 transition px-5 py-2 rounded-xl font-medium">
            Hablemos
          </button>

          {/* Mobile Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden z-[60]"
          >
            <Menu size={30} />
          </button>

        </div>

      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#0E1117]/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >

            {/* Close */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-6"
            >
              <X size={34} />
            </button>

            {/* Links */}
            <div className="flex flex-col items-center gap-10 text-3xl font-semibold">

              <a
                href="#"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#2563FF] transition"
              >
                Inicio
              </a>

              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#2563FF] transition"
              >
                Servicios
              </a>

              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#2563FF] transition"
              >
                Proyectos
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="hover:text-[#2563FF] transition"
              >
                Contacto
              </a>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}

export default Navbar;