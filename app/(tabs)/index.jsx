import HomeButtonOption from "../../components/HomeButtonOption";
import HomeHeader from "../../components/HomeHeader";
import ParallaxScrollView from "../../components/parallax-scroll-view";
import { ThemedView } from "../../components/themed-view";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Area Personal" />}
      headerBackgroundColor={{
        light: "white",
        dark: "#1D3D47",
      }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.gridContainer}>
          {[
            { name: "Seguridad", icon: require("@/assets/images/lock.svg") },
            {
              name: "Gestion de Residuos",
              icon: require("@/assets/images/trash.svg"),
            },
            {
              name: "Reservas",
              icon: require("@/assets/images/calendar_days.svg"),
            },
            {
              name: "Comunicaciones",
              icon: require("@/assets/images/phone.svg"),
            },
            { name: "Pagos", icon: require("@/assets/images/wallet.svg") },
            {
              name: "Gestion Electrica",
              icon: require("@/assets/images/lightbulb_on.svg"),
            },
          ].map((item, index) => (
            <HomeButtonOption
              key={index}
              onClick={() => {
                if (item.name === "Gestion Electrica") {
                  router.push("/energy-personal");
                } else if (item.name === "Seguridad") {
                  router.push("/cam-personal");
                } else if (item.name === "Reservas") {
                  router.push("/Calendar");
                } else if (item.name === "Gestion de Residuos") {
                  router.push("/waste");
                } else if (item.name === "Comunicaciones") {
                  router.push("/communications");
                } else if (item.name === "Pagos") {
                  router.push("/PersonalCash");
                }
              }}
              name={item.name}
              icon={item.icon}
            />
          ))}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "white",
  },
  gridContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    flexWrap: "wrap",
    zIndex: 1,
    padding: 16,
    maxWidth: 400, // Limit width for better grid on larger screens
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
