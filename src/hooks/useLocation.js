// src/hooks/useLocation.js
import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";

// Helper to reverse geocode using Google Maps Geocoding API
async function reverseGeocode(lat, lng) {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${key}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.status === "OK" && data.results.length) {
    return data.results[0].formatted_address;
  }
  return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
}

export default function useLocation() {
  const [loading, setLoading] = useState(false);

  async function detectLocationAndSave(updateLocationFn) {
    setLoading(true);
    if (!navigator.geolocation) {
      setLoading(false);
      throw new Error("Geolocation not supported");
    }

    return new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            // reverse geocode
            const address = await reverseGeocode(latitude, longitude);
            // If you want to persist to backend, call axiosInstance.post('/profile/location', ...)
            if (typeof updateLocationFn === "function") {
              updateLocationFn(address, latitude, longitude);
            }
            setLoading(false);
            resolve({ address, latitude, longitude });
          } catch (err) {
            setLoading(false);
            reject(err);
          }
        },
        (err) => {
          setLoading(false);
          reject(err);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    });
  }

  return { detectLocationAndSave, loading };
}
