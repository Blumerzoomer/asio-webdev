"use client";

import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useMemo } from "react";
import { OfficeMapProps } from "./interfaces";
import { DEFAULT_CENTER, MAP_CONTAINER_STYLE, DEFAULT_MAP_OPTIONS, DEFAULT_ZOOM } from "./constants";

export default function OfficeMap({ lat = DEFAULT_CENTER.lat, lng = DEFAULT_CENTER.lng }: OfficeMapProps) {
  const center = useMemo(() => ({ lat, lng }), [lat, lng]);
  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;

  if (!googleMapsApiKey || googleMapsApiKey === "your_api_key_here") {
    return (
      <div className="w-full h-[350px] rounded-3xl bg-gray-100 flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-gray-600 font-medium mb-2">Google Maps API key is not configured</p>
          <p className="text-gray-500 text-sm">Please add NEXT_PUBLIC_GOOGLE_MAPS_KEY to your .env.local file</p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={MAP_CONTAINER_STYLE}
        center={center}
        zoom={DEFAULT_ZOOM}
        options={DEFAULT_MAP_OPTIONS}
      >
        <Marker position={center} />
      </GoogleMap>
    </LoadScript>
  );
}

