// #carte d'une depense : affiche les infos d'une transaction
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { COLORS, formatFCFA, formatDate } from "@/styles/globalStyles";
import { getCategoryById } from "@/data/transactions";

// #props : transaction (objet) et onDelete (fonction)
export default function ExpenseCard({ transaction, onDelete }) {
  // #recuperer les infos de la categorie (icone, couleur, nom)
  const category = getCategoryById(transaction.category);

  // #afficher une alerte de confirmation avant de supprimer
  const handleDelete = () => {
    Alert.alert(
      "Supprimer la dépense",
      `Voulez-vous supprimer "${transaction.title}" ?`,
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () => onDelete(transaction.id),
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      {/* #indicateur colore de la categorie a gauche */}
      <View
        style={[styles.categoryIndicator, { backgroundColor: category.color }]}
      />

      {/* #icone de la categorie */}
      <View style={[styles.iconContainer, { backgroundColor: category.color + "20" }]}>
        <Text style={styles.icon}>{category.icon}</Text>
      </View>

      {/* #infos de la depense : titre, categorie, date */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {transaction.title}
        </Text>
        <Text style={styles.category}>{category.label}</Text>
        <Text style={styles.date}>{formatDate(transaction.date)}</Text>
        {/* #afficher la note si elle existe */}
        {transaction.note ? (
          <Text style={styles.note} numberOfLines={1}>
            📝 {transaction.note}
          </Text>
        ) : null}
      </View>

      {/* #montant et bouton supprimer */}
      <View style={styles.rightSection}>
        <Text style={styles.amount}>-{formatFCFA(transaction.amount)}</Text>
        <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
          <Text style={styles.deleteText}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  // #barre coloree sur le cote gauche de la carte
  categoryIndicator: {
    width: 5,
    alignSelf: "stretch",
  },

  // #cercle avec l'icone de categorie
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 12,
  },

  icon: {
    fontSize: 20,
  },

  // #bloc texte au milieu
  info: {
    flex: 1,
    paddingVertical: 12,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },

  category: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 2,
  },

  date: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 1,
  },

  note: {
    fontSize: 11,
    color: COLORS.textLight,
    fontStyle: "italic",
    marginTop: 2,
  },

  // #section droite : montant + bouton supprimer
  rightSection: {
    alignItems: "flex-end",
    paddingRight: 12,
    paddingVertical: 12,
    gap: 6,
  },

  amount: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.danger,
  },

  deleteButton: {
    padding: 4,
  },

  deleteText: {
    fontSize: 16,
  },
});
