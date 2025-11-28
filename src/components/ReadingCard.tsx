interface Lectura {
  humedadAire: number;
  temperaturaAire: number;
  humedadSuelo: number;
  phSuelo: number | null;
}

interface Props {
  lecturas: Lectura[];
  onOpenForm: () => void;
}

export default function ReadingCard({ lecturas, onOpenForm }: Props) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-white">Lecturas del Dron</h2>

      {lecturas.map((l, index) => (
        <div
          key={index}
          onClick={onOpenForm}
          className="bg-gray-700 p-4 rounded-lg cursor-pointer hover:bg-gray-600 transition"
        >
          <p><b>Humedad de aire:</b> {l.humedadAire}%</p>
          <p><b>Temperatura aire:</b> {l.temperaturaAire}°C</p>
          <p><b>Humedad suelo:</b> {l.humedadSuelo}%</p>
          <p><b>PH:</b> {l.phSuelo ?? "N/A"}</p>
        </div>
      ))}
    </div>
  );
}
