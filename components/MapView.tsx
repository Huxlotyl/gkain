"use client";

import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  Circle,
} from "@vis.gl/react-google-maps";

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
        key={
          coordinates
            ? `${coordinates.lat}-${coordinates.lng}`
            : "default"
        }
        defaultCenter={mapCenter}
        defaultZoom={coordinates ? 15 : 6}
        disableDefaultUI={false}
        mapId="DEMO_MAP_ID"
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        zoomControl={true}
        clickableIcons={false}
        gestureHandling="cooperative"
        style={{
          width: "100%",
          height: "100%",
        }}
      >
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

                {/* Your location marker */}
                <AdvancedMarker
                position={coordinates}
                title="Your location"
                >
                <Pin
                    background="#4285F4"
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
