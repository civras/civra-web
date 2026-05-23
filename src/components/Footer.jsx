import logotipo from "../assets/logos/logotipo.png";
function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">

      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center">

        <img
          src={logotipo}
          alt="CIVRA"
          className="w-[140px] mb-4 opacity-90"
        />

        <p className="text-gray-500 text-sm">
          © 2026 CIVRA — Tecnología • Diseño • Sistemas
        </p>

      </div>

    </footer>
  );
}

export default Footer;