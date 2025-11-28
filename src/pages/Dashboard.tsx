import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ReadingCard from "../components/ReadingCard";
import TaskForm from "../components/TaskForm";
import EquipoRecomendado from "../components/EquipoRecomendado";
import { getLecturas } from "../api/dronApi";

export default function Dashboard() {
  const [zonaId, setZonaId] = useState<number | null>(null);
  const [lecturas, setLecturas] = useState<any[]>([]);
  const [step, setStep] = useState("lecturas");
  const [tareaData, setTareaData] = useState<any>(null);

  const loadZona = (id: number) => {
    setZonaId(id);
    getLecturas(id).then(res => {
      setLecturas(res.data);
      setStep("lecturas");
    });
  };

  const handleNextFromForm = (data: any) => {
    const temp = lecturas.length
      ? Number(lecturas[0].temperaturaSuelo)
      : 20;

    setTareaData({
      ...data,
      tempMin: temp - 2,
      tempMax: temp + 2
    });

    setStep("equipos");
  };

  return (
    <div className="flex">
      <Sidebar onSelectZona={loadZona} />

      <div className="flex-1 p-6">

        {step === "lecturas" && lecturas.length > 0 && (
          <ReadingCard
            lecturas={lecturas}
            onOpenForm={() => setStep("form")}
          />
        )}

        {step === "form" && (
          <TaskForm zonaId={zonaId} onNext={handleNextFromForm} />
        )}

        {step === "equipos" && (
          <EquipoRecomendado tareaBase={tareaData} />
        )}
      </div>
    </div>
  );
}
