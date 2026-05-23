import {
  Monitor,
  LayoutDashboard,
  Paintbrush,
  Wrench,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Monitor size={32} />,
    title: "Desarrollo Web",
    desc: "Sitios modernos y personalizados.",
  },

  {
    icon: <LayoutDashboard size={32} />,
    title: "Sistemas",
    desc: "Automatización y herramientas digitales.",
  },

  {
    icon: <Paintbrush size={32} />,
    title: "Diseño Digital",
    desc: "Contenido visual e identidad gráfica.",
  },

  {
    icon: <Wrench size={32} />,
    title: "Soporte Técnico",
    desc: "Mantenimiento y soluciones informáticas.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="py-32 px-6 max-w-7xl mx-auto"
    >
      <div className="text-center mb-20">
        <h2 className="text-4xl font-bold mb-4">
          Servicios
        </h2>

        <p className="text-gray-400">
          Soluciones digitales adaptadas a cada necesidad.
        </p>
      </div>

     <motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
>

        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:border-[#2563FF]/40 hover:bg-white/[0.05] transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(37,99,255,0.12)]"
          >
            <div className="text-[#2563FF] mb-6">
              {service.icon}
            </div>

            <h3 className="text-2xl font-semibold mb-3">
              {service.title}
            </h3>

            <p className="text-gray-400 leading-relaxed">
              {service.desc}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;