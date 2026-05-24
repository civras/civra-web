import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
} from "lucide-react";

function Contact() {

  return (
    <section
      id="contact"
      className="py-32 px-6 max-w-5xl mx-auto"
    >

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-10 md:p-16 text-center"
      >

        {/* Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,255,0.14),transparent_70%)]"></div>

        <div className="relative z-10">

          <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            ¿Tienes un proyecto?
            <br />
            Hablemos.
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed text-lg">
            CIVRA desarrolla soluciones digitales modernas,
            sistemas personalizados y experiencias tecnológicas
            adaptadas a cada necesidad.
          </p>
<form
  action="https://formsubmit.co/contacto@civras.online"
  method="POST"
  className="max-w-2xl mx-auto flex flex-col gap-5"
>

  {/* Disable captcha */}
  <input
    type="hidden"
    name="_captcha"
    value="false"
  />

  {/* Subject */}
  <input
    type="hidden"
    name="_subject"
    value="Nuevo mensaje desde CIVRA"
  />

  {/* Redirect */}
  <input
    type="hidden"
    name="_next"
    value="https://civras.online"
  />

  {/* Nombre */}
  <input
    type="text"
    name="name"
    placeholder="Tu nombre"
    required
    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 outline-none focus:border-[#2563FF] transition"
  />

  {/* Email */}
  <input
    type="email"
    name="email"
    placeholder="Tu correo"
    required
    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 outline-none focus:border-[#2563FF] transition"
  />

  {/* Mensaje */}
  <textarea
    name="message"
    placeholder="Cuéntame sobre tu proyecto..."
    rows="6"
    required
    className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 outline-none focus:border-[#2563FF] transition resize-none"
  />

  {/* Botón */}
  <button
    type="submit"
    className="bg-[#2563FF] hover:bg-blue-500 transition-all duration-300 rounded-2xl py-4 font-semibold text-lg shadow-[0_0_30px_rgba(37,99,255,0.35)]"
  >
    Enviar mensaje
  </button>
<br></br>
</form>
          {/* CONTACT OPTIONS */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">

            {/* EMAIL */}
            <a
              href="mailto:contacto@civras.online"
              className="group w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#2563FF]/40 hover:bg-white/[0.06] transition-all duration-300"
            >

              <div className="p-3 rounded-xl bg-[#2563FF]/15 text-[#2563FF]">
                <Mail />
              </div>

              <div className="text-left">

                <p className="text-sm text-gray-500">
                  Correo
                </p>

                <p className="font-medium">
                  contacto@civras.online
                </p>

              </div>

            </a>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/543816659756"
              target="_blank"
              rel="noreferrer"
              className="group w-full md:w-auto flex items-center justify-center gap-4 px-8 py-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#2563FF]/40 hover:bg-white/[0.06] transition-all duration-300"
            >

              <div className="p-3 rounded-xl bg-[#2563FF]/15 text-[#2563FF]">
                <MessageCircle />
              </div>

              <div className="text-left">

                <p className="text-sm text-gray-500">
                  WhatsApp
                </p>

                <p className="font-medium">
                  Contactar ahora
                </p>

              </div>

            </a>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Contact;