interface Props {
  lecturas: {
    humedadAire: number;
    temperaturaAire: number;
    humedadSuelo: number;
    phSuelo: number | null;
  }[];
  onOpenForm: () => void;
}

export default function ReadingList({ lecturas, onOpenForm }: Props) {
  return (
    <div
      className="bg-[#2d2d2d] p-6 rounded-xl shadow-lg cursor-pointer hover:scale-[1.01] transition-all"
      onClick={onOpenForm}
    >
      <h3 className="text-2xl font-bold mb-4">Lecturas del Dron</h3>

      <div className="space-y-4 max-h-[300px] overflow-y-auto">

        {lecturas.map((l, index) => (
          <div
            key={index}
            className="bg-[#3d3d3d] p-4 rounded-lg border border-gray-700"
          >
            <p><strong>Humedad aire:</strong> {l.humedadAire}%</p>
            <p><strong>Temperatura aire:</strong> {l.temperaturaAire}°C</p>
            <p><strong>Humedad suelo:</strong> {l.humedadSuelo}%</p>
            <p><strong>PH:</strong> {l.phSuelo ?? "N/A"}</p>
          </div>
        ))}

      </div>
    </div>
  );
}
