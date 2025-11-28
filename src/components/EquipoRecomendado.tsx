import { useEffect, useState } from "react";
import { api, crearTarea } from "../api/dronApi";

interface Props {
  tareaBase: any;
}

export default function EquipoRecomendado({ tareaBase }: Props) {
  const [equipos, setEquipos] = useState<any[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [tipoEquipo, setTipoEquipo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tareaBase) return;

    api
      .get(
        `/tipo-equipos/buscar-por-rango-temperatura?min=${tareaBase.tempMin}&max=${tareaBase.tempMax}`
      )
      .then((res) => {
        console.log("RESP API => ", res.data);

        const data = res.data;

        setTipoEquipo(data); // para mostrar título + descripción

        // 🔥 Extraer lista de equipos
        const equiposPlanos = data.relation.map((r: any) => r.equipo);

        setEquipos(equiposPlanos);
      })
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = () => {
    if (!selected) {
      alert("Selecciona un equipo primero");
      return;
    }

    const payload = {
      descripcion: tareaBase.descripcion,
      fechaInicial: tareaBase.fechaInicial,
      fechaFinal: tareaBase.fechaFinal,
      estado: tareaBase.estado,
      usuarioId: tareaBase.usuarioId,
      zonaId: tareaBase.zonaId,
      equipoId: selected,
    };

    crearTarea(payload)
      .then(() => alert("Tarea creada correctamente"))
      .catch(() => alert("Error al crear la tarea"));
  };

  if (loading) return <p className="text-white">Cargando equipos...</p>;

  if (!equipos.length)
    return (
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold">Equipos recomendados</h2>
        <p className="text-gray-600">No se encontraron equipos.</p>
      </div>
    );

  return (
    <div className="bg-white p-4 rounded shadow space-y-3">

      {/* INFO DEL TIPO DE EQUIPO */}
      <h2 className="text-xl font-bold">{tipoEquipo.nombre}</h2>
      <p className="text-gray-700 text-sm">{tipoEquipo.descripcion}</p>

      {/* LISTA DE EQUIPOS */}
      <div className="space-y-2">
        {equipos.map((eq: any) => (
          <div
            key={eq.idEquipo}
            className={`border rounded p-3 cursor-pointer hover:bg-gray-100 transition ${
              selected === eq.idEquipo ? "bg-green-100 border-green-500" : ""
            }`}
            onClick={() => setSelected(eq.idEquipo)}
          >
            <p className="font-semibold">{eq.nombreEquipo}</p>
            <img
              src={eq.modelo}
              alt={eq.nombreEquipo}
              className="w-24 h-24 object-cover rounded mt-1"
            />
          </div>
        ))}
      </div>

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={handleCreate}
      >
        Crear tarea
      </button>
    </div>
  );
}
