// #formulaire d'ajout de depense : s'affiche en modal
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { CATEGORIES } from "@/data/transactions";
import { COLORS } from "@/styles/globalStyles";

// #props : visible (bool), onClose (fn), onAdd (fn)
export default function AddExpenseModal({ visible, onClose, onAdd }) {
  // #etats du formulaire
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("alimentation");
  const [note, setNote] = useState("");

  // #validation et envoi du formulaire
  const handleSubmit = () => {
    // #verification que les champs obligatoires sont remplis
    if (!title.trim()) {
      Alert.alert("Erreur", "Veuillez saisir un titre pour la dépense.");
      return;
    }

    const amountNum = parseFloat(amount);
    if (!amount || isNaN(amountNum) || amountNum <= 0) {
      Alert.alert("Erreur", "Veuillez saisir un montant valide.");
      return;
    }

    // #creer l'objet depense et appeler la fonction parent
    onAdd({
      title: title.trim(),
      amount: amountNum,
      category: selectedCategory,
      note: note.trim(),
    });

    // #reinitialiser le formulaire
    resetForm();
    onClose();
  };

  // #remettre le formulaire a zero
  const resetForm = () => {
    setTitle("");
    setAmount("");
    setSelectedCategory("alimentation");
    setNote("");
  };

  // #annuler sans sauvegarder
  const handleCancel = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={handleCancel}
    >
      {/* #fond semi-transparent */}
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
        >
          <View style={styles.modal}>
            {/* #barre en haut du modal (drag indicator) */}
            <View style={styles.dragBar} />

            <Text style={styles.modalTitle}>➕ Nouvelle dépense</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* #champ titre */}
              <Text style={styles.label}>Titre *</Text>
              <TextInput
                style={styles.input}
                placeholder="Ex: Repas midi, Transport..."
                value={title}
                onChangeText={setTitle}
                maxLength={50}
              />

              {/* #champ montant */}
              <Text style={styles.label}>Montant (FCFA) *</Text>
              <View style={styles.amountContainer}>
                <TextInput
                  style={[styles.input, styles.amountInput]}
                  placeholder="0"
                  value={amount}
                  onChangeText={setAmount}
                  keyboardType="numeric"
                />
                <Text style={styles.currency}>FCFA</Text>
              </View>

              {/* #selection de la categorie */}
              <Text style={styles.label}>Catégorie *</Text>
              <View style={styles.categoriesGrid}>
                {CATEGORIES.map((cat) => (
                  <TouchableOpacity
                    key={cat.id}
                    style={[
                      styles.categoryButton,
                      selectedCategory === cat.id && {
                        backgroundColor: cat.color,
                        borderColor: cat.color,
                      },
                    ]}
                    onPress={() => setSelectedCategory(cat.id)}
                  >
                    <Text style={styles.categoryIcon}>{cat.icon}</Text>
                    <Text
                      style={[
                        styles.categoryLabel,
                        selectedCategory === cat.id && styles.categoryLabelSelected,
                      ]}
                    >
                      {cat.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* #champ note optionnel */}
              <Text style={styles.label}>Note (optionnel)</Text>
              <TextInput
                style={[styles.input, styles.noteInput]}
                placeholder="Ajouter une note..."
                value={note}
                onChangeText={setNote}
                multiline
                numberOfLines={3}
                maxLength={100}
              />

              {/* #boutons annuler et ajouter */}
              <View style={styles.buttons}>
                <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                  <Text style={styles.cancelText}>Annuler</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.addButton} onPress={handleSubmit}>
                  <Text style={styles.addText}>Ajouter</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  // #fond sombre derriere le modal
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  container: {
    justifyContent: "flex-end",
  },

  // #le modal lui meme
  modal: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 30,
    maxHeight: "90%",
  },

  dragBar: {
    width: 40,
    height: 4,
    backgroundColor: "#E0E0E0",
    borderRadius: 2,
    alignSelf: "center",
    marginVertical: 12,
  },

  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 20,
    textAlign: "center",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 6,
    marginTop: 12,
  },

  // #champs de saisie
  input: {
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.text,
    backgroundColor: "#FAFAFA",
  },

  // #conteneur du champ montant avec "FCFA" sur le cote
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  amountInput: {
    flex: 1,
  },

  currency: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.primary,
  },

  noteInput: {
    height: 80,
    textAlignVertical: "top",
  },

  // #grille des categories : 4 par ligne
  categoriesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  categoryButton: {
    width: "22%",
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 8,
    alignItems: "center",
    backgroundColor: "#FAFAFA",
  },

  categoryIcon: {
    fontSize: 20,
    marginBottom: 3,
  },

  categoryLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    textAlign: "center",
  },

  categoryLabelSelected: {
    color: "#FFFFFF",
    fontWeight: "600",
  },

  // #boutons en bas du formulaire
  buttons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 24,
    marginBottom: 10,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  cancelText: {
    fontSize: 15,
    color: COLORS.textLight,
    fontWeight: "600",
  },

  addButton: {
    flex: 2,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: "center",
  },

  addText: {
    fontSize: 15,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
