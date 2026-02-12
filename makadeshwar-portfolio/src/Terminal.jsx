import { TypeAnimation } from "react-type-animation";

export default function Terminal() {
  return (
    <div className="max-w-3xl mx-auto bg-black border border-cyan-400/30 rounded-xl p-6 font-mono text-green-400">
      <TypeAnimation
        sequence={[
          "> <script>alert('XSS')</script>",
          1500,
          "> <svg onload=write()>",
          1500,
          "> write() { alert('Maharshi'); }",
          1500,
          "> System secured.",
          1500,
        ]}
        speed={50}
        repeat={Infinity}
      />
    </div>
  );
}
