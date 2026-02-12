import { Shield } from "lucide-react";

export default function ProfileCard() {
  return (
    <div className="relative w-96 h-96 flex items-center justify-center">

      {/* RADAR PULSE RINGS */}
      <div className="absolute w-96 h-96 rounded-full border border-cyan-400/20 animate-radar"></div>
      <div className="absolute w-80 h-80 rounded-full border border-cyan-400/30 animate-radar delay-1"></div>
      <div className="absolute w-64 h-64 rounded-full border border-cyan-400/40 animate-radar delay-2"></div>

      {/* SOFT BACKGROUND GLOW */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl"></div>

      {/* GLASS CARD */}
      <div className="relative w-72 h-72 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden animate-float">

        <img
          src="/Profile.jpg"
          alt="Maharshi"
          className="w-64 h-64 object-cover rounded-2xl"
        />

      </div>

      {/* SHIELD ICON OVERLAY */}
      <div className="absolute bottom-6 right-6 bg-black/40 p-3 rounded-full backdrop-blur-md border border-cyan-400/40">
        <Shield size={28} className="text-cyan-400" />
      </div>

    </div>
  );
}
