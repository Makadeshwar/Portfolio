import { Shield } from "lucide-react";

export default function CyberLogo() {
  return (
    <div className="relative flex items-center justify-center w-80 h-80">
      <div className="absolute w-60 h-60 rounded-full border border-cyan-400/20 animate-radar"></div>
      <div className="absolute w-60 h-60 rounded-full border border-cyan-400/40 animate-radar delay-1"></div>
      <div className="absolute w-60 h-60 rounded-full border border-cyan-400/60 animate-radar delay-2"></div>
      <div className="absolute w-60 h-60 rounded-full bg-cyan-400/10 blur-3xl"></div>
      <Shield size={90} className="text-cyan-600 relative z-20" />
    </div>
  );
}
