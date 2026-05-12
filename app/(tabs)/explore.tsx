// #ecran statistiques : analyse des depenses du mois
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useBudget } from "@/context/BudgetContext";
import { COLORS, formatFCFA } from "@/styles/globalStyles";
import { CATEGORIES, getCategoryById } from "@/data/transactions";

export default function StatsScreen() {
  // #recuperer les donnees du contexte
  const { budget, transactions, getTotalSpent } = useBudget();

  const totalSpent = getTotalSpent();
  const remaining = budget - totalSpent;
  const percentage = budget > 0 ? Math.round((totalSpent / budget) * 100) : 0;

  // #calculer les depenses par categorie pour ce mois
  const now = new Date();
  const monthlyTransactions = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  // #regrouper les montants par categorie
  const byCategory = {};
  monthlyTransactions.forEach((t) => {
    if (!byCategory[t.category]) byCategory[t.category] = 0;
    byCategory[t.category] += t.amount;
  });

  // #trier les categories du plus depense au moins depense
  const sortedCategories = Object.entries(byCategory)
    .map(([id, amount]) => ({ ...getCategoryById(id), amount }))
    .sort((a, b) => b.amount - a.amount);

  // #trouver la categorie la plus utilisee
  const topCategory = sortedCategories[0] || null;

  // #calcul de la moyenne journaliere
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const avgPerDay = daysInMonth > 0 ? Math.round(totalSpent / daysInMonth) : 0;

  // #conseils en fonction du pourcentage utilise
  const getTips = () => {
    if (percentage < 30) {
      return [
        "✅ Excellent ! Vous gérez très bien vos dépenses.",
        "💡 Pensez à mettre de côté une partie pour les imprévus.",
        "🎯 Continuez sur cette lancée !",
      ];
    }
    if (percentage < 60) {
      return [
        "👍 Bonne gestion pour l'instant.",
        "⚠️ Faites attention aux petites dépenses fréquentes.",
        "💡 Essayez de réduire les dépenses loisirs si besoin.",
      ];
    }
    if (percentage < 85) {
      return [
        "🔶 Vous avez dépensé plus de la moitié de votre budget.",
        "🚨 Limitez les dépenses non essentielles.",
        "💡 Priorisez alimentation et transport.",
      ];
    }
    return [
      "🔴 Attention : budget presque épuisé !",
      "🚫 Évitez toute dépense non nécessaire.",
      "💡 Parlez à votre famille si vous avez besoin d'aide.",
    ];
  };

  return (
    <ScrollView style={styles.screen} showsVerticalScrollIndicator={false}>
      {/* #en-tete de l'ecran statistiques */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📊 Statistiques</Text>
        <Text style={styles.headerSub}>Analyse de vos dépenses du mois</Text>
      </View>

      {/* #bloc 4 chiffres cles */}
      <View style={styles.statsGrid}>
        <StatBox
          icon="💸"
          label="Total dépensé"
          value={formatFCFA(totalSpent)}
          color={COLORS.danger}
        />
        <StatBox
          icon="💰"
          label="Restant"
          value={formatFCFA(remaining)}
          color={remaining >= 0 ? COLORS.success : COLORS.danger}
        />
        <StatBox
          icon="📅"
          label="Moy. / jour"
          value={formatFCFA(avgPerDay)}
          color={COLORS.primary}
        />
        <StatBox
          icon="🧾"
          label="Nb dépenses"
          value={`${monthlyTransactions.length}`}
          color={COLORS.accent}
        />
      </View>

      {/* #repartition par categorie */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📂 Répartition par catégorie</Text>
        {sortedCategories.length === 0 ? (
          <Text style={styles.noData}>Aucune dépense ce mois-ci</Text>
        ) : (
          sortedCategories.map((cat) => {
            // #pourcentage de cette categorie dans le total
            const pct = totalSpent > 0 ? Math.round((cat.amount / totalSpent) * 100) : 0;
            return (
              <View key={cat.id} style={styles.catRow}>
                <Text style={styles.catIcon}>{cat.icon}</Text>
                <View style={styles.catInfo}>
                  <View style={styles.catTopRow}>
                    <Text style={styles.catLabel}>{cat.label}</Text>
                    <Text style={styles.catAmount}>{formatFCFA(cat.amount)}</Text>
                  </View>
                  {/* #barre de progression coloree */}
                  <View style={styles.barBg}>
                    <View
                      style={[
                        styles.barFill,
                        { width: `${pct}%`, backgroundColor: cat.color },
                      ]}
                    />
                  </View>
                  <Text style={styles.pct}>{pct}% du total</Text>
                </View>
              </View>
            );
          })
        )}
      </View>

      {/* #categorie principale */}
      {topCategory && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏆 Catégorie principale</Text>
          <View style={[styles.topCatCard, { backgroundColor: topCategory.color + "22" }]}>
            <Text style={styles.topCatIcon}>{topCategory.icon}</Text>
            <View>
              <Text style={styles.topCatName}>{topCategory.label}</Text>
              <Text style={styles.topCatAmount}>{formatFCFA(topCategory.amount)}</Text>
            </View>
          </View>
        </View>
      )}

      {/* #conseils budget personnalises */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💡 Conseils pour toi</Text>
        {getTips().map((tip, i) => (
          <View key={i} style={styles.tipRow}>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

// #petit composant interne : une case chiffre cle
function StatBox({ icon, label, value, color }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  // #en-tete
  header: {
    backgroundColor: COLORS.primaryLight,
    paddingTop: 55,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headerSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  // #grille 2x2 des chiffres cles
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    gap: 8,
  },
  statBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    width: "47%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  statIcon: {
    fontSize: 26,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 15,
    fontWeight: "bold",
    textAlign: "center",
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 3,
    textAlign: "center",
  },
  // #section generique avec titre
  section: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    marginHorizontal: 14,
    marginTop: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 14,
  },
  noData: {
    color: COLORS.textLight,
    textAlign: "center",
    paddingVertical: 20,
  },
  // #ligne d'une categorie
  catRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  catIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  catInfo: {
    flex: 1,
  },
  catTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  catLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  catAmount: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.danger,
  },
  // #barre de repartition
  barBg: {
    height: 6,
    backgroundColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
  pct: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 2,
  },
  // #carte top categorie
  topCatCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
    gap: 14,
  },
  topCatIcon: {
    fontSize: 36,
  },
  topCatName: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
  },
  topCatAmount: {
    fontSize: 14,
    color: COLORS.danger,
    marginTop: 2,
  },
  // #lignes de conseils
  tipRow: {
    backgroundColor: COLORS.background,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  tipText: {
    fontSize: 13,
    color: COLORS.text,
    lineHeight: 20,
  },
});
