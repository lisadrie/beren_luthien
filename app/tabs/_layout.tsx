import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const GOLD = "#D4AF37";
const DIM = "rgba(212,175,55,0.35)";
const BG = "#1a0f08";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: GOLD,
        tabBarInactiveTintColor: DIM,
        tabBarStyle: {
          backgroundColor: BG,
          borderTopColor: "rgba(212,175,55,0.2)",
          borderTopWidth: 1,
          paddingBottom: 6,
          height: 62,
        },
        tabBarLabelStyle: {
          fontFamily: "serif",
          fontSize: 10,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Accueil",
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="refuge"
        options={{
          title: "Refuge",
          tabBarIcon: ({ color, size }) => <Ionicons name="leaf-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="silmarils"
        options={{
          title: "Silmarils",
          tabBarIcon: ({ color, size }) => <Ionicons name="diamond-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="lettres"
        options={{
          title: "Lettres",
          tabBarIcon: ({ color, size }) => <Ionicons name="mail-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="quete"
        options={{
          title: "Quête",
          tabBarIcon: ({ color, size }) => <Ionicons name="game-controller-outline" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => <Ionicons name="person-outline" size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}
