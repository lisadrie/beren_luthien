import { useState, useCallback } from "react";
import { ScrollView, Text, TouchableOpacity, View, StyleSheet, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";

const GOLD = "#D4AF37";
const OAK = "#1a0f08";
const PARCHMENT = "#f0e6cc";
const PARCHMENT_DARK = "#e0d0aa";

// Memory game symbols
const SYMBOLS = ["⚔️", "🌿", "💍", "🐉", "🏔️", "🦅", "🔮", "🌙"];
const SYMBOL_NAMES = ["Épée de Beren", "Lúthien", "Anneau Unique", "Smaug", "Mont Destin", "Aigle de Manwë", "Palantír", "Ithil"];

interface Card {
  id: number;
  si: number;
  flipped: boolean;
  matched: boolean;
}

function createDeck(): Card[] {
  const deck: Card[] = [];
  SYMBOLS.forEach((_, si) => {
    deck.push({ id: si * 2, si, flipped: false, matched: false });
    deck.push({ id: si * 2 + 1, si, flipped: false, matched: false });
  });
  return deck.sort(() => Math.random() - 0.5);
}

type State = "menu" | "playing" | "won";

export default function QueteTab() {
  const [gameState, setGameState] = useState<State>("menu");
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matched, setMatched] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  const start = useCallback(() => {
    setCards(createDeck());
    setFlipped([]);
    setMoves(0);
    setMatched(0);
    setIsChecking(false);
    setGameState("playing");
  }, []);

  const handleFlip = (id: number) => {
    if (isChecking) return;
    const card = cards.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;
    if (flipped.length === 1 && flipped[0] === id) return;

    const newFlipped = [...flipped, id];
    setCards((prev) => prev.map((c) => (c.id === id ? { ...c, flipped: true } : c)));
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setMoves((m) => m + 1);
      const [id1, id2] = newFlipped;
      const c1 = cards.find((c) => c.id === id1)!;
      const c2 = cards.find((c) => c.id === id2)!;

      if (c1.si === c2.si) {
        setTimeout(() => {
          setCards((prev) => prev.map((c) => c.id === id1 || c.id === id2 ? { ...c, matched: true } : c));
          const nm = matched + 1;
          setMatched(nm);
          setFlipped([]);
          setIsChecking(false);
          if (nm === SYMBOLS.length) setGameState("won");
        }, 400);
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c) => c.id === id1 || c.id === id2 ? { ...c, flipped: false } : c));
          setFlipped([]);
          setIsChecking(false);
        }, 800);
      }
    }
  };

  const getWinMessage = () => {
    if (moves <= 20) return "Légendaire ! Tu mérites un Silmaril.";
    if (moves <= 28) return "Bien joué ! Aragorn est impressionné.";
    if (moves <= 36) return "Pas mal ! Mais Gandalf aurait mis moins de coups.";
    return "Toi et la mémoire, c'est comme Gimli et les bains.";
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: OAK }}>
      <Header title="La Quête de Beren" subtitle="Memory des Runes de la Terre du Milieu" />
      <ScrollView
        style={{ flex: 1, backgroundColor: PARCHMENT }}
        contentContainerStyle={{ padding: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {gameState === "menu" && (
          <View style={{ alignItems: "center", paddingVertical: 30 }}>
            <View style={[styles.card, { backgroundColor: OAK, width: "100%", alignItems: "center", paddingVertical: 32 }]}>
              <Text style={styles.bigIcon}>🔮</Text>
              <Text style={styles.title}>Le Memory des Runes</Text>
              <Text style={styles.subtitle}>
                16 paires de symboles de la Terre du Milieu t'attendent.
                Retrouve chaque paire avant que Sauron ne remarque que tu as volé ses cartes.
              </Text>
              <Text style={[styles.subtitle, { fontSize: 12, marginTop: 4 }]}>
                (Il sera occupé avec son Palantír de toute façon.)
              </Text>
              <TouchableOpacity onPress={start} style={styles.goldBtn} activeOpacity={0.8}>
                <Text style={styles.goldBtnText}>Commencer le Memory</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {gameState === "won" && (
          <View style={{ alignItems: "center", paddingVertical: 20 }}>
            <View style={[styles.card, { backgroundColor: OAK, width: "100%", alignItems: "center", paddingVertical: 28 }]}>
              <Text style={styles.bigIcon}>🏆</Text>
              <Text style={styles.title}>Quête Accomplie !</Text>
              <Text style={[styles.subtitle, { color: GOLD + "99" }]}>
                {matched}/{SYMBOLS.length} paires · {moves} coups
              </Text>
              <Text style={styles.subtitle}>{getWinMessage()}</Text>
              <Text style={[styles.subtitle, { fontSize: 12, marginTop: 6, fontStyle: "italic" }]}>
                "Dans les abysses de la mémoire se cachent les trésors." — Ta Lúthien 🌿
              </Text>
              <TouchableOpacity onPress={start} style={styles.goldBtn} activeOpacity={0.8}>
                <Text style={styles.goldBtnText}>Rejouer</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {gameState === "playing" && (
          <>
            <View style={styles.hud}>
              <Text style={styles.hudText}>⚔️ {matched}/{SYMBOLS.length} paires</Text>
              <Text style={styles.hudText}>{moves} coups</Text>
              <TouchableOpacity onPress={start}>
                <Text style={[styles.hudText, { color: GOLD + "66" }]}>↺ Relancer</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.grid}>
              {cards.map((card) => (
                <Pressable
                  key={card.id}
                  onPress={() => handleFlip(card.id)}
                  style={[
                    styles.memCard,
                    card.matched && styles.memCardMatched,
                    !card.flipped && !card.matched && styles.memCardHidden,
                  ]}
                >
                  {card.flipped || card.matched ? (
                    <View style={{ alignItems: "center" }}>
                      <Text style={styles.cardSymbol}>{SYMBOLS[card.si]}</Text>
                      <Text style={styles.cardName} numberOfLines={1}>
                        {SYMBOL_NAMES[card.si]}
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.cardRune}>✦</Text>
                  )}
                </Pressable>
              ))}
            </View>
            <View style={{ height: 20 }} />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,0.25)",
  },
  bigIcon: { fontSize: 44, marginBottom: 12 },
  title: {
    fontFamily: "serif",
    fontSize: 22,
    fontWeight: "700",
    color: GOLD,
    textAlign: "center",
    marginBottom: 10,
    letterSpacing: 1,
  },
  subtitle: {
    fontFamily: "serif",
    fontSize: 14,
    color: "rgba(212,175,55,0.65)",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 10,
    marginBottom: 6,
    fontStyle: "italic",
  },
  goldBtn: {
    backgroundColor: GOLD,
    borderRadius: 6,
    paddingVertical: 12,
    paddingHorizontal: 28,
    marginTop: 16,
  },
  goldBtnText: {
    fontFamily: "serif",
    fontSize: 14,
    fontWeight: "700",
    color: OAK,
  },
  hud: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  hudText: {
    fontFamily: "serif",
    fontSize: 12,
    color: "rgba(26,15,8,0.5)",
    fontWeight: "600",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
  },
  memCard: {
    width: "22%",
    aspectRatio: 1,
    borderRadius: 6,
    backgroundColor: PARCHMENT_DARK,
    borderWidth: 1.5,
    borderColor: "rgba(212,175,55,0.4)",
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  memCardHidden: {
    backgroundColor: OAK,
    borderColor: "rgba(212,175,55,0.2)",
  },
  memCardMatched: {
    backgroundColor: "rgba(212,175,55,0.15)",
    borderColor: GOLD,
  },
  cardSymbol: { fontSize: 22 },
  cardName: {
    fontFamily: "serif",
    fontSize: 8,
    color: "rgba(26,15,8,0.55)",
    textAlign: "center",
    marginTop: 2,
  },
  cardRune: {
    fontSize: 18,
    color: "rgba(212,175,55,0.25)",
  },
});
