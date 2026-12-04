import { Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootNavigator() {
  const { user } = useAuth();
  const estConnecte = user !== null;
  const estDG = user?.role === "dg";

  return (
    <Stack>
      {/* Écrans accessibles si connecté */}
      <Stack.Protected guard={estConnecte}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="drawer" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: "Détail article" }} />
        <Stack.Screen name="details-clients" options={{ title: "Détail client" }} />
      </Stack.Protected>

      {/* Écran accessible UNIQUEMENT pour le DG */}
      <Stack.Protected guard={estDG}>
        <Stack.Screen name="ca" options={{ title: "Chiffre d'affaires" }} />
      </Stack.Protected>

      {/* Écran accessible UNIQUEMENT si NON connecté */}
      <Stack.Protected guard={!estConnecte}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}