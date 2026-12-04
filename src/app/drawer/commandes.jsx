import { useDispatch, useSelector } from "react-redux";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { supprimerCommande, viderHistorique } from "../../redux/commandesSlice";
import { useAuth } from "../../context/AuthContext";

export default function Commandes() {
  const toutes = useSelector((state) => state.commandes.liste);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const mesCommandes = toutes.filter((commande) => commande.login === user?.login);

  function confirmerSuppression(id) {
    Alert.alert("Supprimer la commande", "Voulez-vous supprimer cette commande ?", [
      { text: "Annuler", style: "cancel" },
      { text: "Supprimer", style: "destructive", onPress: () => dispatch(supprimerCommande(id)) },
    ]);
  }

  function confirmerToutEffacer() {
    Alert.alert("Vider l'historique", "Supprimer toutes vos commandes ?", [
      { text: "Annuler", style: "cancel" },
      { text: "Tout supprimer", style: "destructive", onPress: () => dispatch(viderHistorique(user.login)) },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Mes commandes ({mesCommandes.length})</Text>
      {mesCommandes.length === 0 ? (
        <Text style={styles.vide}>Aucune commande pour le moment.</Text>
      ) : (
        <>
          <FlatList
            data={mesCommandes}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <View style={styles.carte}>
                <Text style={styles.date}>Commande du {item.date}</Text>
                {item.articles.map((article, index) => (
                  <Text key={String(article.id) + "-" + index}>
                    {article.nom} — {article.quantite} × {article.prix} DH
                  </Text>
                ))}
                <Text style={styles.total}>Total : {item.total} DH</Text>
                <Pressable onPress={() => confirmerSuppression(item.id)}>
                  <Text style={styles.supprimer}>Supprimer cette commande</Text>
                </Pressable>
              </View>
            )}
          />
          <Pressable style={styles.boutonVider} onPress={confirmerToutEffacer}>
            <Text style={styles.boutonTexte}>Vider mon historique</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F3F6FA" },
  titre: { fontSize: 22, fontWeight: "bold", color: "#172B4D", marginBottom: 16 },
  vide: { color: "#64748B", textAlign: "center", marginTop: 30 },
  carte: { backgroundColor: "white", padding: 15, borderRadius: 10, marginBottom: 12 },
  date: { fontWeight: "bold", color: "#475569", marginBottom: 8 },
  total: { fontWeight: "bold", marginTop: 10, color: "#172B4D" },
  supprimer: { color: "#DC2626", marginTop: 12 },
  boutonVider: { backgroundColor: "#DC2626", padding: 14, borderRadius: 8, alignItems: "center", marginTop: 8 },
  boutonTexte: { color: "white", fontWeight: "bold" },
});
