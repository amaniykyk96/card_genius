
import React, { createContext, useContext, useState } from "react";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [categories, setCategories] = useState([]); // from /categories
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [spendsByCategory, setSpendsByCategory] = useState({}); // { [id]: number }
  const [recommendationData, setRecommendationData] = useState(null); // { totalMonthlySavings, cards }

  const value = {
    categories,
    setCategories,
    selectedCategoryIds,
    setSelectedCategoryIds,
    spendsByCategory,
    setSpendsByCategory,
    recommendationData,
    setRecommendationData,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}
