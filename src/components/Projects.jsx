import { motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import agenda1 from "../assets/projects/Agenda/1.png";
import agenda2 from "../assets/projects/Agenda/2.png";
import agenda3 from "../assets/projects/Agenda/3.png";
import agenda4 from "../assets/projects/Agenda/4.png";

import gestion1 from "../assets/projects/Gestion-Comunal/1.png";
import gestion2 from "../assets/projects/Gestion-Comunal/2.png";
import gestion3 from "../assets/projects/Gestion-Comunal/3.png";
import gestion4 from "../assets/projects/Gestion-Comunal/4.png";

import invitaciones1 from "../assets/projects/Invitaciones/1.png";
import invitaciones2 from "../assets/projects/Invitaciones/2.png";
import invitaciones3 from "../assets/projects/Invitaciones/3.png";
import invitaciones4 from "../assets/projects/Invitaciones/4.png";

import anuncios1 from "../assets/projects/Pantalla-Anuncios/1.png";
import anuncios2 from "../assets/projects/Pantalla-Anuncios/2.png";
import anuncios3 from "../assets/projects/Pantalla-Anuncios/3.png";
import anuncios4 from "../assets/projects/Pantalla-Anuncios/4.png";

import { useEffect, useState } from "react";

const projects = [
  {
    title: "Sistema de Gestión Comunal",
    description:
      "Plataforma orientada a administración comunal, gestión de trámites, tareas, herramientas y documentación.",
    images: [gestion1, gestion2, gestion3, gestion4],
    tags: ["PHP", "MySQL", "Gestión", "Administración"],
  },

  {
    title: "Agenda Inteligente PWA",
    description:
      "Agenda digital instalable con calendario, recordatorios automáticos y notificaciones móviles.",
    images: [agenda1, agenda2, agenda3, agenda4],
    tags: ["PWA", "JavaScript", "Notificaciones", "Calendario"],
  },

  {
    title: "Invitaciones Digitales",
    description:
      "Invitaciones digitales dinámicas y personalizadas con integración visual moderna.",
    images: [invitaciones1, invitaciones2, invitaciones3, invitaciones4],
    tags: ["Diseño", "Eventos", "Responsive", "Digital"],
  },

  {
    title: "Pantalla de Anuncios",
    description:
      "Sistema de anuncios administrables con actualización automática y visualización en tiempo real.",
    images: [anuncios1, anuncios2, anuncios3, anuncios4],
    tags: ["Dashboard", "Tiempo Real", "Pantallas", "Admin"],
  },
];

function Projects() {

  const [currentIndexes, setCurrentIndexes] = useState(
    projects.map(() => 0)
  );
const [selectedProject, setSelectedProject] = useState(null);

const [modalImageIndex, setModalImageIndex] = useState(0);
  useEffect(() => {

    const interval = setInterval(() => {

      setCurrentIndexes((prev) =>
        prev.map((index, projectIndex) => {

          const totalImages =
            projects[projectIndex].images.length;

          return (index + 1) % totalImages;
        })
      );

    }, 3500);

    return () => clearInterval(interval);

  }, []);

  return (
    <section
      id="projects"
      className="py-32 px-6 max-w-7xl mx-auto"
    >

      <div className="text-center mb-20">

        <h2 className="text-4xl font-bold mb-4">
          Proyectos
        </h2>

        <p className="text-gray-400">
          Soluciones digitales desarrolladas bajo CIVRA.
        </p>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-10"
      >

        {projects.map((project, index) => (

          <div
  onClick={() => {
    setSelectedProject(project);
    setModalImageIndex(0);
  }}
            key={index}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl hover:border-[#2563FF]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_60px_rgba(37,99,255,0.15)]"
          >

            {/* IMAGE */}
            <div className="relative overflow-hidden">

              <img
                src={project.images[currentIndexes[index]]}
                alt={project.title}
                className="w-full h-[220px] md:h-[320px] object-cover transition-all duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1117] via-transparent to-transparent opacity-90"></div>

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-[radial-gradient(circle_at_top,rgba(37,99,255,0.18),transparent_70%)]"></div>

              {/* Dots */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">

                {project.images.map((_, i) => (

                  <div
                    key={i}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      currentIndexes[index] === i
                        ? "bg-[#2563FF] w-6"
                        : "bg-white/40"
                    }`}
                  ></div>

                ))}

              </div>

            </div>

            {/* CONTENT */}
            <div className="relative p-8">

              <h3 className="text-3xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">

                {project.tags.map((tag, i) => (

                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
                  >
                    {tag}
                  </span>

                ))}

              </div>

            </div>

          </div>

        ))}

      </motion.div>
{/* MODAL */}
{selectedProject && (

  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-6">

    {/* Close */}
    <button
      onClick={() => setSelectedProject(null)}
      className="absolute top-4 right-4 md:top-6 md:right-6 z-50 bg-white/10 hover:bg-white/20 transition p-3 rounded-full"
    >
      <X size={24} />
    </button>

    <div className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-[#11151d] border border-white/10 rounded-3xl shadow-[0_0_80px_rgba(37,99,255,0.12)]">

      {/* IMAGE */}
      <div className="relative">

        <img
          src={selectedProject.images[modalImageIndex]}
          alt={selectedProject.title}
          className="w-full max-h-[75vh] object-contain bg-black"
        />

        {/* Left */}
        <button
          onClick={() =>
            setModalImageIndex(
              (prev) =>
                (prev - 1 + selectedProject.images.length) %
                selectedProject.images.length
            )
          }
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 transition p-2 md:p-3 rounded-full"
        >
          <ChevronLeft />
        </button>

        {/* Right */}
        <button
          onClick={() =>
            setModalImageIndex(
              (prev) =>
                (prev + 1) %
                selectedProject.images.length
            )
          }
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 transition p-2 md:p-3 rounded-full"
        >
          <ChevronRight />
        </button>

      </div>

      {/* CONTENT */}
      <div className="p-5 md:p-10">

        <h3 className="text-2xl md:text-4xl font-bold mb-5">
          {selectedProject.title}
        </h3>

        <p className="text-gray-400 leading-relaxed mb-8 text-lg">
          {selectedProject.description}
        </p>

        <div className="flex flex-wrap gap-3">

          {selectedProject.tags.map((tag, i) => (

            <span
              key={i}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
            >
              {tag}
            </span>

          ))}

        </div>

      </div>

    </div>

  </div>

)}
    </section>
  );
}
export default Projects;