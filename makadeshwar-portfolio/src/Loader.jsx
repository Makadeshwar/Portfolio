import { useEffect, useState } from "react";

export default function Loader({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2500);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-green-400 font-mono">
        <p>Booting Security System...</p>
      </div>
    );
  }

  return children;
}
