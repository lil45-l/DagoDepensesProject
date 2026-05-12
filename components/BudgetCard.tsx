// #carte de resume du budget : affiche budget total, depense, et reste
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { COLORS, formatFCFA } from "@/styles/globalStyles";

export default function BudgetCard({ budget, totalSpent }) {
  // #calcul du montant restant
  const remaining = budget - totalSpent;

  // #pourcentage utilise pour la barre de progression
  const percentage = Math.min((totalSpent / budget) * 100, 100);

  // #couleur de la barre selon le niveau de depense
  const getBarColor = () => {
    if (percentage < 50) return COLORS.success; // #vert : ok
    if (percentage < 80) return COLORS.warning; // #orange : attention
    return COLORS.danger; // #rouge : critique
  };

  // #message de conseil selon le niveau
  const getAdviceText = () => {
    if (percentage < 50) return "✅ Bonne gestion !";
    if (percentage < 80) return "⚠️ Attention aux depenses";
    if (percentage < 100) return "🔴 Budget presque épuisé !";
    return "❌ Budget dépassé !";
  };

  return (
    <View style={styles.card}>
      {/* #titre de la carte */}
      <Text style={styles.cardTitle}>💳 Budget du mois</Text>

      {/* #affichage des 3 montants en ligne */}
      <View style={styles.row}>
        {/* #budget total */}
        <View style={styles.col}>
          <Text style={styles.label}>Budget</Text>
          <Text style={styles.valueBudget}>{formatFCFA(budget)}</Text>
        </View>

        {/* #separateur vertical */}
        <View style={styles.separator} />

        {/* #total depense */}
        <View style={styles.col}>
          <Text style={styles.label}>Dépensé</Text>
          <Text style={styles.valueSpent}>{formatFCFA(totalSpent)}</Text>
        </View>

        <View style={styles.separator} />

        {/* #reste a depenser */}
        <View style={styles.col}>
          <Text style={styles.label}>Restant</Text>
          <Text
            style={[
              styles.valueRemaining,
              { color: remaining >= 0 ? COLORS.success : COLORS.danger },
            ]}
          >
            {formatFCFA(remaining)}
          </Text>
        </View>
      </View>

      {/* #barre de progression du budget */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${percentage}%`,
                backgroundColor: getBarColor(),
              },
            ]}
          />
        </View>
        <Text style={styles.percentText}>{Math.round(percentage)}% utilisé</Text>
      </View>

      {/* #message de conseil */}
      <Text style={styles.advice}>{getAdviceText()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 20,
    margin: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  cardTitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 16,
    fontWeight: "600",
  },

  // #ligne avec les 3 montants
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },

  col: {
    alignItems: "center",
    flex: 1,
  },

  separator: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  label: {
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 4,
  },

  valueBudget: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  valueSpent: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFD700", // #jaune pour le montant depense
  },

  valueRemaining: {
    fontSize: 14,
    fontWeight: "bold",
  },

  // #barre de progression
  progressContainer: {
    marginBottom: 10,
  },

  progressBackground: {
    height: 8,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 4,
  },

  progressBar: {
    height: "100%",
    borderRadius: 4,
  },

  percentText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    textAlign: "right",
  },

  advice: {
    fontSize: 13,
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "600",
    marginTop: 4,
  },
});
