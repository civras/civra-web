import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import CursorGlow from "./components/CursorGlow";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Contact from "./components/Contact";

function App() {
  const [loading, setLoading] = useState(true);

useEffect(() => {

  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);

}, []);
  return (
    <div className="relative bg-[#0E1117] text-white min-h-screen overflow-x-hidden">
      <Loader loading={loading} />
      <CursorGlow />
      {/* Background Glow */}
<div className="fixed inset-0 -z-10">

  <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-[#2563FF]/20 blur-[140px] rounded-full"></div>

  <div className="absolute bottom-[-250px] right-[-200px] w-[600px] h-[600px] bg-blue-500/10 blur-[160px] rounded-full"></div>

</div>
<div
  className="fixed inset-0 -z-20 opacity-[0.03]"
  style={{
    backgroundImage: `
      linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
    `,
    backgroundSize: '80px 80px',
  }}
></div>
      <Navbar />
      <Hero />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;