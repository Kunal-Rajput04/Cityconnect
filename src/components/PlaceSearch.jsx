import { useEffect, useRef } from "react";

export default function PlaceSearch({ onSelect }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const autocomplete = new google.maps.places.Autocomplete(ref.current, {
      fields: ["formatted_address", "geometry"],
      types: ["establishment", "geocode"],
    });

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry) return;

      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const address = place.formatted_address;

      onSelect({ lat, lng, address });
    });
  }, []);

  return (
    <input
      ref={ref}
      type="text"
      placeholder="Search store address…"
      className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
    />
  );
}
