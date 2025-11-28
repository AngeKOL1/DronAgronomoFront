import { useEffect, useState } from "react";
import { getZonas } from "../api/dronApi";

interface Zona {
  id: number;
  nombre: string;
}

export default function Sidebar({ onSelectZona }: { onSelectZona: (id: number) => void }) {
  const [zonas, setZonas] = useState<Zona[]>([]);

  useEffect(() => {
    getZonas().then(res => {
      // Normalizamos la respuesta del backend
      const zonasNormalizadas = res.data.map((z: any) => ({
        id: z.idZona,      // 👈 FIX: Convertimos idZona → id
        nombre: z.nombre
      }));

      setZonas(zonasNormalizadas);
    });
  }, []);

  return (
    <div className="w-64 bg-[#111] text-white min-h-screen flex flex-col p-6 border-r border-neutral-800">
      <h1 className="text-xl font-bold mb-6 tracking-wide">DRONAGRONOMO</h1>

      <div className="flex flex-col space-y-3">
        {zonas.map((z) => (
          <button
            key={z.id}
            onClick={() => onSelectZona(z.id)}
            className="bg-green-700 hover:bg-green-800 text-white py-2 px-4 rounded transition"
          >
            {z.nombre}
          </button>
        ))}
      </div>

      {/* Pie de sidebar (opcional) */}
      <div className="mt-auto pt-10 text-neutral-500 text-sm">
        Ajustes (próximamente)
      </div>
    </div>
  );
}
