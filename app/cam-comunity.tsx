import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedText } from "../components/themed-text";
import { ThemedView } from "../components/themed-view";
import { Image, StyleSheet, View } from "react-native";

const cameras = [
  {
    id: 1,
    name: "Garaje Comunitario",
    status: "Recording",
    source: require("@/assets/images/garage.png"),
  },
  {
    id: 2,
    name: "Portal Principal",
    status: "Online",
    source: require("@/assets/images/rellamo.png"),
  },
  {
    id: 3,
    name: "Rellano Planta 1",
    status: "Online",
    source: require("@/assets/images/rellamo.png"),
  },
];

export default function CamComunity() {
  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Cámaras Comunitarias" />}
      headerBackgroundColor={{ light: "white", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.grid}>
          {cameras.map((cam) => (
            <ThemedView key={cam.id} style={styles.card}>
              <View style={styles.snapshot}>
                <Image
                  source={cam.source}
                  style={styles.snapshot}
                  resizeMode="cover"
                />
                <View style={styles.statusOverlay}>
                  <ThemedText style={styles.statusText}>
                    {cam.status}
                  </ThemedText>
                </View>
              </View>
              <ThemedView style={styles.info}>
                <ThemedText style={styles.name}>{cam.name}</ThemedText>
                <View style={styles.indicator} />
              </ThemedView>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  card: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 8,
  },
  snapshot: { height: 200, width: "100%", position: "relative" },
  statusOverlay: { position: "absolute", top: 10, right: 10 },
  statusText: {
    color: "white",
    fontWeight: "bold",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
  },
  info: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontSize: 16, fontWeight: "600" },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
  },
});
