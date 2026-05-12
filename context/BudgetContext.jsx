// #contexte global : partage les depenses et le budget dans toute l'appli
import React, { createContext, useContext, useState, useCallback } from "react";
import { DEFAULT_BUDGET, SAMPLE_TRANSACTIONS } from "@/data/transactions";

// #creation du contexte
const BudgetContext = createContext(null);

// #provider qui enveloppe toute l'appli et fournit les donnees
export function BudgetProvider({ children }) {
  // #etat du budget mensuel
  const [budget, setBudget] = useState(DEFAULT_BUDGET);

  // #liste des depenses
  const [transactions, setTransactions] = useState(SAMPLE_TRANSACTIONS);

  // #ajouter une nouvelle depense
  const addTransaction = useCallback((newTransaction) => {
    const transaction = {
      ...newTransaction,
      id: Date.now().toString(), // #id unique base sur le timestamp
      date: new Date().toISOString(),
    };
    setTransactions((prev) => [transaction, ...prev]); // #on met la plus recente en premier
  }, []);

  // #supprimer une depense par son id
  const deleteTransaction = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // #modifier le budget mensuel
  const updateBudget = useCallback((newBudget) => {
    setBudget(newBudget);
  }, []);

  // #calculer le total des depenses du mois en cours
  const getTotalSpent = useCallback(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return transactions
      .filter((t) => {
        const tDate = new Date(t.date);
        return (
          tDate.getMonth() === currentMonth &&
          tDate.getFullYear() === currentYear
        );
      })
      .reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  // #ce que le contexte expose aux composants enfants
  const value = {
    budget,
    transactions,
    addTransaction,
    deleteTransaction,
    updateBudget,
    getTotalSpent,
  };

  return (
    <BudgetContext.Provider value={value}>{children}</BudgetContext.Provider>
  );
}

// #hook personnalise pour acceder facilement au contexte
export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) {
    throw new Error("useBudget doit etre utilise dans un BudgetProvider");
  }
  return context;
}
