// src/components/LocationModal.jsx
import { useState, useRef } from "react";
import { MapPin, Navigation, X, Loader2 } from "lucide-react";
import { LoadScript, Autocomplete } from "@react-google-maps/api";
import { useAuth } from "../context/AuthContext.jsx";
import { locationConfig } from "../data/location.js";

const libraries = ["places"];

export default function LocationModal({ onClose, onLocationSet }) {
  const { user, updateLocation } = useAuth();
  const [address, setAddress] = useState(user?.location?.address || "");
  const [loading, setLoading] = useState(false);
  const autocompleteRef = useRef(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Manual address submit
  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    // For manual entry, we don't know lat/lng here → send 0,0
    await updateLocation(address, 0, 0);
    onLocationSet?.();
  };

  // 🧭 Detect location via browser geolocation + reverse geocoding
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          let formattedAddress = "";

          if (apiKey) {
            // Call Google Reverse Geocoding API
            const res = await fetch(
              `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`
            );
            const data = await res.json();

            formattedAddress =
              data.results?.[0]?.formatted_address ||
              `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
          } else {
            // Fallback if no API key
            formattedAddress = `Lat: ${latitude.toFixed(
              4
            )}, Lng: ${longitude.toFixed(4)}`;
          }

          setAddress(formattedAddress);
          await updateLocation(formattedAddress, latitude, longitude);
          onLocationSet?.();
        } catch (err) {
          console.error("Error in reverse geocoding:", err);
          alert(
            "Detected your location but could not fetch address. Using coordinates instead."
          );
          const fallback = `Lat: ${latitude.toFixed(
            4
          )}, Lng: ${longitude.toFixed(4)}`;
          setAddress(fallback);
          await updateLocation(fallback, latitude, longitude);
          onLocationSet?.();
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error("Error getting location:", error);
        setLoading(false);
        alert("Unable to detect location. Please enter it manually.");
      }
    );
  };

  // Google Autocomplete selection
  const handlePlaceChanged = async () => {
    const place = autocompleteRef.current?.getPlace();
    if (!place) return;

    const formatted = place.formatted_address || place.name;
    const lat = place.geometry?.location?.lat();
    const lng = place.geometry?.location?.lng();

    setAddress(formatted);
    await updateLocation(formatted, lat ?? 0, lng ?? 0);
    onLocationSet?.();
  };

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
        {user?.location && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        )}

        {/* Icon */}
        <div className="flex items-center justify-center mb-6">
          <div className="bg-blue-100 p-4 rounded-full">
            <MapPin className="w-12 h-12 text-blue-600" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          {locationConfig.title}
        </h2>
        <p className="text-gray-600 mb-8 text-center">
          {locationConfig.subtitle}
        </p>

        {/* Detect Location Button */}
        <button
          onClick={handleDetectLocation}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-medium mb-4 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{locationConfig.detecting}</span>
            </>
          ) : (
            <>
              <Navigation className="w-5 h-5" />
              <span>{locationConfig.detectButton}</span>
            </>
          )}
        </button>

        {/* Divider */}
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500">
              {locationConfig.manualEntry}
            </span>
          </div>
        </div>

        {/* Manual + Autocomplete Address Form */}
        <LoadScript googleMapsApiKey={apiKey} libraries={libraries}>
          <form onSubmit={handleManualSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Address
              </label>
              <Autocomplete
                onLoad={(auto) => (autocompleteRef.current = auto)}
                onPlaceChanged={handlePlaceChanged}
              >
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder={locationConfig.placeholder}
                  required
                />
              </Autocomplete>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition-colors font-medium"
            >
              {locationConfig.confirmButton}
            </button>
          </form>
        </LoadScript>
      </div>
    </div>
  );
}
