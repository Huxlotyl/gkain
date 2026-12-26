"use client";

import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  Circle,
  useMap,
} from "@vis.gl/react-google-maps";
import { useEffect, useRef } from "react";

type Coordinates = {
  lat: number;
  lng: number;
};

type MapViewProps = {
  coordinates: Coordinates | null;
  radius: number;
};

const DEFAULT_CENTER = {
  lat: 12.8797,
  lng: 121.7740,
};

function MapController({ coordinates, radius }: { coordinates: Coordinates | null; radius: number }) {
  const map = useMap();
  
  useEffect(() => {
    if (!map || !coordinates) return;

    const latOffset = radius / 111;                                                     // Approximate conversion from km to degrees latitude
    const lngOffset = radius / (111 * Math.cos(coordinates.lat * (Math.PI / 180)));     // Approximate conversion from km to degrees longitude

    const bounds = {
      north: coordinates.lat + latOffset,
      south: coordinates.lat - latOffset,
      east: coordinates.lng + lngOffset,
      west: coordinates.lng - lngOffset,
    };

    map.fitBounds(bounds, 50);

  }, [map, coordinates, radius]);

  return null;
}

export default function MapView({
  coordinates,
  radius,
}: MapViewProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full items-center justify-center bg-[#F1F0ED] p-6 text-center text-sm text-[#73777D]">
        Google Maps API key is missing.
        Please check your .env.local file.
      </div>
    );
  }

  const mapCenter = coordinates || DEFAULT_CENTER;

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        defaultCenter={DEFAULT_CENTER}
        defaultZoom={5}
        mapId="DEMO_MAP_ID"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        zoomControl={true}
        scrollwheel={true}
        clickableIcons={false}
        gestureHandling="greedy"
        minZoom={3}
        maxZoom={20}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <MapController coordinates={coordinates} radius={radius} />
        {coordinates && (
            <>
                {/* Search radius */}
                <Circle
                center={coordinates}
                radius={radius * 1000}
                fillColor="#d4ede2"
                fillOpacity={0.20}
                strokeColor="#E4775C"
                strokeOpacity={0.85}
                strokeWeight={2}
                />

                {/* Location marker */}
                <AdvancedMarker
                position={coordinates}
                title="Your location"
                >
                <Pin
                    background="#fab30f"
                    borderColor="#FFFFFF"
                    glyphColor="#FFFFFF"
                />
                </AdvancedMarker>
            </>
            )}
      </Map>
    </APIProvider>
  );
}
