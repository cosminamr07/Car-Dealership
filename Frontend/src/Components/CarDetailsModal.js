import React from "react";

export default function CarDetailsModal({ car, offers, testDrives, onClose, onStatusChange, onLoadScore, loadingScoreId, onMarkCompleted }) {
  if (!car) return null;

  const getCredibilityLabel = (credibility) => {
    if (credibility >= 0.9) return { text: "Client de încredere", color: "text-green-600" };
    if (credibility >= 0.7) return { text: "Client incert", color: "text-yellow-600" };
    return { text: "Client neserios", color: "text-red-600" };
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-xl shadow-xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">
          Detalii pentru {car.make} {car.model} ({car.year})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Oferte */}
          <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
            <h3 className="text-xl font-bold mb-4">Oferte</h3>
            {offers.map((offer) => {
              const score = offer.score || 0;
              const stars = Math.round(score / 2);
              const cred = getCredibilityLabel(offer.credibility ?? 0);

              return (
                <div key={offer.id} className="border p-4 rounded-lg mb-4">
                  <p><strong>Client:</strong> {offer.userName}</p>
                  <p><strong>Sumă oferită:</strong> {offer.moneyAmount} €</p>
                  <p><strong>Preț mașină:</strong> {offer.carPrice} €</p>
                  <p><strong>Status:</strong> {offer.status}</p>

                  <p className="flex items-center gap-2">
                    <strong>Scor calculat:</strong>{" "}
                    {score ? (
                    <span className={(score + 0.5) >= 9 ? "text-green-600" : "text-yellow-600"}>
                        {(score + 0.5).toFixed(2)}
                      </span>
                    ) : (
                      <>
                        <span className="text-yellow-600">N/A</span>
                        <button
                          onClick={() => onLoadScore(offer.id)}
                          className="ml-2 text-sm bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
                          disabled={loadingScoreId === offer.id}
                        >
                          {loadingScoreId === offer.id ? "..." : "Calculează"}
                        </button>
                      </>
                    )}
                  </p>

                  {/* Stele */}
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-4 h-4 rounded-full ${i < stars ? 'bg-yellow-500' : 'bg-gray-300'}`}
                      />
                    ))}
                  </div>

                  <p className="mt-3">
                    <strong>Credibilitate:</strong>{" "}
                    <span className={cred.color}>{cred.text}</span>{" "}
                    ({(offer.credibility ?? 0).toFixed(2)})
                  </p>

                  {offer.status === "PENDING" && (
                    <div className="flex gap-2 mt-4">
                      <button
                        className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
                        onClick={() => onStatusChange(offer.id, "ACCEPTED")}
                      >
                        Acceptă
                      </button>
                      <button
                        className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                        onClick={() => onStatusChange(offer.id, "REJECTED")}
                      >
                        Respinge
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Test Drives */}
          <div className="bg-gray-50 p-4 rounded-xl shadow-inner">
            <h3 className="text-xl font-bold mb-4">Test Drive-uri</h3>
            {testDrives.map((td, index) => (
              <div key={index} className="border p-4 rounded-lg mb-4">
                <p><strong>Client:</strong> {td.userName}</p>
                <p><strong>Data:</strong> {td.date}</p>
                <p><strong>Ora:</strong> {td.time}</p>
                <p><strong>Locație:</strong> {td.location}</p>

                {td.status?.toUpperCase() !== "COMPLETED" && (
                 
                  <button
                    className="mt-3 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    onClick={() => onMarkCompleted(td.id, td.date, td.time)}
                  >
                    Marchează ca Finalizat
                  </button>
                )}

                {td.status === "COMPLETED" && (
                  <p className="mt-2 text-green-700 font-semibold">Finalizat</p>
                )}

                            <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(td.location)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 bg-blue-600 text-white px-3 py-1 rounded hover:bg-green-700 mb-2 inline-block text-center"
                >
                  Vezi pe hartă
                </a>

              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
