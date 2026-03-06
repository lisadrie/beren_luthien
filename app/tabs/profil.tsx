import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";
import { useAuth } from "../../hooks/useAuth";

const GOLD = "#D4AF37";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";
const PARCHMENT_DARK = "#e0d0aa";

export default function ProfilTab() {
  const { decoded, logout } = useAuth();
  const router = useRouter();

  if (!decoded) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
        <Header title="Profil d'Aventurier·ère" />
        <View style={{ flex: 1, backgroundColor: PARCHMENT, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View style={[styles.card, { backgroundColor: OAK, alignItems: "center" }]}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🧙</Text>
            <Text style={styles.cardTitle}>Tu n'es pas connecté·e</Text>
            <Text style={styles.cardSubtitle}>
              Même Gandalf a besoin d'une invitation. Entre d'abord dans la taverne.
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/pages/connexion")}
              style={styles.goldBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.goldBtnText}>Se Connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header title="Profil d'Aventurier·ère" />
      <ScrollView
        style={{ flex: 1, backgroundColor: PARCHMENT }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View style={[styles.card, { backgroundColor: OAK, alignItems: "center", paddingVertical: 28 }]}>
          <View style={styles.avatar}>
            <Text style={{ fontSize: 36 }}>🧝</Text>
          </View>
          <Text style={styles.pseudo}>{decoded.pseudo}</Text>
          <Text style={styles.role}>
            {decoded.role === "admin" ? "Gandalf le Blanc 🧙" : "Membre de la Communauté de l'Anneau"}
          </Text>
        </View>

        {/* Info */}
        <View style={[styles.card, { backgroundColor: PARCHMENT_DARK }]}>
          <Text style={styles.sectionLabel}>Ton Parchemin</Text>
          {[
            { label: "Prénom", value: decoded.firstname },
            { label: "Nom", value: decoded.lastname },
            { label: "Email", value: decoded.email },
          ].map((item) => (
            <View key={item.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          ))}
        </View>

        {/* Quote */}
        <View style={[styles.card, { backgroundColor: OAK }]}>
          <Text style={styles.quoteText}>
            "Lúthien choisit la mortalité pour Beren. Ce n'était pas un sacrifice — c'était
            choisir l'amour au-dessus de tout le reste. To the moon ∞."
          </Text>
          <Text style={styles.quoteFooter}>— Ta Lúthien · meldanya</Text>
        </View>

        {/* Logout */}
        <TouchableOpacity
          onPress={logout}
          style={styles.logoutBtn}
          activeOpacity={0.8}
        >
          <Ionicons name="log-out-outline" size={16} color="rgba(180,40,40,0.7)" />
          <Text style={styles.logoutText}>Quitter la Taverne</Text>
        </TouchableOpacity>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.25)",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(212,175,55,0.15)",
    borderWidth: 2,
    borderColor: "rgba(212,175,55,0.4)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  pseudo: {
    fontFamily: "serif",
    fontSize: 24,
    fontWeight: "700",
    color: GOLD,
    letterSpacing: 1,
    marginBottom: 4,
  },
  role: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(212,175,55,0.55)",
    fontStyle: "italic",
  },
  sectionLabel: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(26,15,8,0.45)",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212,175,55,0.15)",
  },
  infoLabel: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.5)",
    fontWeight: "600",
  },
  infoValue: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.8)",
  },
  quoteText: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(212,175,55,0.75)",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 8,
  },
  quoteFooter: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(212,175,55,0.4)",
    textAlign: "center",
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
  },
  logoutText: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(180,40,40,0.7)",
  },
  cardTitle: {
    fontFamily: "serif",
    fontSize: 18,
    fontWeight: "700",
    color: GOLD,
    textAlign: "center",
    marginBottom: 8,
  },
  cardSubtitle: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(212,175,55,0.6)",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 18,
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  goldBtn: {
    backgroundColor: GOLD,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 28,
    alignItems: "center",
  },
  goldBtnText: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
  },
});
