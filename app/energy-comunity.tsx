import Grafic from "../components/grafic";
import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedView } from "../components/themed-view";
import { StyleSheet } from "react-native";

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
          name="Red Electrica"
          subtitle="Consumo de energía"
        />
        <Grafic
          dataArray={[1, 2, 3, 4, 5, 6, 7]}
          name="Placas Solares"
          subtitle="Consumo de energía"
        />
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
});
