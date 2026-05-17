"use client";

import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect, useState } from "react";
import MarkerClusterGroup from "react-leaflet-cluster";
import { calculateRemainingMinutes, formatTimeInUserTimeZone } from "../lib/timezone";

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

// User location marker (blue)
const userLocationIcon = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Aargau, Switzerland center: 47.3° N, 8.3° E
const AARGAU_CENTER: [number, number] = [47.3, 8.3];

const offerIcons: Record<string, L.Icon> = {
  hangout: new L.Icon({
    iconUrl: "/icons/hangout.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  drink: new L.Icon({
    iconUrl: "/icons/drink.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  explore: new L.Icon({
    iconUrl: "/icons/explore.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  eat: new L.Icon({
    iconUrl: "/icons/eat.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  sport: new L.Icon({
    iconUrl: "/icons/sports.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  study: new L.Icon({
    iconUrl: "/icons/study.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  other: new L.Icon({
    iconUrl: "/icons/other.png",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -40],
  }),
  // Add more icons for other types...
};

function MapController({ userLocation }: { userLocation: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (userLocation) {
      map.setView(userLocation, 15);
    }
  }, [userLocation, map]);

  return null;
}

export default function MapView({ offers }: { offers: any[] }) {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
        },
        (error) => {
          console.log("Geolocation error:", error);
          // Fallback to Aargau center if geolocation fails
          setUserLocation(AARGAU_CENTER);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setUserLocation(AARGAU_CENTER);
    }
  }, []);

  return (
    <MapContainer
      center={userLocation || AARGAU_CENTER}
      zoom={userLocation ? 15 : 13}
      className="w-full h-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a>"
      />

      {userLocation && <MapController userLocation={userLocation} />}

      <MarkerClusterGroup>
        {offers
          .filter((o) => o.lat != null && o.lng != null)
          .map((offer) => (
            <Marker
              key={offer.id}
              position={[offer.lat, offer.lng] as [number, number]}
              icon={offerIcons[offer.type] || markerIcon}
            >
              <Popup className="custom-popup">
  <div className="w-[280px]">

    <h3 className="text-xl font-bold text-slate-900 mb-4">
      {offer.title}
    </h3>

    <div className="space-y-3">

      <div className="flex justify-between">
        <span className="font-semibold text-slate-500">
          Name:
        </span>

        <span className="text-slate-800">
          {offer.profiles?.username || "Anonymous"}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="font-semibold text-slate-500">
          Category:
        </span>

        <span className="
          px-3 py-1
          rounded-full
          bg-violet-100
          text-violet-700
          text-xs
        ">
          {offer.type}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="font-semibold text-slate-500">
          Ends at:
        </span>

        <span className="text-slate-800 font-medium">
          {formatTimeInUserTimeZone(offer.end_time)}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="font-semibold text-slate-500">
          Time left:
        </span>

        <span className="text-slate-800">
          {calculateRemainingMinutes(offer.end_time)} min
        </span>
      </div>

      {offer.description && (
        <div className="pt-3 border-t border-slate-200">

          <p className="font-semibold text-slate-500 mb-1">
            Comment:
          </p>

          <p className="text-sm text-slate-700">
            {offer.description}
          </p>

        </div>
      )}

    </div>
  </div>
</Popup>
            </Marker>
          ))}
      </MarkerClusterGroup>

      {userLocation && (
        <Marker position={userLocation} icon={userLocationIcon}>
          <Popup>
            <div className="text-sm">
              <strong className="text-base">📍 You are here</strong>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}