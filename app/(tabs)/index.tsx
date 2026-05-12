// #ecran principal : budget mensuel, ajout et liste des depenses
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { useBudget } from "@/context/BudgetContext";
import BudgetCard from "@/components/BudgetCard";
import ExpenseCard from "@/components/ExpenseCard";
import AddExpenseModal from "@/components/AddExpenseModal";
import { COLORS, globalStyles, formatFCFA } from "@/styles/globalStyles";

export default function HomeScreen() {
  // #recuperer les donnees et fonctions du contexte global
  const {
    budget,
    transactions,
    addTransaction,
    deleteTransaction,
    getTotalSpent,
    updateBudget,
  } = useBudget();

  // #afficher ou cacher le modal d'ajout de depense
  const [showAddModal, setShowAddModal] = useState(false);

  // #afficher ou cacher le modal de modification du budget
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  // #valeur temporaire lors de la modification du budget
  const [newBudgetValue, setNewBudgetValue] = useState(budget.toString());

  // #total depense ce mois
  const totalSpent = getTotalSpent();

  // #valider la modification du budget
  const handleUpdateBudget = () => {
    const val = parseFloat(newBudgetValue);
    if (isNaN(val) || val <= 0) {
      Alert.alert("Erreur", "Veuillez entrer un montant valide.");
      return;
    }
    updateBudget(val);
    setShowBudgetModal(false);
  };

  // #afficher un message si aucune depense
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📭</Text>
      <Text style={styles.emptyText}>Aucune dépense enregistrée</Text>
      <Text style={styles.emptySubText}>
        Appuyez sur le bouton + pour ajouter une dépense
      </Text>
    </View>
  );

  return (
    <View style={globalStyles.screen}>
      {/* #en-tete vert avec titre et bouton modifier budget */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>💼 DagoDepenses</Text>
          <Text style={styles.headerSub}>Gérez votre argent intelligemment</Text>
        </View>
        <TouchableOpacity
          style={styles.budgetEditBtn}
          onPress={() => {
            setNewBudgetValue(budget.toString());
            setShowBudgetModal(true);
          }}
        >
          <Text style={styles.budgetEditText}>✏️ Budget</Text>
        </TouchableOpacity>
      </View>

      {/* #carte de resume budget */}
      <BudgetCard budget={budget} totalSpent={totalSpent} />

      {/* #titre de la section liste */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>📋 Mes dépenses</Text>
        <Text style={styles.sectionCount}>{transactions.length} dépense(s)</Text>
      </View>

      {/* #liste des depenses */}
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExpenseCard transaction={item} onDelete={deleteTransaction} />
        )}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* #bouton flottant pour ajouter une depense */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowAddModal(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* #modal pour ajouter une depense */}
      <AddExpenseModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addTransaction}
      />

      {/* #modal pour modifier le budget mensuel */}
      <Modal
        visible={showBudgetModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowBudgetModal(false)}
      >
        <View style={styles.budgetModalOverlay}>
          <View style={styles.budgetModal}>
            <Text style={styles.budgetModalTitle}>💰 Modifier le budget</Text>
            <Text style={styles.budgetModalLabel}>
              Budget actuel : {formatFCFA(budget)}
            </Text>
            <View style={styles.budgetInputRow}>
              <TextInput
                style={styles.budgetInput}
                value={newBudgetValue}
                onChangeText={setNewBudgetValue}
                keyboardType="numeric"
                placeholder="Ex: 100000"
              />
              <Text style={styles.budgetCurrency}>FCFA</Text>
            </View>
            <View style={styles.budgetButtons}>
              <TouchableOpacity
                style={styles.budgetCancelBtn}
                onPress={() => setShowBudgetModal(false)}
              >
                <Text style={styles.budgetCancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.budgetConfirmBtn}
                onPress={handleUpdateBudget}
              >
                <Text style={styles.budgetConfirmText}>Confirmer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // #en-tete vert en haut de l'ecran
  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 55,
    paddingBottom: 18,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headerSub: {
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    marginTop: 3,
  },
  // #bouton crayon pour modifier le budget
  budgetEditBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  budgetEditText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
  // #barre de titre de la liste
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: COLORS.text,
  },
  sectionCount: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  // #message quand la liste est vide
  emptyContainer: {
    alignItems: "center",
    paddingTop: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.textLight,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: 13,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 6,
  },
  // #bouton rond flottant en bas a droite
  fab: {
    position: "absolute",
    bottom: 85,
    right: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: {
    fontSize: 28,
    color: "#FFFFFF",
    fontWeight: "bold",
    marginTop: -2,
  },
  // #modal modification budget
  budgetModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  budgetModal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    width: "100%",
  },
  budgetModalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 10,
    textAlign: "center",
  },
  budgetModalLabel: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 16,
    textAlign: "center",
  },
  budgetInputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
  },
  budgetInput: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.text,
  },
  budgetCurrency: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  budgetButtons: {
    flexDirection: "row",
    gap: 12,
  },
  budgetCancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  budgetCancelText: {
    color: COLORS.textLight,
    fontWeight: "600",
  },
  budgetConfirmBtn: {
    flex: 2,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: "center",
  },
  budgetConfirmText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});
