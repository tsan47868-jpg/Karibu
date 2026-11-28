"use client";

import { useEffect, useRef, useState } from "react";

type MapboxErrorEvent = {
  error?: { message?: string };
  message?: string;
};

type MapboxMapInstance = {
  on: (
    event: "load" | "error",
    callback: (event?: MapboxErrorEvent) => void,
  ) => void;
  remove: () => void;
};

type MapboxMarker = {
  setLngLat: (coordinates: [number, number]) => MapboxMarker;
  addTo: (map: MapboxMapInstance) => MapboxMarker;
};

type MapboxGLApi = {
  accessToken: string;
  Map: new (options: {
    container: HTMLDivElement;
    style: string;
    center: [number, number];
    zoom: number;
  }) => MapboxMapInstance;
  Marker: new (element: HTMLElement) => MapboxMarker;
};

declare global {
  interface Window {
    mapboxgl?: MapboxGLApi;
  }
}

const COORDS: Record<string, [number, number]> = {
  "1": [34.85, 3.72],
  "2": [34.86, 3.71],
  "3": [34.84, 3.73],
  "4": [34.87, 3.70],
  "5": [34.83, 3.74],
  "6": [34.88, 3.72],
};

type Props = {
  placeIds?: string[];
  locationOverrides?: {
    id: string;
    latitude: number;
    longitude: number;
  }[];
  singleId?: string;
  height?: number;
};

export default function MapboxMap({
  placeIds,
  locationOverrides = [],
  singleId,
  height = 220,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapboxMapInstance | null>(null);
  const [status, setStatus] = useState<string>("loading");

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) return;
    if (!containerRef.current) return;

    let cancelled = false;
    const ensureCss = () => {
      if (!document.querySelector('link[data-mapbox-css]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://api.mapbox.com/mapbox-gl-js/v3.3.1/mapbox-gl.css";
        link.setAttribute("data-mapbox-css", "1");
        document.head.appendChild(link);
      }
    };
    const ensureScript = () =>
      new Promise<void>((resolve, reject) => {
        if (window.mapboxgl) return resolve();
        const existing = document.querySelector('script[data-mapbox-js]') as HTMLScriptElement | null;
        if (existing) {
          existing.addEventListener("load", () => resolve());
          existing.addEventListener("error", () =>
            reject(new Error("Mapbox failed to load.")),
          );
          return;
        }
        ensureCss();
        const script = document.createElement("script");
        script.src = "https://api.mapbox.com/mapbox-gl-js/v3.3.1/mapbox-gl.js";
        script.async = true;
        script.setAttribute("data-mapbox-js", "1");
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Mapbox failed to load."));
        document.head.appendChild(script);
      });

    ensureScript()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const mapboxgl = window.mapboxgl;
        if (!mapboxgl) {
          setStatus("error: Mapbox could not be initialized.");
          return;
        }
        mapboxgl.accessToken = token;
        const ids = singleId ? [singleId] : placeIds ?? Object.keys(COORDS);
        const overrideMap = new Map(
          locationOverrides.map((location) => [
            location.id,
            [location.longitude, location.latitude] as [number, number],
          ]),
        );
        const coords = ids
          .map((id) => overrideMap.get(id) ?? COORDS[id])
          .filter(Boolean) as [number, number][];
        const center: [number, number] = coords[0] ?? [34.85, 3.72];

        const map = new mapboxgl.Map({
          container: containerRef.current,
          style: "mapbox://styles/mapbox/streets-v12",
          center,
          zoom: 12,
        });
        mapRef.current = map;

        const timer = setTimeout(() => {
          setStatus((prev) => (prev === "loading" ? "error: timed out loading map" : prev));
        }, 12000);

        map.on("error", (event) => {
          setStatus(
            `error: ${event?.error?.message ?? event?.message ?? "Map error"}`,
          );
        });

        map.on("load", () => {
          clearTimeout(timer);
          setStatus("ready");
          ids.forEach((id) => {
            const c = overrideMap.get(id) ?? COORDS[id];
            if (!c) return;
            const el = document.createElement("div");
            el.style.width = "28px";
            el.style.height = "28px";
            el.style.borderRadius = "50%";
            el.style.background = "#0f4a38";
            el.style.color = "#fff";
            el.style.display = "flex";
            el.style.alignItems = "center";
            el.style.justifyContent = "center";
            el.style.fontSize = "12px";
            el.style.fontWeight = "700";
            el.style.border = "2px solid #fff";
            el.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
            el.innerText = id.startsWith("provider-") ? "P" : id;
            new mapboxgl.Marker(el).setLngLat(c).addTo(map);
          });
        });
      })
      .catch((error: unknown) => {
        setStatus(
          `error: ${error instanceof Error ? error.message : "Mapbox failed to load."}`,
        );
      });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [placeIds, locationOverrides, singleId]);

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const visibleStatus = token ? status : "no token";
  const iframeSrc = `https://api.mapbox.com/styles/v1/tsan47868-jpg/cmwyjp0iv00wn01s66ihf6y1p.html?title=false&access_token=${token}&zoomwheel=true#12/3.72/34.85`;

  if (visibleStatus.startsWith("error")) {
    return (
      <iframe
        src={iframeSrc}
        title="Map"
        style={{ width: "100%", height, border: "none", borderRadius: 26 }}
      />
    );
  }

  return (
    <div style={{ position: "relative", width: "100%", height, borderRadius: 26, overflow: "hidden", border: "1px solid var(--glass-border)" }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
      {visibleStatus !== "ready" && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.6)", color: "#0b3b2e", fontSize: 12, fontWeight: 600, textAlign: "center", padding: 8 }}>
          {visibleStatus}
        </div>
      )}
    </div>
  );
}