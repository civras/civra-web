import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function CursorGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };

  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 200,
        y: position.y - 200,
      }}
      transition={{
        type: "spring",
        damping: 30,
        stiffness: 120,
        mass: 0.5,
      }}
      className="pointer-events-none fixed z-0 w-[400px] h-[400px] rounded-full bg-[#2563FF]/10 blur-[120px]"
    />
  );
}

export default CursorGlow;