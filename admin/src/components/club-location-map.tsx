"use client";

import { useEffect, useMemo } from "react";
import { Circle, MapContainer, Marker, TileLayer, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const OSM_URL = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const OSM_ATTR = "&copy; OpenStreetMap contributors";
const DEFAULT_CENTER: [number, number] = [47.9189, 106.917];

function pinIcon() {
  return L.divIcon({
    className: "club-edit-marker",
    html: `<div style="position:relative;width:26px;height:26px;">
      <div style="width:26px;height:26px;border-radius:50% 50% 50% 0;background:#c9a227;transform:rotate(-45deg);border:2px solid rgba(255,255,255,.9);box-shadow:0 3px 10px rgba(0,0,0,.4);"></div>
      <div style="position:absolute;top:7px;left:7px;width:10px;height:10px;border-radius:50%;background:#fff;"></div>
    </div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 24],
  });
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 150);
    return () => clearTimeout(t);
  }, [map]);
  useEffect(() => {
    const current = map.getCenter();
    const moved = Math.abs(current.lat - center[0]) > 0.0003 || Math.abs(current.lng - center[1]) > 0.0003;
    if (moved) map.setView(center, Math.max(map.getZoom(), 15));
  }, [center, map]);
  return null;
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export type ClubMapPoint = {
  lat: number;
  lng: number;
  radiusMeters: number;
};

export function ClubLocationMap({
  point,
  onChange,
}: {
  point: ClubMapPoint;
  onChange: (lat: number, lng: number) => void;
}) {
  const icon = useMemo(() => pinIcon(), []);
  const center: [number, number] = [
    Number.isFinite(point.lat) ? point.lat : DEFAULT_CENTER[0],
    Number.isFinite(point.lng) ? point.lng : DEFAULT_CENTER[1],
  ];

  return (
    <MapContainer
      center={center}
      zoom={15}
      zoomControl
      className="h-full w-full rounded-xl"
      style={{ minHeight: 360 }}
    >
      <TileLayer url={OSM_URL} attribution={OSM_ATTR} maxZoom={19} />
      <MapController center={center} />
      <MapClickHandler onMapClick={onChange} />
      <Marker
        position={center}
        icon={icon}
        draggable
        eventHandlers={{
          dragend: (e) => {
            const marker = e.target as L.Marker;
            const pos = marker.getLatLng();
            onChange(pos.lat, pos.lng);
          },
        }}
      />
      <Circle
        center={center}
        radius={point.radiusMeters || 100}
        pathOptions={{
          color: "#c9a227",
          fillColor: "#c9a227",
          fillOpacity: 0.15,
          weight: 2,
        }}
      />
    </MapContainer>
  );
}
