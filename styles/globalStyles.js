// #styles globaux reutilisables dans toute l'application
import { StyleSheet } from "react-native";

// #palette de couleurs principale de l'appli
export const COLORS = {
  primary: "#1A6B3C", // #vert fonce : couleur principale
  primaryLight: "#2E8B57", // #vert moyen
  accent: "#F5A623", // #orange dore : pour les accents
  danger: "#E74C3C", // #rouge : pour les alertes et suppressions
  success: "#27AE60", // #vert clair : pour les succes
  warning: "#F39C12", // #orange : pour les avertissements
  background: "#F5F7FA", // #gris tres clair : fond de l'appli
  card: "#FFFFFF", // #blanc : fond des cartes
  text: "#2C3E50", // #bleu fonce : texte principal
  textLight: "#7F8C8D", // #gris : texte secondaire
  border: "#E8ECF0", // #gris tres clair : bordures
  fcfa: "#D4A017", // #couleur doree pour afficher le FCFA
};

// #styles communs reutilises partout
export const globalStyles = StyleSheet.create({
  // #conteneur principal de chaque ecran
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // #en-tete des ecrans
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },

  // #carte generique
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3, // #ombre sur android
  },

  // #textes
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },

  // #montant en FCFA
  amount: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.danger,
  },

  amountPositive: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.success,
  },

  // #bouton principal
  buttonPrimary: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    marginHorizontal: 16,
  },

  buttonPrimaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

// #formater un montant en FCFA avec separateur de milliers
export const formatFCFA = (amount) => {
  if (typeof amount !== "number") return "0 FCFA";
  return amount.toLocaleString("fr-FR") + " FCFA";
};

// #formater une date en francais
export const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};
