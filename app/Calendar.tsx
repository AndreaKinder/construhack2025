import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedView } from "../components/themed-view";
import { StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";

export default function CalendarScreen() {
  const alertNotFound = () => {
    alert("Funcion aun no implementada");
  };
  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Reservas" />}
      headerBackgroundColor={{ light: "white", dark: "#1D1D1D" }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.grid}>
          <Calendar onDayPress={() => alertNotFound()} />
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    alignItems: "center",
  },
  grid: {
    width: "100%",
    maxWidth: 400,
  },
});
