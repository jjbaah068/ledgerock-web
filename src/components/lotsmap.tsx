import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LOTS } from "../data/lots";

const PIN_COLOR = "#DC2626";

/** A red map pin with the lot number on it. */
function pinIcon(label: string) {
  return L.divIcon({
    className: "",
    iconSize: [34, 44],
    iconAnchor: [17, 42],
    popupAnchor: [0, -38],
    html: `
      <svg width="34" height="44" viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.45))">
        <path d="M17 1C8.2 1 1 8 1 16.7 1 28.5 17 43 17 43s16-14.5 16-26.3C33 8 25.8 1 17 1z" fill="${PIN_COLOR}" stroke="#fff" stroke-width="2"/>
        <text x="17" y="21.5" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="700" fill="#fff">${label}</text>
      </svg>`,
  });
}

export default function LotsMap({ className = "" }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const satellite = L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      { maxZoom: 19, maxNativeZoom: 18, attribution: "Imagery &copy; Esri" },
    );
    const streets = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });

    const map = L.map(container, {
      layers: [satellite],
      scrollWheelZoom: false,
      zoomControl: true,
    });
    L.control.layers({ Satellite: satellite, Map: streets }, undefined, { position: "topright" }).addTo(map);

    const pinned = LOTS.filter((lot) => lot.coordinates);
    for (const lot of pinned) {
      const [lat, lng] = lot.coordinates!;

      // Popup built from DOM nodes so the "View lot" link can use client-side routing.
      const popup = document.createElement("div");
      popup.style.fontFamily = "inherit";
      popup.style.minWidth = "160px";

      const title = document.createElement("strong");
      title.textContent = lot.name;
      title.style.fontSize = "15px";
      popup.appendChild(title);

      const details = document.createElement("div");
      details.textContent = `${lot.acreage} · ${lot.status}`;
      details.style.margin = "2px 0 6px";
      details.style.color = "#525252";
      popup.appendChild(details);

      if (lot.coordinatesApproximate) {
        const note = document.createElement("div");
        note.textContent = "Approximate location";
        note.style.fontSize = "11px";
        note.style.color = "#737373";
        note.style.marginBottom = "6px";
        popup.appendChild(note);
      }

      const links = document.createElement("div");
      links.style.display = "flex";
      links.style.gap = "12px";

      const view = document.createElement("a");
      view.href = `/properties/${lot.id}`;
      view.textContent = "View lot";
      view.style.fontWeight = "600";
      view.addEventListener("click", (event) => {
        event.preventDefault();
        navigate(`/properties/${lot.id}`);
      });
      links.appendChild(view);

      const directions = document.createElement("a");
      directions.href = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      directions.target = "_blank";
      directions.rel = "noopener noreferrer";
      directions.textContent = "Directions";
      links.appendChild(directions);

      popup.appendChild(links);

      L.marker([lat, lng], {
        icon: pinIcon(lot.name.replace(/^Lot\s*/i, "")),
        title: lot.name,
        alt: `${lot.name} location`,
      })
        .bindPopup(popup)
        .bindTooltip(lot.name, { direction: "top", offset: [0, -40] })
        .addTo(map);
    }

    if (pinned.length > 0) {
      map.fitBounds(L.latLngBounds(pinned.map((lot) => lot.coordinates!)), {
        padding: [60, 60],
        maxZoom: 17,
      });
    } else {
      map.setView([36.4919, -93.2898], 16);
    }

    // The container can change size with the layout; keep tiles filling it.
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(container);

    return () => {
      resize.disconnect();
      map.remove();
    };
  }, [navigate]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Map showing the location of each available lot at Ledge Rock"
      className={`z-0 ${className}`}
    />
  );
}
