import { View, StyleSheet } from "react-native";
import { WebView as RNWebViewBase } from "react-native-webview";
import { places } from "@karibu/shared";
import { GLASS_BORDER } from "../theme";

const WebView = RNWebViewBase as any;

const TOKEN = process.env.EXPO_PUBLIC_MAPBOX_TOKEN ?? "";
const STYLE = process.env.EXPO_PUBLIC_MAPBOX_STYLE ?? "mapbox://styles/tsan47868-jpg/cmwyjp0iv00wn01s66ihf6y1p";
const STYLE_PATH = STYLE.replace("mapbox://styles/", "");
const TILE_URL = `https://api.mapbox.com/styles/v1/${STYLE_PATH}/tiles/256/{z}/{x}/{y}?access_token=${TOKEN}`;

// [longitude, latitude]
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
  singleId?: string;
  height?: number;
};

export default function MapboxMap({ placeIds, singleId, height = 220 }: Props) {
  const ids = singleId ? [singleId] : placeIds ?? places.map((p) => p.id);

  let center: [number, number] = [34.85, 3.72];
  let zoom = 12;
  if (singleId && COORDS[singleId]) {
    center = COORDS[singleId];
    zoom = 14;
  }

  const markersScript = ids
    .map((id) => {
      const c = COORDS[id];
      if (!c) return "";
      const name = (places.find((p: any) => p.id === id)?.name ?? "Place").replace(/'/g, "\\'");
      return `L.marker([${c[1]}, ${c[0]}]).addTo(map).bindPopup('${name}');`;
    })
    .join("\n");

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<style>
  html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; }
  #status { position: absolute; top: 8px; left: 8px; z-index: 1000; display: none; background: #fff; color: #333; font: 12px sans-serif; padding: 4px 8px; border-radius: 8px; }
  .leaflet-control-attribution { font-size: 9px !important; }
</style>
</head>
<body>
<div id="map"></div><div id="status"></div>
<script>
function showStatus(msg) {
  var s = document.getElementById('status');
  if (s) { s.style.display = 'block'; s.textContent = msg; }
}
function init() {
  try {
    var map = L.map('map', { center: [${center[1]}, ${center[0]}], zoom: ${zoom}, zoomControl: true });
    L.tileLayer('${TILE_URL}', { maxZoom: 19, tileSize: 256, attribution: '&copy; Mapbox &copy; OpenStreetMap' })
      .on('tileerror', function () { showStatus('Map tiles failed to load'); })
      .addTo(map);
    ${markersScript}
  } catch (e) { showStatus('Map error: ' + e.message); }
}
if (typeof L === 'undefined') {
  var backup = document.createElement('script');
  backup.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  backup.onload = init;
  backup.onerror = function () { showStatus('Map library failed to load'); };
  document.head.appendChild(backup);
} else {
  init();
}
</script>
</body>
</html>`;

  return (
    <View style={[styles.map, { height }]}>
      <WebView
        source={{ html, baseUrl: "https://karibu.app/" }}
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={["*"]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  map: { borderRadius: 26, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16, overflow: "hidden" },
});
