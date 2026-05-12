// #liste des categories de depenses disponibles
export const CATEGORIES = [
  { id: "alimentation", label: "Alimentation", icon: "🍽️", color: "#FF6B6B" },
  { id: "transport", label: "Transport", icon: "🚌", color: "#4ECDC4" },
  { id: "logement", label: "Logement", icon: "🏠", color: "#45B7D1" },
  { id: "sante", label: "Santé", icon: "💊", color: "#96CEB4" },
  { id: "loisirs", label: "Loisirs", icon: "🎉", color: "#FFEAA7" },
  { id: "fournitures", label: "Fournitures", icon: "📚", color: "#DDA0DD" },
  { id: "telephonie", label: "Téléphonie", icon: "📱", color: "#F0A500" },
  { id: "autre", label: "Autre", icon: "💰", color: "#B0B0B0" },
];

// #budget mensuel par defaut en FCFA
export const DEFAULT_BUDGET = 75000;

// #quelques exemples de depenses pour tester l'appli
export const SAMPLE_TRANSACTIONS = [
  {
    id: "1",
    title: "Repas restaurant universitaire",
    amount: 1500,
    category: "alimentation",
    date: new Date().toISOString(),
    note: "",
  },
  {
    id: "2",
    title: "Transport gbaka",
    amount: 500,
    category: "transport",
    date: new Date(Date.now() - 86400000).toISOString(),
    note: "Trajet Abobo - Plateau",
  },
  {
    id: "3",
    title: "Recharge téléphone",
    amount: 2000,
    category: "telephonie",
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    note: "",
  },
  {
    id: "4",
    title: "Stylos et cahiers",
    amount: 3500,
    category: "fournitures",
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    note: "Pour les cours",
  },
];

// #fonction pour retrouver une categorie par son id
export const getCategoryById = (id) => {
  return CATEGORIES.find((cat) => cat.id === id) || CATEGORIES[7];
};
