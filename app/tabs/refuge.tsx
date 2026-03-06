import { useState, useEffect, useRef } from "react";
import { ScrollView, Text, TouchableOpacity, View, Animated, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";

const GOLD = "#D4AF37";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";
const PARCHMENT_DARK = "#e0d0aa";

const reminders = [
  { icon: "shield-outline", title: "Tu es plus fort que tu ne le crois", text: "Comme Aragorn face au doute, tu portes en toi la force des rois. Et un peu de Beren aussi, ce qui est encore mieux.", citation: "— Ta Lúthien 💛" },
  { icon: "heart-outline", title: "Tu es aimé à l'infini", text: "Même au fond de la Moria, même sous l'Œil de Sauron, mon amour pour toi ne s'éteint pas. To the moon, ∞ puissance ∞.", citation: "— Ta Lúthien 💛" },
  { icon: "star-outline", title: "Ton étoile brille toujours", text: "Eärendil navigue dans les cieux avec un Silmaril. Toi tu navigues dans la vie avec ma fierté. C'est encore plus brillant.", citation: "— Ta Lúthien 💛" },
  { icon: "flame-outline", title: "Après l'obscurité vient l'aube", text: "Après le Gouffre de Helm vient Minas Tirith. Après Minas Tirith vient un bon repas de hobbit. Tiens bon.", citation: "— Ta Lúthien 💛" },
  { icon: "leaf-outline", title: "Respire, comme les arbres d'Ithilien", text: "Les Ents prennent leur temps. Toi, prends le tien. Inspire, expire, et souviens-toi que je suis là pour toi.", citation: "— Ta Lúthien 💛" },
];

const PHASES = [
  { label: "Inspire...", duration: 4000, note: "Comme Smaug remplissant ses poumons" },
  { label: "Retiens...", duration: 4000, note: "Tel Gandalf sur le pont de Khazad-dûm" },
  { label: "Expire...", duration: 6000, note: "Souffle doux, comme le vent de Lothlórien" },
  { label: "Pause...", duration: 2000, note: "Repose-toi, aventurier·ère" },
];

export default function RefugeTab() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isActive) {
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
      return;
    }
    const phase = PHASES[phaseIndex];
    const targetScale = phaseIndex === 0 ? 1.3 : phaseIndex === 2 ? 0.8 : 1;
    Animated.timing(scaleAnim, {
      toValue: targetScale,
      duration: phase.duration,
      useNativeDriver: true,
    }).start();

    timerRef.current = setTimeout(() => {
      setPhaseIndex((p) => {
        const next = (p + 1) % PHASES.length;
        if (next === 0) setCycles((c) => c + 1);
        return next;
      });
    }, phase.duration);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [phaseIndex, isActive]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header title="Le Refuge d'Aulë" subtitle="Un havre pour toi, meldanya" />
      <ScrollView
        style={{ flex: 1, backgroundColor: PARCHMENT }}
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Breathing */}
        <View style={[styles.card, { backgroundColor: OAK, alignItems: "center", paddingVertical: 28 }]}>
          <Text style={styles.sectionLabel}>✦ Respiration des Rohirrim ✦</Text>
          <View style={styles.orbContainer}>
            <Animated.View style={[styles.orbOuter, { transform: [{ scale: scaleAnim }] }]} />
            <Animated.View style={[styles.orbInner, { transform: [{ scale: scaleAnim }] }]} />
            <View style={styles.orbCenter}>
              <Text style={styles.orbLabel}>
                {isActive ? PHASES[phaseIndex].label : "Prêt ?"}
              </Text>
              {isActive && (
                <Text style={styles.orbNote}>{PHASES[phaseIndex].note}</Text>
              )}
            </View>
          </View>
          {cycles > 0 && (
            <Text style={styles.cyclesText}>{cycles} cycle{cycles > 1 ? "s" : ""} — Gandalf approuve 🧙</Text>
          )}
          <TouchableOpacity
            onPress={() => { setIsActive(!isActive); setPhaseIndex(0); }}
            style={[styles.goldBtn, isActive && styles.goldBtnOutline]}
            activeOpacity={0.8}
          >
            <Text style={[styles.goldBtnText, isActive && { color: GOLD }]}>
              {isActive ? "Arrêter" : "Commencer à Respirer"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Reminders */}
        <Text style={styles.label}>✦ Rappels de Force</Text>
        <View style={{ gap: 10 }}>
          {reminders.map((r, i) => (
            <View key={i} style={[styles.card, { backgroundColor: PARCHMENT_DARK, flexDirection: "row", gap: 12 }]}>
              <Ionicons name={r.icon as any} size={20} color={GOLD} style={{ marginTop: 2 }} />
              <View style={{ flex: 1 }}>
                <Text style={styles.reminderTitle}>{r.title}</Text>
                <Text style={styles.reminderText}>{r.text}</Text>
                <Text style={styles.reminderCite}>{r.citation}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Final quote */}
        <View style={[styles.card, { backgroundColor: OAK, marginBottom: 20 }]}>
          <Text style={styles.quoteText}>
            "Lúthien chanta pour Morgoth et l'endormit — le Seigneur des Ténèbres lui-même.
            Toi, tu m'as conquise rien qu'en étant toi. C'est encore plus fort."
          </Text>
          <Text style={styles.quoteFooter}>— Ta Lúthien · my love · meldanya · to the moon ∞</Text>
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
    borderColor: "rgba(212,175,55,0.25)",
    shadowColor: OAK,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionLabel: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.6)",
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontFamily: "serif",
    fontSize: 13,
    fontWeight: "700",
    color: "rgba(26,15,8,0.5)",
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 4,
  },
  orbContainer: {
    width: 160,
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  orbOuter: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(212,175,55,0.1)",
    borderWidth: 2,
    borderColor: "rgba(212,175,55,0.4)",
  },
  orbInner: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(212,175,55,0.08)",
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.25)",
  },
  orbCenter: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  orbLabel: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: GOLD,
    textAlign: "center",
  },
  orbNote: {
    fontFamily: "serif",
    fontSize: 10,
    color: "rgba(212,175,55,0.5)",
    textAlign: "center",
    fontStyle: "italic",
    marginTop: 4,
  },
  cyclesText: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.6)",
    fontStyle: "italic",
    marginBottom: 12,
  },
  goldBtn: {
    backgroundColor: GOLD,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 28,
    alignItems: "center",
  },
  goldBtnOutline: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.4)",
  },
  goldBtnText: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
  },
  reminderTitle: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
    marginBottom: 4,
  },
  reminderText: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.75)",
    fontStyle: "italic",
    lineHeight: 18,
    marginBottom: 4,
  },
  reminderCite: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.6)",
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
});
