import { useState } from "react";

// Ajoute un champ "avis" à chaque dermatologue
const dermatologique = [
  {
    id: 1,
    nom: "Dr Mari Toko",
    specialiste: "Acné, peau grasse",
    localisation: "yaoundé",
    enligne: true,
    photo: "src/assets/IMG_20230906_114452.jpg",
    experience: "8 ans d'expérience en dermatologie clinique",
    contact: "mari.nomo@dermascan.com",
    avis: { note: 4.5, total: 12 },
  },
  {
    id: 2,
    nom: "Dr Alain Nono",
    specialiste: "Acné, Dermatite",
    localisation: "douala",
    enligne: false,
    photo: "src/assets/IMG-20230717-WA0009.jpg",
    experience: "10 ans d'expérience en dermatologie clinique",
    contact: "alain.nomo@dermascan.com",
    avis: { note: 4.0, total: 8 },
  },
  {
    id: 3,
    nom: "Dr Djofanc Patrick",
    specialiste: "Acné, peau grasse",
    localisation: "bafoussam",
    enligne: true,
    photo: "src/assets/IMG-20230617-WA0002.jpg",
    experience: "Médecin dermatologue depuis 7 ans",
    contact: "patrick.nomo@dermascan.com",
    avis: { note: 5.0, total: 20 },
  },
];

function Etoiles({ note }) {
  // Affiche des étoiles pleines/demi/vides selon la note
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (note >= i) stars.push(<span key={i}>★</span>);
    else if (note >= i - 0.5) stars.push(<span key={i}>☆</span>);
    else stars.push(<span key={i} style={{ color: "#ddd" }}>★</span>);
  }
  return <span className="text-yellow-500">{stars}</span>;
}

export default function Dermato() {
  const [ville, setVille] = useState("");
  const [specialiste, setSpecialiste] = useState("");
  const [search, setSearch] = useState("");
  const [selectedDermato, setSelectedDermato] = useState(null);

  const villes = [
    ...new Set(dermatologique.map((d) => d.localisation.toLowerCase())),
  ];
  const specialites = [
    ...new Set(
      dermatologique
        .map((d) => d.specialiste.split(","))
        .flat()
        .map((s) => s.trim())
    ),
  ];

  // Filtrage dynamique par ville, spécialité et nom
  const filtered = dermatologique.filter(
    (d) =>
      (ville === "" || d.localisation.toLowerCase() === ville) &&
      (specialiste === "" ||
        d.specialiste.toLowerCase().includes(specialiste.toLowerCase())) &&
      (search === "" ||
        d.nom.toLowerCase().includes(search.toLowerCase()))
  );

  const handleConsulter = (dermato) => {
    if (dermato.enligne) {
      window.location.href = `/chat/${dermato.id}`;
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Choisissez un dermatologue</h1>
      {/* Recherche par nom */}
      <input
        type="text"
        placeholder="Rechercher par nom..."
        className="border px-3 py-2 rounded shadow-sm mb-4 w-full max-w-xs"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="flex flex-wrap gap-4 justify-center mb-6">
        {/* Filtre par ville */}
        <select
          className="border px-3 py-2 rounded shadow-sm"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
        >
          <option value="">Toutes les villes</option>
          {villes.map((v) => (
            <option key={v} value={v}>
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </option>
          ))}
        </select>
        {/* Filtre par spécialité */}
        <select
          className="border px-3 py-2 rounded shadow-sm"
          value={specialiste}
          onChange={(e) => setSpecialiste(e.target.value)}
        >
          <option value="">Tous les spécialistes</option>
          {specialites.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-6">
        {filtered.length === 0 && (
          <div className="text-center text-gray-500">
            Aucun dermatologue trouvé.
          </div>
        )}
        {filtered.map((dermato) => (
          <div
            key={dermato.id}
            className="flex items-center justify-between border rounded-xl shadow-sm p-4 hover:shadow-md transition"
          >
            <div className="flex items-center gap-4">
              <img
                src={dermato.photo}
                className="w-16 h-16 rounded-full object-center border"
                alt={dermato.nom}
              />
              <div>
                <h3 className="text-lg font-semibold">{dermato.nom}</h3>
                <p className="text-sm text-gray-600">
                  Spécialiste: {dermato.specialiste}
                </p>
                <p className="text-sm text-gray-600">{dermato.localisation}</p>
                <div className="flex items-center gap-2">
                  <Etoiles note={dermato.avis.note} />
                  <span className="text-xs text-gray-500">
                    ({dermato.avis.total} avis)
                  </span>
                </div>
                <p
                  className={`text-sn font-medium flex items-center gap-1 ${
                    dermato.enligne ? "text-green-600" : "text-red-500"
                  }`}
                >
                  <span
                    className={`inline-block w-2 h-2 rounded-full ${
                      dermato.enligne ? "bg-green-500" : "bg-red-400"
                    }`}
                  ></span>
                  {dermato.enligne ? "En ligne" : "Hors ligne"}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                onClick={() => setSelectedDermato(dermato)}
                className="text-blue-600 underline text-sm"
              >
                Voir fiche
              </button>
              <button
                onClick={() => handleConsulter(dermato)}
                disabled={!dermato.enligne}
                className={`px-4 py-2 text-sm rounded-md transition ${
                  dermato.enligne
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                Consulter
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Modal fiche détaillée */}
      {selectedDermato && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-lg max-w-md w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              onClick={() => setSelectedDermato(null)}
            >
              ✕
            </button>
            <div className="flex items-center gap-4 mb-4">
              <img
                src={selectedDermato.photo}
                className="w-20 h-20 rounded-full border"
                alt={selectedDermato.nom}
              />
              <div>
                <h2 className="text-xl font-bold">{selectedDermato.nom}</h2>
                <p className="text-gray-600">{selectedDermato.specialiste}</p>
                <p className="text-gray-600">{selectedDermato.localisation}</p>
                <div className="flex items-center gap-2">
                  <Etoiles note={selectedDermato.avis.note} />
                  <span className="text-xs text-gray-500">
                    ({selectedDermato.avis.total} avis)
                  </span>
                </div>
                <p className="text-gray-600">{selectedDermato.experience}</p>
                <p className="text-gray-600">{selectedDermato.contact}</p>
              </div>
            </div>
            <button
              onClick={() => handleConsulter(selectedDermato)}
              disabled={!selectedDermato.enligne}
              className={`w-full px-4 py-2 rounded-md transition ${
                selectedDermato.enligne
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Consulter ce spécialiste
            </button>
          </div>
        </div>
      )}
    </div>
  );
}