import { useEffect, useState } from "react";
import { getTrabajadores } from "../api/dronApi";
import type { Trabajador } from "../types/dron";

interface Props {
  zonaId: number | null;
  onNext: (data: any) => void;
}

export default function TaskForm({ zonaId, onNext }: Props) {
  const [workers, setWorkers] = useState<Trabajador[]>([]);
  const [form, setForm] = useState({
    descripcion: "",
    fechaInicial: "",
    fechaFinal: "",
    estado: "PENDIENTE",
    usuarioId: 0,
    zonaId: zonaId,
  });

  useEffect(() => {
    getTrabajadores().then((res) => {
      console.log("TRABAJADORES => ", res.data); // 👈 revisa aquí qué viene exactamente
      setWorkers(res.data);
    });
  }, []);

  const handleSubmit = () => {
    onNext(form);
  };

  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <h2 className="text-xl font-bold">Crear Tarea</h2>

      <input
        className="border rounded px-2 py-1 w-full"
        placeholder="Descripción"
        value={form.descripcion}
        onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
      />

      <input
        type="date"
        className="border rounded px-2 py-1 w-full"
        onChange={(e) => setForm({ ...form, fechaInicial: e.target.value })}
      />

      <input
        type="date"
        className="border rounded px-2 py-1 w-full"
        onChange={(e) => setForm({ ...form, fechaFinal: e.target.value })}
      />

      <select
        className="border rounded px-2 py-1 w-full"
        value={form.estado}
        onChange={(e) => setForm({ ...form, estado: e.target.value })}
      >
        <option value="PENDIENTE">Pendiente</option>
        <option value="EN_PROGRESO">En Progreso</option>
        <option value="COMPLETADA">Completada</option>
        <option value="RECHAZADA">Rechazada</option>
      </select>

      <select
        className="border rounded px-2 py-1 w-full"
        onChange={(e) => setForm({ ...form, usuarioId: Number(e.target.value) })}
      >
        <option value={0}>Seleccionar trabajador</option>
        {workers.map((w) => (
          <option key={w.idUser} value={w.idUser}>
            {w.name} {w.lastName}
          </option>
        ))}
      </select>

      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={handleSubmit}
      >
        Continuar
      </button>
    </div>
  );
}
