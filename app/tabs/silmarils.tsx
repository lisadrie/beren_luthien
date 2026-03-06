import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View, Modal, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../components/Header";

const GOLD = "#D4AF37";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";

const gems = [
  { symbol: "✦", gradient: ["#92400e", "#d97706"], name: "Silmaril de Fëanor", message: "Tu es mon aventure la plus précieuse — plus que les Silmarils. Et Fëanor était prêt à déclencher trois guerres pour les récupérer.", secret: "Les Silmarils contenaient la lumière des Arbres de Valinor. Toi, tu contiens la lumière de mes journées." },
  { symbol: "🌿", gradient: ["#14532d", "#16a34a"], name: "Pierre de Lúthien", message: "Tu as la bravoure de Beren et la douceur d'un Hobbit devant un bon repas. Je t'aime pour chaque couche de ce mille-feuilles que tu es.", secret: "Beren perdit sa main pour l'amour de Lúthien. Il ne regretta jamais d'avoir tendu la main vers ce qu'il aimait." },
  { symbol: "⭐", gradient: ["#1e3a5f", "#0891b2"], name: "Saphir de Vilya", message: "Quand je suis avec toi, le monde ressemble à la Comté. Paisible, chaleureux. Sauf qu'on a aussi les aventures.", secret: "Eärendil navigue avec un Silmaril sur le front. Leur amour est devenu une étoile. Le nôtre brille pareil." },
  { symbol: "💗", gradient: ["#7f1d1d", "#e11d48"], name: "Pierre d'Amour", message: "Je t'appelle mon Beren parce que tu es arrivé dans ma vie sans prévenir, et tu as tout changé. To the moon ∞.", secret: "Lúthien refusa l'immortalité pour Beren. Ce n'était pas un sacrifice — c'était un choix joyeux." },
  { symbol: "🔮", gradient: ["#4a1d96", "#7c3aed"], name: "Le Palantír", message: "Contrairement au Palantír de Saruman, te regarder dans les yeux ne me contrôle pas — ça me libère.", secret: "Les Palantíri permettaient de voir à travers le temps. Moi je n'ai pas besoin de magie pour voir que je veux passer le temps avec toi." },
  { symbol: "⚔️", gradient: ["#374151", "#9ca3af"], name: "Mithril", message: "Le mithril est plus léger que l'acier et plus résistant que tout. Comme toi : doux mais indestructible.", secret: "La cotte de mithril de Bilbo valait plus que tout le Comté. Toi, tu vaux bien plus que ça pour moi." },
];

export default function SilmarilsTab() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header title="Les Silmarils de Lúthien" subtitle="Touche une gemme pour révéler son secret" />
      <ScrollView
        style={{ flex: 1, backgroundColor: PARCHMENT }}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.intro}>
          6 gemmes · 6 messages · 1 Lúthien qui t'aime
        </Text>
        <Text style={styles.introSub}>
          (Promis, aucune malédiction des Fëanoriens n'est incluse)
        </Text>

        <View style={styles.grid}>
          {gems.map((gem, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => setSelected(i)}
              style={styles.gemCard}
              activeOpacity={0.8}
            >
              <View style={[styles.gemOrb, { backgroundColor: gem.gradient[1] + "22", borderColor: gem.gradient[1] + "88" }]}>
                <Text style={styles.gemSymbol}>{gem.symbol}</Text>
              </View>
              <Text style={styles.gemName} numberOfLines={2}>{gem.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>

      {/* Modal */}
      <Modal visible={selected !== null} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setSelected(null)}>
          <Pressable
            style={styles.modal}
            onPress={(e) => e.stopPropagation()}
          >
            {selected !== null && (
              <>
                <View style={[styles.modalOrb, { backgroundColor: gems[selected].gradient[1] + "33", borderColor: gems[selected].gradient[1] }]}>
                  <Text style={styles.modalSymbol}>{gems[selected].symbol}</Text>
                </View>
                <Text style={styles.modalTitle}>{gems[selected].name}</Text>
                <Text style={styles.modalMsg}>"{gems[selected].message}"</Text>
                <View style={styles.divider} />
                <Text style={styles.modalSecret}>
                  🌿 <Text style={{ fontWeight: "700", fontStyle: "normal" }}>Savoir de la Terre du Milieu : </Text>
                  {gems[selected].secret}
                </Text>
                <Text style={styles.modalFooter}>— Ta Lúthien · my love · meldanya 🌿</Text>
                <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeBtn}>
                  <Text style={styles.closeBtnText}>Refermer la gemme</Text>
                </TouchableOpacity>
              </>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  intro: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(26,15,8,0.6)",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 4,
    marginTop: 8,
  },
  introSub: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(26,15,8,0.4)",
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 20,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "center",
  },
  gemCard: {
    width: "44%",
    backgroundColor: OAK,
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.25)",
    gap: 10,
  },
  gemOrb: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  gemSymbol: { fontSize: 28 },
  gemName: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(212,175,55,0.7)",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 15,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(10,4,2,0.85)",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: PARCHMENT,
    borderRadius: 10,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(212,175,55,0.5)",
  },
  modalOrb: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  modalSymbol: { fontSize: 30 },
  modalTitle: {
    fontFamily: "serif",
    fontSize: 16,
    fontWeight: "700",
    color: GOLD,
    textAlign: "center",
    marginBottom: 10,
  },
  modalMsg: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(26,15,8,0.85)",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 14,
  },
  divider: {
    width: "60%",
    height: 1,
    backgroundColor: "rgba(212,175,55,0.3)",
    marginBottom: 12,
  },
  modalSecret: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(26,15,8,0.65)",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 17,
    marginBottom: 14,
  },
  modalFooter: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.6)",
    marginBottom: 16,
  },
  closeBtn: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.4)",
  },
  closeBtnText: {
    fontFamily: "serif",
    fontSize: 13,
    color: GOLD,
  },
});
