import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { PLACES } from "../data/places";
import Stars from "./Stars"; // <-- ajoute ça

// Génère une icône DivIcon avec un emoji par catégorie
const emojiByCat = { bar: "🍻", chicha: "💨", club: "🎶", maki: "🍲" };
const iconFor = (category) =>
  L.divIcon({
    html: `<div style="font-size:24px; line-height:24px;">${
      emojiByCat[category] || "📍"
    }</div>`,
    className: "marker-emoji",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });

function FitBounds({ places }) {
  const map = useMap();
  useEffect(() => {
    if (!places?.length) return;
    const bounds = L.latLngBounds(places.map((p) => p.position));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
  }, [places, map]);
  return null;
}

export default function Map() {
  // centre & zoom par défaut (rapidement écrasés par FitBounds)
  const fallbackCenter = [20, 0];
  const fallbackZoom = 2;

  return (
    <section id="carte" className="section">
      <div className="section-head">
        <h2 className="section-title">Carte</h2>
        <span className="text-sm text-base-mute">{PLACES.length} lieux</span>
      </div>
      <p className="mt-2 text-base-mute">
        Clique sur un marqueur pour voir la fiche du lieu.
      </p>

      <div className="mt-6 card overflow-hidden ring-1 ring-white/5">
        <MapContainer
          center={fallbackCenter}
          zoom={fallbackZoom}
          style={{ height: "520px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <FitBounds places={PLACES} />

          {PLACES.map((p) => (
            <Marker key={p.id} position={p.position} icon={iconFor(p.category)}>
              <Popup>
                <div className="w-64">
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  <h3 className="mt-2 font-semibold">{p.name}</h3>
                  <p className="text-sm text-base-mute">{p.address}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      className="btn-ghost btn-sm whitespace-nowrap"
                      href={`https://wa.me/${
                        p.whatsapp
                      }?text=${encodeURIComponent(
                        "Bonjour, je souhaite des infos sur " + p.name
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp
                    </a>

                    <a
                      className="btn-ghost btn-sm whitespace-nowrap"
                      href={`tel:${p.phone}`}
                    >
                      Appeler
                    </a>

                    <a
                      className="btn-primary btn-sm whitespace-nowrap"
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                        p.address
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Itinéraire
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </section>
  );
}
