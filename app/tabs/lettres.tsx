import { useState, useEffect, useRef } from "react";
import {
  ScrollView, Text, View, StyleSheet, TouchableOpacity,
  Platform, Alert, Animated
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { useRouter } from "expo-router";
import Header from "../../components/Header";
import { useAuth } from "../../hooks/useAuth";

const API = "http://10.0.2.2:5001"; // Android emulator → localhost
// En prod remplace par ton URL Render : "https://ton-backend.onrender.com"

const GOLD = "#D4AF37";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";
const PARCHMENT_DARK = "#e0d0aa";

const MOOD_CONFIG: Record<string, { emoji: string; label: string; color: string }> = {
  amour:     { emoji: "💗", label: "Amour",     color: "#be185d" },
  humour:    { emoji: "😄", label: "Humour",    color: "#d97706" },
  tendresse: { emoji: "🌿", label: "Tendresse", color: "#16a34a" },
  nostalgie: { emoji: "🌙", label: "Nostalgie", color: "#1d4ed8" },
  force:     { emoji: "⚔️", label: "Force",     color: "#1a0f08" },
};

interface Lettre {
  id: number;
  title: string;
  content: string;
  mood: string;
  published: boolean;
  created: string;
}

// Configure les notifications pour qu'elles s'affichent même si l'app est ouverte
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function registerForPushNotifications(token: string | null, authToken: string | null) {
  if (!Device.isDevice) {
    Alert.alert("Info", "Les notifications ne fonctionnent que sur un vrai appareil.");
    return;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== "granted") {
    Alert.alert("Notifications refusées", "Beren ne recevra pas les lettres de Lúthien en notification. Dommage !");
    return;
  }

  const pushToken = (await Notifications.getExpoPushTokenAsync()).data;
  console.log("Push token:", pushToken);

  // Envoyer le token au backend
  if (token && authToken) {
    try {
      await fetch(`${API}/push/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ token: pushToken }),
      });
    } catch (err) {
      console.error("Erreur enregistrement token:", err);
    }
  }
}

export default function LettresTab() {
  const { decoded } = useAuth();
  const router = useRouter();
  const [lettres, setLettres] = useState<Lettre[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const notifListener = useRef<any>(null);
  const responseListener = useRef<any>(null);

  // Récupère le JWT depuis les cookies (si dispo) ou depuis le contexte auth
  const getAuthToken = () => {
    // En React Native on stocke le token manuellement après signin
    // Le useAuth devrait exposer le raw token — simplifié ici
    return null;
  };

  useEffect(() => {
    fetchLettres();

    // Enregistrement push si connecté
    if (decoded) {
      registerForPushNotifications(decoded?.pseudo || null, getAuthToken());
    }

    // Écoute les notifications reçues quand l'app est ouverte
    notifListener.current = Notifications.addNotificationReceivedListener(notification => {
      console.log("Notification reçue:", notification);
      fetchLettres(); // Recharge les lettres automatiquement
    });

    // Écoute le clic sur une notification
    responseListener.current = Notifications.addNotificationResponseReceivedListener(response => {
      const screen = response.notification.request.content.data?.screen;
      if (screen === "lettres") {
        // On est déjà sur cet onglet — juste recharger
        fetchLettres();
      }
    });

    return () => {
      Notifications.removeNotificationSubscription(notifListener.current);
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, [decoded]);

  const fetchLettres = async () => {
    try {
      const res = await fetch(`${API}/lettres`);
      if (res.ok) setLettres(await res.json());
    } catch (err) {
      console.error("Erreur chargement lettres:", err);
    } finally {
      setLoading(false);
    }
  };

  if (!decoded) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
        <Header title="Lettres de Lúthien" subtitle="Messages personnels" />
        <View style={{ flex: 1, backgroundColor: PARCHMENT, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View style={[styles.card, { backgroundColor: OAK, alignItems: "center" }]}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>💌</Text>
            <Text style={styles.cardTitle}>Connecte-toi pour lire</Text>
            <Text style={styles.cardSubtitle}>
              Ces lettres sont pour toi seul, Beren. Connecte-toi pour les lire.
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/pages/connexion")}
              style={styles.goldBtn}
              activeOpacity={0.8}
            >
              <Text style={styles.goldBtnText}>Se connecter</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header title="Lettres de Lúthien" subtitle="Elle t'écrit depuis les étoiles" />

      {loading ? (
        <View style={{ flex: 1, backgroundColor: PARCHMENT, alignItems: "center", justifyContent: "center" }}>
          <Text style={styles.emptyText}>Chargement des parchemins…</Text>
        </View>
      ) : lettres.length === 0 ? (
        <View style={{ flex: 1, backgroundColor: PARCHMENT, alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View style={[styles.card, { backgroundColor: OAK, alignItems: "center", paddingVertical: 40 }]}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>🌿</Text>
            <Text style={styles.cardTitle}>Pas encore de lettre</Text>
            <Text style={styles.cardSubtitle}>
              Lúthien prépare ses mots avec soin.{"\n"}
              Tu recevras une notification dès qu'elle écrira.
            </Text>
            <Text style={[styles.cardSubtitle, { fontSize: 11, marginTop: 8, color: "rgba(212,175,55,0.35)" }]}>
              (Elle chante peut-être en ce moment. Ça prend du temps.)
            </Text>
          </View>
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1, backgroundColor: PARCHMENT }}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.intro}>
            {lettres.length} lettre{lettres.length > 1 ? "s" : ""} pour toi, meldanya 💗
          </Text>

          {lettres.map((lettre, i) => {
            const mood = MOOD_CONFIG[lettre.mood] || MOOD_CONFIG.amour;
            const isOpen = selected === lettre.id;

            return (
              <TouchableOpacity
                key={lettre.id}
                onPress={() => setSelected(isOpen ? null : lettre.id)}
                activeOpacity={0.9}
                style={[
                  styles.lettreCard,
                  isOpen && styles.lettreCardOpen,
                ]}
              >
                {/* Header de la lettre */}
                <View style={styles.lettreHeader}>
                  <View style={styles.lettreMood}>
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={[styles.moodLabel, { color: mood.color + "cc" }]}>{mood.label}</Text>
                  </View>
                  <Text style={styles.lettreDate}>
                    {new Date(lettre.created).toLocaleDateString("fr-FR", {
                      day: "numeric", month: "long"
                    })}
                  </Text>
                </View>

                <Text style={styles.lettreTitle}>{lettre.title}</Text>

                {/* Contenu — visible si ouvert */}
                {isOpen ? (
                  <View style={styles.lettreContent}>
                    <View style={styles.lettreDivider} />
                    <Text style={styles.lettreText}>{lettre.content}</Text>
                    <Text style={styles.lettreSignature}>
                      — Ta Lúthien · my love · meldanya 🌿
                    </Text>
                  </View>
                ) : (
                  <Text style={styles.lettrePeek} numberOfLines={2}>
                    {lettre.content}
                  </Text>
                )}

                <Text style={styles.tapHint}>
                  {isOpen ? "Appuyer pour fermer ↑" : "Appuyer pour lire →"}
                </Text>
              </TouchableOpacity>
            );
          })}

          {/* Message de fin */}
          <View style={[styles.card, { backgroundColor: OAK, marginTop: 8, marginBottom: 20 }]}>
            <Text style={styles.quoteText}>
              "Lúthien n'a pas choisi l'immortalité. Elle t'a choisi toi.
              To the moon · ∞ puissance ∞"
            </Text>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  intro: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.45)",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 4,
    fontStyle: "italic",
  },
  card: {
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.25)",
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
    lineHeight: 19,
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  goldBtn: {
    backgroundColor: GOLD,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 28,
  },
  goldBtnText: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
  },
  lettreCard: {
    backgroundColor: PARCHMENT_DARK,
    borderRadius: 8,
    padding: 18,
    borderWidth: 1.5,
    borderColor: "rgba(212,175,55,0.3)",
    shadowColor: OAK,
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lettreCardOpen: {
    borderColor: GOLD,
    backgroundColor: PARCHMENT,
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  lettreHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  lettreMood: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  moodEmoji: { fontSize: 14 },
  moodLabel: {
    fontFamily: "serif",
    fontSize: 11,
    fontStyle: "italic",
  },
  lettreDate: {
    fontFamily: "serif",
    fontSize: 11,
    color: "rgba(26,15,8,0.4)",
  },
  lettreTitle: {
    fontFamily: "serif",
    fontSize: 17,
    fontWeight: "700",
    color: OAK,
    marginBottom: 8,
    lineHeight: 22,
  },
  lettrePeek: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(26,15,8,0.6)",
    fontStyle: "italic",
    lineHeight: 18,
    marginBottom: 8,
  },
  lettreContent: {
    marginTop: 4,
  },
  lettreDivider: {
    height: 1,
    backgroundColor: "rgba(212,175,55,0.3)",
    marginVertical: 12,
  },
  lettreText: {
    fontFamily: "serif",
    fontSize: 15,
    color: "rgba(26,15,8,0.85)",
    fontStyle: "italic",
    lineHeight: 24,
    marginBottom: 12,
  },
  lettreSignature: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(212,175,55,0.65)",
    textAlign: "right",
    marginBottom: 10,
  },
  tapHint: {
    fontFamily: "serif",
    fontSize: 10,
    color: "rgba(212,175,55,0.4)",
    textAlign: "right",
    marginTop: 4,
  },
  emptyText: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(26,15,8,0.4)",
    fontStyle: "italic",
  },
  quoteText: {
    fontFamily: "serif",
    fontSize: 13,
    color: "rgba(212,175,55,0.7)",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
  },
});