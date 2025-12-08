import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedView } from "../components/themed-view";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Calendar } from "react-native-calendars";

function alertNotFound() {
  alert("Funcion aun no implementada");
}

export default function Waste() {
  const wasteClass = [
    { name: "Plastico", icon: "🧴", peso: 0.5, color: "blue" },
    { name: "Organico", icon: "🍎", peso: 0.8, color: "green" },
    { name: "Papel", icon: "📄", peso: 0.3, color: "yellow" },
    { name: "Metal", icon: "🥫", peso: 1, color: "red" },
  ];
  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Gestion de Residuos" />}
      headerBackgroundColor={{ light: "white", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.grid}>
          <Calendar onDayPress={() => alertNotFound()} />
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <TouchableOpacity
          onPress={() => alertNotFound()}
          style={styles.nfcButton}
        >
          <Text style={styles.nfcButtonText}>🔑 Llave Contenedor NFC</Text>
        </TouchableOpacity>
      </ThemedView>
      <ThemedView style={styles.gridContainer}>
        {wasteClass.map((item, index) => (
          <ThemedView key={index} style={styles.wasteItem}>
            <Text style={styles.wasteName}>{item.icon}</Text>
            <ThemedView style={styles.wasteDetails}>
              <Text style={styles.wasteName}>{item.name}</Text>
              <Text style={styles.wastePeso}>{item.peso} kg/mes</Text>
            </ThemedView>
          </ThemedView>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  grid: {
    marginBottom: 20,
  },
  stepContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  nfcButton: {
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  nfcButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    paddingHorizontal: 10,
  },
  wasteItem: {
    width: "45%",
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  wasteIcon: {
    width: 60,
    height: 60,
    marginBottom: 10,
  },
  wasteDetails: {
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  wasteName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  wastePeso: {
    fontSize: 14,
    color: "#666",
  },
});
