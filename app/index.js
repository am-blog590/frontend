import { Link } from "expo-router";
import { View, Text, Button } from "react-native";

export default function Home() {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold" }}>
        Grande Soirée Gnawa
      </Text>
      <Text>Bienvenue à l’événement culturel !</Text>

      <Link href="/artists">
        <Text style={{ marginTop: 20, fontSize: 18 }}>🎤 Voir les Artistes</Text>
      </Link>

      <Link href="/booking/my">
        <Text style={{ marginTop: 10, fontSize: 18 }}>🎫 Mes Réservations</Text>
      </Link>
    </View>
  );
}
