import { ScrollView, Text, TouchableOpacity, View, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useAuth } from "../../hooks/useAuth";

const GOLD = "#D4AF37";
const GOLD_DIM = "rgba(212,175,55,0.6)";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";
const PARCHMENT_DARK = "#e0d0aa";

const sections = [
  { icon: "leaf-outline", label: "Refuge", desc: "Respiration & Force", path: "/tabs/refuge", color: "#2d4a1a" },
  { icon: "diamond-outline", label: "Silmarils", desc: "Messages d'amour", path: "/tabs/silmarils", color: "#6a3fa0" },
  { icon: "game-controller-outline", label: "La Quête", desc: "Deux jeux médiévaux", path: "/tabs/quete", color: "#5D3A1A" },
];

export default function HomeTab() {
  const { decoded } = useAuth();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header subtitle="To the moon · ∞ puissance ∞" />
      <ScrollView
        style={{ flex: 1, backgroundColor: PARCHMENT }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero card */}
        <View style={[styles.card, { backgroundColor: OAK, alignItems: "center", paddingVertical: 28 }]}>
          <Text style={styles.runeDecor}>✦</Text>
          <Text style={styles.heroTitle}>Le Chant de{"\n"}<Text style={styles.goldText}>Tinúviel</Text></Text>
          <Text style={styles.heroSubtitle}>
            {decoded
              ? `Bienvenue, ${decoded.pseudo} — le grimoire t'attendait.`
              : "Un grimoire secret pour mon Beren, meldanya.\nOuvre chaque page et laisse la magie opérer."}
          </Text>
          <Text style={styles.signatureText}>— Ta Lúthien 🌿 · To the moon ∞</Text>
        </View>

        {/* Auth prompt */}
        {!decoded && (
          <View style={[styles.card, { backgroundColor: PARCHMENT_DARK, gap: 10 }]}>
            <Text style={styles.cardTitle}>Rejoins la Communauté de l'Anneau</Text>
            <Text style={styles.cardSubtitle}>
              Même Gandalf a un compte. (Enfin, lui il a juste un bâton lumineux, mais quand même.)
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/pages/connexion")}
              style={styles.goldBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.goldBtnText}>Entrer dans la Taverne</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick access */}
        <Text style={styles.sectionLabel}>✦ Le Grimoire</Text>
        <View style={{ gap: 10 }}>
          {sections.map((s, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => router.push(s.path as any)}
              style={[styles.sectionCard, { borderLeftColor: GOLD }]}
              activeOpacity={0.8}
            >
              <View style={[styles.iconBubble, { backgroundColor: s.color }]}>
                <Ionicons name={s.icon as any} size={22} color={GOLD} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sectionCardTitle}>{s.label}</Text>
                <Text style={styles.sectionCardDesc}>{s.desc}</Text>
              </View>
              <Text style={{ color: GOLD_DIM, fontSize: 18 }}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tolkien quote */}
        <View style={[styles.card, { backgroundColor: OAK, marginTop: 4, marginBottom: 20 }]}>
          <Text style={[styles.goldText, { textAlign: "center", fontSize: 18, marginBottom: 8 }]}>✦ ✦ ✦</Text>
          <Text style={styles.quoteText}>
            "Sur la pierre tombale de J.R.R. Tolkien et son épouse Edith sont gravés les noms Beren et Lúthien.
            C'était leur histoire. Et c'est aussi la vôtre."
          </Text>
          <Text style={styles.quoteFooter}>— Tolkien Gateway · Ta Lúthien confirme</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.3)",
    shadowColor: OAK,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  goldText: { color: GOLD, fontFamily: "serif", fontWeight: "700" },
  heroTitle: {
    fontFamily: "serif",
    fontSize: 30,
    fontWeight: "900",
    color: PARCHMENT,
    textAlign: "center",
    marginBottom: 10,
    lineHeight: 36,
  },
  heroSubtitle: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(240,230,204,0.75)",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 20,
    marginBottom: 8,
    paddingHorizontal: 10,
  },
  signatureText: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.6)",
    fontStyle: "italic",
  },
  runeDecor: {
    color: "rgba(212,175,55,0.2)",
    fontSize: 40,
    marginBottom: 4,
  },
  sectionLabel: {
    fontFamily: "serif",
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(26,15,8,0.5)",
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 4,
  },
  sectionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: OAK,
    borderRadius: 8,
    padding: 14,
    borderLeftWidth: 3,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.2)",
  },
  iconBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionCardTitle: {
    fontFamily: "serif",
    fontSize: 15,
    fontWeight: "700",
    color: GOLD,
    marginBottom: 2,
  },
  sectionCardDesc: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.55)",
    fontStyle: "italic",
  },
  cardTitle: {
    fontFamily: "serif",
    fontSize: 16,
    fontWeight: "700",
    color: OAK,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.65)",
    fontStyle: "italic",
    lineHeight: 18,
    marginBottom: 6,
  },
  goldBtn: {
    backgroundColor: GOLD,
    borderRadius: 6,
    padding: 13,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  goldBtnText: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
    letterSpacing: 0.5,
  },
  quoteText: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(212,175,55,0.75)",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 19,
    marginBottom: 8,
  },
  quoteFooter: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(212,175,55,0.4)",
    textAlign: "center",
  },
});
