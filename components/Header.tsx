import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const GOLD = "#D4AF37";
const BG = "#1a0f08";

const Header = ({ title, subtitle }: { title?: string; subtitle?: string }) => {
  return (
    <View style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.rune}>✦</Text>
        <View>
          <Text style={styles.title}>{title || "Beren & Lúthien"}</Text>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        <Text style={styles.rune}>✦</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: BG,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212,175,55,0.2)",
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  rune: {
    color: GOLD,
    opacity: 0.4,
    fontSize: 16,
  },
  title: {
    fontFamily: "serif",
    fontSize: 15,
    fontWeight: "700",
    color: GOLD,
    textAlign: "center",
    letterSpacing: 1,
  },
  subtitle: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(212,175,55,0.5)",
    textAlign: "center",
    fontStyle: "italic",
    marginTop: 1,
  },
});

export default Header;
