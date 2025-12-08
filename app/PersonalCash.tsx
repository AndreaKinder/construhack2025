import Grafic from "../components/grafic";
import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedView } from "../components/themed-view";
import { Colors } from "../constants/theme";
import { useColorScheme } from "../hooks/use-color-scheme";
import { StyleSheet, Text, View } from "react-native";

export default function PersonalCash() {
  const colorScheme = useColorScheme();
  const theme = colorScheme ?? "light";
  const textColor = Colors[theme].text;
  const borderColor = theme === "dark" ? "#444" : "#ccc";
  const rowBorderColor = theme === "dark" ? "#333" : "#eee";
  const secondaryTextColor = theme === "dark" ? "#aaa" : "#808080";

  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Ahorro Personal" />}
      headerBackgroundColor={{
        light: "white",
        dark: "#1D3D47",
      }}
    >
      <ThemedView style={styles.container}>
        <Grafic
          dataArray={[1, 2, 3, 4, 5, 6, 7]}
          name="Ahorro Total"
          subtitle="Ahorro de gastos"
        />
      </ThemedView>
      <ThemedView style={styles.contentContainer}>
        <Text style={[styles.sectionTitle, { color: textColor }]}>
          Desglose de Gastos de Ahorro Personales
        </Text>
        <View style={[styles.tableHeader, { borderColor: borderColor }]}>
          <Text
            style={[styles.headerText, { flex: 2, color: secondaryTextColor }]}
          >
            Concepto
          </Text>
          <Text
            style={[
              styles.headerText,
              { flex: 1, textAlign: "right", color: secondaryTextColor },
            ]}
          >
            Monto
          </Text>
          <Text
            style={[
              styles.headerText,
              { flex: 1, textAlign: "right", color: secondaryTextColor },
            ]}
          >
            Fecha
          </Text>
        </View>
        {[
          { concepto: "Comida", monto: "€250.00", fecha: "2023-10-26" },
          { concepto: "Transporte", monto: "€80.00", fecha: "2023-10-25" },
          {
            concepto: "Entretenimiento",
            monto: "€120.00",
            fecha: "2023-10-20",
          },
          { concepto: "Vivienda", monto: "€700.00", fecha: "2023-10-15" },
        ].map((item, index) => (
          <View
            key={index}
            style={[
              styles.tableRow,
              {
                borderBottomWidth: index === 3 ? 0 : 1,
                borderColor: rowBorderColor,
              },
            ]}
          >
            <Text style={{ flex: 2, color: textColor }}>{item.concepto}</Text>
            <Text style={{ flex: 1, textAlign: "right", color: textColor }}>
              {item.monto}
            </Text>
            <Text
              style={{ flex: 1, textAlign: "right", color: secondaryTextColor }}
            >
              {item.fecha}
            </Text>
          </View>
        ))}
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
  contentContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1,
    paddingBottom: 5,
    marginBottom: 5,
  },
  headerText: {
    fontWeight: "bold",
  },
  tableRow: {
    flexDirection: "row",
    paddingVertical: 8,
  },
});
