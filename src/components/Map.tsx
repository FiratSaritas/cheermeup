"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import { useState, useEffect } from "react";
import L from "leaflet";

// Fix for default marker icon
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Aargau, Switzerland center: 47.3° N, 8.3° E
const AARGAU_CENTER: [number, number] = [47.3, 8.3];

function MapController({ userLocation }: { userLocation: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (userLocation) {
      map.setView(userLocation, 15);
    }
  }, [userLocation, map]);

  return null;
}

function MapClick({ onSelect }: { onSelect?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e: any) {
      const { lat, lng } = e.latlng;
      if (onSelect) onSelect(lat, lng);
    },
  });
  return null;
}

export default function Map({ onSelect, selectedLat, selectedLng }: {
  onSelect?: (lat: number, lng: number) => void;
  selectedLat?: number | null;
  selectedLng?: number | null;
}) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    // Get user's current location for initial centering
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
        },
        (error) => {
          console.log("Geolocation error:", error);
          setUserLocation(AARGAU_CENTER);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setUserLocation(AARGAU_CENTER);
    }
  }, []);

  useEffect(() => {
    if (selectedLat != null && selectedLng != null) {
      setSelectedPosition([selectedLat, selectedLng]);
    }
  }, [selectedLat, selectedLng]);

  const handleMapClick = (lat: number, lng: number) => {
    setSelectedPosition([lat, lng]);
    if (onSelect) onSelect(lat, lng);
  };

  return (
    <MapContainer
      center={userLocation || AARGAU_CENTER}
      zoom={userLocation ? 15 : 13}
      className="w-full h-full"
      style={{ minHeight: '300px' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
      />
      {userLocation && <MapController userLocation={userLocation} />}
      <MapClick onSelect={handleMapClick} />
      {selectedPosition && <Marker position={selectedPosition} icon={markerIcon} />}
    </MapContainer>
  );
}