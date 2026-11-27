import { View, StyleSheet } from "react-native";
import { WebView as RNWebViewBase } from "react-native-webview";
const WebView = RNWebViewBase as any;
import { places } from "@karibu/shared";
import { GLASS_BORDER } from "../theme";

const TOKEN = process.env.EXPO_PUBLIC_MAPBOX_TOKEN ?? "";
const STYLE = process.env.EXPO_PUBLIC_MAPBOX_STYLE ?? "mapbox://styles/tsan47868-jpg/cmwyjp0iv00wn01s66ihf6y1p";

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
      return `new mapboxgl.Marker().setLngLat([${c[0]}, ${c[1]}]).addTo(map);`;
    })
    .join("\n");

  const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<link href="https://api.mapbox.com/mapbox-gl-js/v3.3.1/mapbox-gl.css" rel="stylesheet">
<script src="https://api.mapbox.com/mapbox-gl-js/v3.3.1/mapbox-gl.js"></script>
<style>
  html, body { margin: 0; padding: 0; height: 100%; }
  #map { width: 100%; height: 100%; }
</style>
</head>
<body>
<div id="map"></div>
<script>
  mapboxgl.accessToken = '${TOKEN}';
  const map = new mapboxgl.Map({
    container: 'map',
    style: '${STYLE}',
    center: [${center[0]}, ${center[1]}],
    zoom: ${zoom}
  });
  map.addControl(new mapboxgl.NavigationControl());
  ${markersScript}
</script>
</body>
</html>`;

  return (
    <View style={[styles.map, { height }]}>
      <WebView
        source={{ html }}
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
        scrollEnabled={false}
        originWhitelist={["*"]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  map: { borderRadius: 26, borderWidth: 1, borderColor: GLASS_BORDER, marginBottom: 16, overflow: "hidden" },
});