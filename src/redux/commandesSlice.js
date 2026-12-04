import { createSlice } from "@reduxjs/toolkit";

const commandesSlice = createSlice({
  name: "commandes",
  initialState: { liste: [] },
  reducers: {
    ajouterCommande: (state, action) => { state.liste.unshift(action.payload); },
    supprimerCommande: (state, action) => {
      state.liste = state.liste.filter((commande) => commande.id !== action.payload);
    },
    viderHistorique: (state, action) => {
      state.liste = state.liste.filter((commande) => commande.login !== action.payload);
    },
  },
});

export const { ajouterCommande, supprimerCommande, viderHistorique } = commandesSlice.actions;
export default commandesSlice.reducer;
