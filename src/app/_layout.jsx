import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { store } from "../redux/store";

function RootNavigator() {
  const { user } = useAuth();
  const estConnecte = user !== null;
  const estDG = user?.role === "dg";

  return (
    <Stack>
      <Stack.Protected guard={estConnecte}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="drawer" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ title: "Détail article" }} />
        <Stack.Screen name="details-clients" options={{ title: "Détail client" }} />
      </Stack.Protected>
      <Stack.Protected guard={estDG}>
        <Stack.Screen name="ca" options={{ title: "Chiffre d'affaires" }} />
      </Stack.Protected>
      <Stack.Protected guard={!estConnecte}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <RootNavigator />
      </AuthProvider>
    </Provider>
  );
}