
import { router } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { articles, calculerTTC } from "../../../data/articles";
import { usePanier } from "../../../store/panierStore";

export default function Catalogue() {
  const ajouter = usePanier((state) => state.ajouter);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>Catalogue EMSI</Text>

      {articles.map((a) => {
        const produit = {
          id: a.code,
          nom: a.nom,
          prix: calculerTTC(a),
        };

        return (
          <View key={a.code} style={styles.carte}>
            <Pressable
              onPress={() =>
                router.push(`/details?code=${a.code}`)
              }
              style={({ pressed }) => ({
                opacity: pressed ? 0.6 : 1,
              })}
            >
              <Text style={styles.nom}>{a.nom}</Text>

              <Text style={styles.info}>
                {a.famille} — {a.gamme}
              </Text>

              <Text style={styles.info}>
                Stock : {a.stock}
              </Text>
            </Pressable>

            <Text style={styles.prix}>
              {produit.prix} DH TTC
            </Text>

            <Pressable
              style={styles.boutonAjouter}
              onPress={() => ajouter(produit)}
            >
              <Text style={styles.texteBouton}>
                Ajouter au panier
              </Text>
            </Pressable>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FA",
    padding: 15,
  },

  titre: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },

  carte: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
  },

  nom: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  info: {
    color: "#64748B",
    marginBottom: 4,
  },

  prix: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1D4ED8",
    marginTop: 10,
  },

  boutonAjouter: {
    backgroundColor: "#1D4ED8",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  texteBouton: {
    color: "white",
    fontWeight: "bold",
  },
});
