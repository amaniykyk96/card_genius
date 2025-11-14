// src/api.js
export async function fetchCategories() {
  const res = await fetch("http://127.0.0.1:8080/api/v1/categories");
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json(); // expect: [{ id, name, type, ... }]
}

export async function calculateList(spendsByCategory) {
  // Example payload shape – adapt to backend contract
  const payload = { ...spendsByCategory };
  
  // print the keys and values of payload
  Object.entries(payload).forEach(([key, value]) => {
    console.log(key, value);
});
  const res = await fetch("http://127.0.0.1:8080/api/v1/calculate-list", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...spendsByCategory }),
  });
  if (!res.ok) throw new Error("Failed to calculate");
  return res.json();
  /**
   * Expected example response:
   * {
   *   totalMonthlySavings: number,
   *   cards: [
   *     {
   *       id,
   *       name,
   *       bankName,
   *       rating,
   *       tagLine,
   *       totalSavings,
   *       netSavings,
   *       summary,
   *       rewards,
   *       features: string[],
   *       eligibility
   *     }
   *   ]
   * }
   */
}
