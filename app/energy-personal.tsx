import Grafic from "../components/grafic";
import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedText } from "../components/themed-text";
import { ThemedView } from "../components/themed-view";
import { StyleSheet } from "react-native";

const devices = [
  { name: "Frigorífico", icon: "❄️", kwh: 45, cost: 12.5 },
  { name: "Lavadora", icon: "🧺", kwh: 18, cost: 4.2 },
  { name: "Lavavajillas", icon: "🍽️", kwh: 15, cost: 3.8 },
  { name: "Televisión", icon: "📺", kwh: 12, cost: 2.9 },
  { name: "Ordenador", icon: "💻", kwh: 25, cost: 6.1 },
  { name: "Aire Acond.", icon: "❄️", kwh: 120, cost: 35.0 },
  { name: "Horno", icon: "🥘", kwh: 20, cost: 5.5 },
  { name: "Microondas", icon: "🍿", kwh: 8, cost: 1.9 },
];

export default function Energy() {
  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Gestion Electrica" />}
      headerBackgroundColor={{
        light: "white",
        dark: "#1D3D47",
      }}
    >
      <ThemedView style={styles.container}>
        <Grafic
          dataArray={[1, 2, 3, 4, 5, 6, 7]}
          name="Consumo Electrico"
          subtitle="Consumo de energía"
        />

        <ThemedView style={styles.grid}>
          {devices.map((device, index) => (
            <ThemedView key={index} style={styles.card}>
              <ThemedText style={styles.icon}>{device.icon}</ThemedText>
              <ThemedText style={styles.name}>{device.name}</ThemedText>
              <ThemedView style={styles.infoContainer}>
                <ThemedText style={styles.value}>{device.kwh} kWh</ThemedText>
                <ThemedText style={styles.value}>
                  {device.cost.toFixed(2)} €
                </ThemedText>
              </ThemedView>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 16,
    alignItems: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
    width: "100%",
  },
  card: {
    width: "45%",
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  icon: {
    fontSize: 32,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  infoContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 4,
    backgroundColor: "transparent",
  },
  value: {
    fontSize: 12,
    color: "#666",
  },
});
