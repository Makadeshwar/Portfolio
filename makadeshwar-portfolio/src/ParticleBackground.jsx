import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

export default function ParticleBackground() {
  const init = async (main) => {
    await loadFull(main);
  };

  return (
    <Particles
      className="fixed top-0 left-0 w-full h-full -z-10"
      init={init}
      options={{
        background: { color: "#0a0a0a" },
        particles: {
          number: { value: 80 },
          color: { value: "#00f5ff" },
          links: { enable: true, color: "#00f5ff" },
          move: { enable: true }
        }
      }}
    />
  );
}
