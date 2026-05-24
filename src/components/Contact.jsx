import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

function Contact() {

  const form = useRef();

  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {

    e.preventDefault();

    setSending(true);

    emailjs
      .sendForm(
        "service_euyxo7h",
        "template_zzxbuit",
        form.current,
        "ZbjXX_fa12tDPpNCZ"
      )
      .then(
        () => {

          setSending(false);
          setSuccess(true);

          form.current.reset();

          setTimeout(() => {
            setSuccess(false);
          }, 4000);

        },
        (error) => {

          setSending(false);

          console.log(error.text);

          alert("Ocurrió un error al enviar el mensaje.");

        }
      );
  };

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

          {/* FORM */}
          <form
            ref={form}
            onSubmit={sendEmail}
            className="max-w-2xl mx-auto flex flex-col gap-5"
          >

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

            {/* Button */}
            <button
              type="submit"
              disabled={sending}
              className="bg-[#2563FF] hover:bg-blue-500 transition-all duration-300 rounded-2xl py-4 font-semibold text-lg shadow-[0_0_30px_rgba(37,99,255,0.35)] disabled:opacity-60"
            >
              {sending ? "Enviando..." : "Enviar mensaje"}
            </button>

            {/* Success */}
            {success && (
              <p className="text-green-400 font-medium mt-2">
                Mensaje enviado correctamente 🚀
              </p>
            )}

          </form>

        </div>

      </motion.div>

    </section>
  );
}

export default Contact;